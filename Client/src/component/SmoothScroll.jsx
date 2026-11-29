import { useEffect } from "react";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SmoothScroll = () => {
  useEffect(() => {
    const useNativeScroll = window.matchMedia(
      "(width < 80rem), (prefers-reduced-motion: reduce), (hover: none) and (pointer: coarse)"
    );
    let lenis;

    const syncScrollMode = () => {
      if (useNativeScroll.matches) {
        lenis?.destroy();
        lenis = undefined;
        return;
      }

      if (lenis) return;
      lenis = new Lenis({
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
        autoRaf: true,
        anchors: true,
      });

      lenis.on("scroll", ScrollTrigger.update);
    };

    syncScrollMode();
    useNativeScroll.addEventListener("change", syncScrollMode);

    return () => {
      useNativeScroll.removeEventListener("change", syncScrollMode);
      lenis?.destroy();
    };
  }, []);

  return null;
};

export default SmoothScroll;