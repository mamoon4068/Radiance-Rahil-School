
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  Mic2,
  Trophy,
  Palette,
  Music2,
  FlaskConical,
  UsersRound,
  Heart,
  Leaf,
  BookOpen,
  Handshake,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// ----------------------------------------
// SAMPLE PHOTOS
// Replace these with your Cloudinary URLs.
// Use real school photos before publishing.
// ----------------------------------------

const photo = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85`;

// ----------------------------------------
// SCHOOL ACTIVITIES
// ----------------------------------------

const activities = [
  {
    title: "Public Speaking",
    description:
      "Small talks and stage activities help children speak with more confidence.",
    icon: Mic2,
    category: "Communication",
    image: photo("photo-1531482615713-2afd69097998"),
  },
  {
    title: "Sports & Games",
    description:
      "Playing together teaches teamwork, patience and fair play.",
    icon: Trophy,
    category: "Fitness",
    image: photo("photo-1546519638-68e109498ffc"),
  },
  {
    title: "Art & Craft",
    description:
      "Drawing, painting and making things give children room to be creative.",
    icon: Palette,
    category: "Creativity",
    image: photo("photo-1513364776144-60967b0f800f"),
  },
  {
    title: "Music & Cultural Events",
    description:
      "Songs, dance and celebrations bring happiness to school life.",
    icon: Music2,
    category: "Culture",
    image: photo("photo-1492684223066-81342ee5ff30"),
  },
  {
    title: "Science & Discovery",
    description:
      "Simple experiments and projects encourage children to ask questions.",
    icon: FlaskConical,
    category: "Exploration",
    image: photo("photo-1532094349884-543bc11b234d"),
  },
  {
    title: "Quizzes & Team Activities",
    description:
      "Fun challenges help students think, share ideas and learn together.",
    icon: UsersRound,
    category: "Teamwork",
    image: photo("photo-1523240795612-9a054b0db644"),
  },
];

// ----------------------------------------
// MORE ACTIVITIES
// ----------------------------------------

const moreActivities = [
  {
    title: "Yoga & Wellness",
    description: "Time to stretch, breathe and feel fresh.",
    icon: Heart,
  },
  {
    title: "Nature & Environment",
    description: "Learning to care for plants and our surroundings.",
    icon: Leaf,
  },
  {
    title: "Reading & Writing",
    description: "Sharing stories, poems and new ideas.",
    icon: BookOpen,
  },
  {
    title: "Leadership & Life Skills",
    description: "Learning to help others and take responsibility.",
    icon: Handshake,
  },
];

const benefits = [
  "Build confidence",
  "Make new friends",
  "Learn teamwork",
  "Discover new interests",
];

// ----------------------------------------
// MAIN PAGE
// ----------------------------------------

export default function CoCurricular() {
  const pageRef = useRef(null);

  useEffect(() => {
    // Respect reduced-motion accessibility settings
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      // Hero text animation
      gsap.from(".cc-hero-text", {
        opacity: 0,
        y: 21,
        duration: 0.64,
        stagger: 0.1,
        ease: "power2.out",
      });

      // Hero image animation
      gsap.from(".cc-hero-image", {
        opacity: 0,
        scale: 0.96,
        duration: 1,
        ease: "power2.out",
      });

      // Animation when sections enter viewport
      gsap.utils.toArray(".cc-reveal").forEach((element) => {
        gsap.from(element, {
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            once: true,
          },
          opacity: 0.85,
          y: 21,
          duration: 0.56,
          ease: "power2.out",
        });
      });
    }, pageRef);

    // Remove animations on component unmount
    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={pageRef}
      className="overflow-hidden bg-[#F8FAF8] text-[#17354A]"
    >
      {/* ======================================
          1. HERO SECTION
      ====================================== */}

      <section className="relative overflow-hidden bg-[#EDF6F2]">
        <div className="page-hero mx-auto grid max-w-7xl items-center gap-y-1 px-5 pt-2 pb-6 sm:px-8 lg:grid-cols-2 lg:gap-x-16 lg:px-10 lg:pt-3">

          {/* Left content */}

          <div>
            <div className="cc-hero-text mb-1 inline-flex items-center gap-2 rounded-full border border-[#C5E3D9] bg-white px-4 py-1 text-xs font-bold tracking-wide text-[#F2A900] lg:py-1 lg:text-sm">
              <Sparkles size={16} />
              Learning Beyond Books
            </div>

            <h1 className="cc-hero-text max-w-xl text-[clamp(25px,8vw,28px)] font-extrabold leading-[1.08] tracking-tight text-[#17354A] sm:text-3xl lg:text-[clamp(40px,4vw,48px)]">
              Learning is more
              <span className="block text-[#F2A900]">
                than books.
              </span>
            </h1>

            <p className="cc-hero-text mt-1 max-w-lg text-sm leading-[1.35] text-[#5C6F7B] sm:text-sm lg:text-base">
              Some children love to speak. Some love to paint
              or play. At Radiance Rahil International School,
              we believe every child deserves a chance to try
              something new.
            </p>

            <div className="cc-hero-text mt-1 flex flex-wrap gap-2 max-lg:[&>*]:px-2 max-lg:[&>*]:py-2 max-lg:[&>*]:text-xs lg:mt-2 lg:gap-4">
              <a
                href="#activities"
                className="btn-link inline-flex items-center gap-1.5 rounded-xl bg-[#F2A900] px-4 py-2.5 text-[13px] font-bold text-black shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#ecf0ef] hover:shadow-lg"
              >
                Explore Activities
                <ArrowRight size={18} />
              </a>

              <Link
                to="/admissions"
                className="btn-link inline-flex items-center gap-1.5 rounded-xl border border-[#C9DAD4] bg-white px-4 py-2.5 text-[13px] font-bold text-[#17354A] transition-colors hover:border-[#238F85] hover:text-[#238F85]"
              >
                Admissions
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="cc-hero-text mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 max-lg:[&>span]:text-xs lg:mt-2 lg:gap-x-6 lg:gap-y-3">
              <span className="flex items-center gap-2 text-sm font-semibold text-[#546B75]">
                <CheckCircle2 size={17} className="text-[#238F85]" />
                Creative Learning
              </span>

              <span className="flex items-center gap-2 text-sm font-semibold text-[#546B75]">
                <CheckCircle2 size={17} className="text-[#238F85]" />
                Growing Together
              </span>
            </div>
          </div>

          {/* Right image */}

          <div className="cc-hero-image relative mx-auto w-full max-w-xl">
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#F4BC65]/35 blur-2xl" />

            <div className="relative overflow-hidden rounded-[28px] border-[6px] border-white shadow-xl">
              <img
                src={import.meta.env.VITE_CO_CURRICULAR_HERO_IMAGE}
                alt="Students learning together"
                className="h-20 w-full object-cover lg:h-72"
                loading="eager"
              />

              <div className="absolute inset-0 bg-linear-to-t from-[#17354A]/35 via-transparent to-transparent" />
            </div>

            {/* Small floating card */}

            <div className="absolute -bottom-5 left-3 right-3 flex items-center gap-2 rounded-2xl border border-white/80 bg-white px-3 py-1 shadow-lg sm:-left-6 sm:right-auto sm:max-w-xs lg:gap-3 lg:px-5 lg:py-2">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-[#E3F3EE] text-[#238F85] lg:size-10">
                <Heart size={22} className="max-lg:size-4" />
              </div>

              <div>
                <p className="leading-[1.35] text-sm font-extrabold text-[#17354A]">
                  Every child matters
                </p>
                <p className="text-xs leading-[1.2] text-[#697D85] lg:leading-4">
                  Every interest deserves encouragement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================
          2. ACTIVITIES SECTION
      ====================================== */}

      <section
        id="activities"
        className="scroll-mt-24 px-5 py-6 sm:px-8 lg:px-10 lg:py-10"
      >
        <div className="mx-auto max-w-7xl">

          {/* Heading */}

          <div className="cc-reveal mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F2A900]">
              Our Activities
            </span>

            <h2 className="leading-[1.08] mt-4 text-3xl font-extrabold tracking-tight text-[#17354A] sm:text-4xl">
              A chance to try,
              <span className="text-[#F2A900]"> learn and grow.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-[1.35] text-[#667985] sm:text-base">
              School is also about making friends, trying new
              things and finding what you enjoy. These are
              some of the activities that make learning fun.
            </p>
          </div>

          {/* Activity cards */}

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activities.map((activity) => {
              const Icon = activity.icon;

              return (
                <article
                  key={activity.title}
                  className="cc-reveal group overflow-hidden rounded-2xl border border-[#E4ECE8] bg-white shadow-[0_4px_20px_rgba(23,53,74,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* Card image */}

                  <div className="relative h-52 overflow-hidden bg-[#E5EFEA]">
                    <img
                      src={activity.image}
                      alt={activity.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#238F85] shadow-sm">
                      {activity.category}
                    </span>
                  </div>

                  {/* Card content */}

                  <div className="p-6">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#E7F4EF] text-[#238F85]">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>

                    <h3 className="leading-[1.15] text-xl font-extrabold text-[#17354A]">
                      {activity.title}
                    </h3>

                    <p className="mt-3 text-sm leading-[1.35] text-[#687C86]">
                      {activity.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================================
          3. MORE ACTIVITIES
      ====================================== */}

      <section className="bg-[#EFF6F3] px-5 py-6 sm:px-8 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-7xl">

          <div className="cc-reveal mb-10 max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F2A900]">
              More Ways To Learn
            </span>

            <h2 className="leading-[1.08] mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Little activities.
              <span className="text-[#F2A900]"> Big lessons.</span>
            </h2>

            <p className="mt-4 text-sm leading-[1.35] text-[#667985] sm:text-base">
              Everyday experiences can teach children
              important things about themselves and others.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {moreActivities.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="cc-reveal rounded-2xl border border-[#DEEAE5] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#E5F3EE] text-[#238F85]">
                      <Icon size={23} strokeWidth={1.8} />
                    </div>
                    <h3 className="leading-[1.15] text-lg font-extrabold text-[#17354A]">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-[1.35] text-[#6A7D86]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================================
          4. WHY ACTIVITIES MATTER
      ====================================== */}

      <section className="px-5 py-6 sm:px-8 lg:px-10 lg:py-10">
        <div className="cc-reveal mx-auto grid max-w-7xl items-center gap-10 rounded-[28px] bg-[#17354A] px-6 py-10 sm:px-10 lg:grid-cols-2 lg:px-14 lg:py-16">

          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F4BC65]">
              Growing With Confidence
            </span>

            <h2 className="mt-5 max-w-lg text-3xl font-extrabold leading-[1.08] text-white sm:text-4xl">
              Every child has something special.
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-[1.35] text-[#D5E3E8] sm:text-base">
              A child may discover a love for drawing,
              make a new friend on the playground or find
              the courage to speak in front of others.
              These small moments are worth celebrating.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-5 py-5"
              >
                <CheckCircle2
                  size={20}
                  className="shrink-0 text-[#F4BC65]"
                />

                <span className="text-sm font-bold text-white">
                  {benefit}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================
          5. ADMISSION CTA
      ====================================== */}

      <section className="bg-[#E7F3EF] px-5 py-6 text-center sm:px-8 lg:py-10">
        <div className="cc-reveal mx-auto max-w-2xl">
          <span className="inline-flex items-center gap-2 text-sm font-bold text-[#F2A900]">
            <Heart size={17} />
            Radiance Rahil International School
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-[1.08] text-[#17354A] sm:text-4xl">
            Give your child room to grow.
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-[1.35] text-[#5F7380] sm:text-base">
            Good learning starts with curiosity,
            encouragement and the freedom to try.
            We would love to hear from you.
          </p>

          <Link
            to="/admissions"
            className="btn-link mt-8 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F2A900] px-5 py-3 text-[13px] font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-[#e8f3f2] hover:shadow-lg"
          >
            Explore Admissions
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
