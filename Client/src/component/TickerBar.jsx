import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import gsap from "gsap";
import axios from "axios";
import { Megaphone } from "lucide-react";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api";

// Normal speed (pixels per second)
const TICKER_SPEED = 65;

const safeLink = (value) => {
  if (typeof value !== "string" || !value) return null;

  if (
    value.startsWith("/") &&
    !value.startsWith("//") &&
    !value.includes("\\")
  ) {
    return value;
  }

  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol)
      ? url.href
      : null;
  } catch {
    return null;
  }
};

export default function TickerBar() {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const groupRef = useRef(null);
  const unitRef = useRef(null);

  const [notices, setNotices] = useState([]);
  const [copies, setCopies] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // ====================================
  // FETCH FROM MONGODB BACKEND
  // ====================================

  useEffect(() => {
    let mounted = true;

    const fetchNotices = async () => {
      try {
        const { data } = await axios.get(
          `${API_URL}/ticker`
        );

        if (!mounted) return;

        const newNotices = Array.isArray(data.notices)
          ? data.notices
          : [];

        setNotices((old) =>
          JSON.stringify(old) === JSON.stringify(newNotices)
            ? old
            : newNotices
        );

        setError(false);
      } catch (err) {
        if (mounted) setError(true);
        console.error("Ticker API error:", err.message);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchNotices();

    // Check admin changes every 30 seconds
    const interval = setInterval(fetchNotices, 30000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  // ====================================
  // CALCULATE REQUIRED REPEATS
  // ====================================

  useLayoutEffect(() => {
    if (!notices.length) return;

    const viewport = viewportRef.current;
    const unit = unitRef.current;

    if (!viewport || !unit) return;

    const calculate = () => {
      const viewportWidth = viewport.clientWidth;
      const unitWidth = unit.scrollWidth;

      if (!viewportWidth || !unitWidth) return;

      // Enough repeated items to cover the screen
      const required = Math.max(
        1,
        Math.ceil(viewportWidth / unitWidth) + 1
      );

      setCopies((old) =>
        old === required ? old : required
      );
    };

    calculate();

    const observer = new ResizeObserver(calculate);

    observer.observe(viewport);
    observer.observe(unit);

    return () => observer.disconnect();
  }, [notices]);

  // ====================================
  // GSAP X-AXIS INFINITE ANIMATION
  // ====================================

  useLayoutEffect(() => {
    if (!notices.length) return;

    const track = trackRef.current;
    const group = groupRef.current;
    const viewport = viewportRef.current;

    if (!track || !group || !viewport) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      gsap.set(track, { x: 0 });
      return;
    }

    let tween;

    const animate = () => {
      const width = group.scrollWidth;

      if (!width) return;

      tween?.kill();

      gsap.set(track, { x: 0 });

      tween = gsap.to(track, {
        x: -width,
        duration: width / TICKER_SPEED,
        ease: "none",
        repeat: -1,
      });
    };

    animate();

    const observer = new ResizeObserver(animate);
    observer.observe(group);

    const pause = () => tween?.pause();
    const resume = () => tween?.resume();

    viewport.addEventListener("mouseenter", pause);
    viewport.addEventListener("mouseleave", resume);
    viewport.addEventListener("focusin", pause);
    viewport.addEventListener("focusout", resume);

    return () => {
      observer.disconnect();
      tween?.kill();

      viewport.removeEventListener("mouseenter", pause);
      viewport.removeEventListener("mouseleave", resume);
      viewport.removeEventListener("focusin", pause);
      viewport.removeEventListener("focusout", resume);
    };
  }, [notices, copies]);

  // ====================================
  // SINGLE HORIZONTAL NOTICE UNIT
  // ====================================

  const renderUnit = (index, duplicated = false) => {
    const hidden = duplicated || index > 0;

    return (
      <div
        key={`${duplicated}-${index}`}
        ref={!duplicated && index === 0 ? unitRef : null}
        aria-hidden={hidden ? true : undefined}
        className="flex shrink-0 items-center"
      >
        {notices.map((notice) => {
          const href = safeLink(notice.link);

          return (
            <div
              key={notice._id}
              className="flex shrink-0 items-center gap-3 whitespace-nowrap"
            >
              <span className="shrink-0 text-lg sm:text-xl">
                {notice.icon || "📢"}
              </span>

              {href ? (
                <a
                  href={href}
                  target={
                    href.startsWith("http")
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  tabIndex={hidden ? -1 : undefined}
                  className="text-sm font-semibold text-white transition hover:text-[#F2A900] sm:text-base lg:text-lg"
                >
                  {notice.text}
                </a>
              ) : (
                <span className="text-sm font-semibold text-white sm:text-base lg:text-lg">
                  {notice.text}
                </span>
              )}

              <span
                aria-hidden="true"
                className="mx-6 shrink-0 text-lg font-bold text-[#FFCC00]"
              >
                ✦
              </span>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <section
      aria-label="School announcements"
      className="relative z-40 flex h-12 w-full items-center overflow-hidden bg-[#102C50] text-white shadow-sm sm:h-14"
    >
      {/* FIXED SCHOOL NOTICE - SAME X-AXIS */}
      <div className="relative z-10 flex h-full shrink-0 items-center gap-2 bg-[#F2A900] px-3 text-[#102C50] sm:px-5">
        <Megaphone size={18} className="shrink-0" />

        <span className="whitespace-nowrap text-[11px] font-extrabold uppercase tracking-wide sm:text-sm">
          School Notice
        </span>
      </div>

      {/* NOTICES MOVE ON X-AXIS */}
      <div
        ref={viewportRef}
        className="relative h-full min-w-0 flex-1 overflow-hidden"
        aria-live="off"
      >
        {notices.length ? (
          <div
            ref={trackRef}
            className="flex h-full w-max items-center"
          >
            <div
              ref={groupRef}
              className="flex h-full shrink-0 items-center"
            >
              {Array.from(
                { length: copies },
                (_, index) => renderUnit(index)
              )}
            </div>

            {/* Identical group creates seamless loop */}
            <div
              aria-hidden="true"
              className="flex h-full shrink-0 items-center"
            >
              {Array.from(
                { length: copies },
                (_, index) => renderUnit(index, true)
              )}
            </div>
          </div>
        ) : (
          <div className="flex h-full items-center px-3 text-xs font-medium text-white sm:text-sm">
            {loading
              ? "Loading school notices..."
              : error
              ? "Notices are temporarily unavailable."
              : "Welcome to Radiance Rahil International School"}
          </div>
        )}
      </div>
    </section>
  );
}