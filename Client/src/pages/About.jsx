import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  GraduationCap,
  Heart,
  Lightbulb,
  MapPin,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
gsap.registerPlugin(ScrollTrigger);
// Use the school's Cloudinary video and photo URLs from .env.
const images = {
  hero: import.meta.env.VITE_ABOUT_HERO_VIDEO,
  about: import.meta.env.VITE_ABOUT_IMAGE,
};
const principles = [
  {
    icon: BookOpen,
    title: "Quality Education",
    description: "Clear lessons and regular practice help children understand what they learn.",
  },
  {
    icon: Heart,
    title: "Values & Character",
    description: "We help children grow into kind, responsible and respectful people.",
  },
  {
    icon: Users,
    title: "Confidence Building",
    description: "Children ask questions, share ideas and join in with confidence.",
  },
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    description: "Children explore ideas, think independently and try new ways to solve problems.",
  },
];
const commitments = [
  "Every Child Learns Differently",
  "Growth Beyond the Classroom",
  "Creative Speaking Opportunities",
  "Respect, Responsibility, Discipline",
];
export default function About() {
  const pageRef = useRef(null);
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;
    const ctx = gsap.context(() => {
      gsap.from(".about-hero-item", {
        opacity: 0,
        y: 21,
        duration: 0.64,
        stagger: 0.1,
        ease: "power2.out",
      });

      gsap.utils.toArray(".about-reveal").forEach((element) => {
        gsap.from(element, {
          opacity: 0.85,
          y: 26,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={pageRef}
      className="w-full overflow-x-hidden bg-white text-[#102C50]"
    >
      {/* ================= HERO ================= */}
      <section className="relative flex min-h-64 items-center overflow-hidden bg-[#102C50] py-3 sm:min-h-68 lg:min-h-86 lg:py-8">
        <video
          src={images.hero}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-linear-to-r from-[#071D36]/95 via-[#102C50]/85 to-[#102C50]/45" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="about-hero-item mb-2 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white sm:mb-4 sm:px-4 sm:py-2">
              <Sparkles size={15} className="text-[#F2A900]" />
              About our school
            </div>

            <h1 className="leading-[1.08] sm:leading-none about-hero-item text-[clamp(28px,9vw,36px)] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Life at <span className="text-[#F2A900]">Radiance Rahil</span>
            </h1>

            <p className="about-hero-item mt-2 max-w-2xl text-sm leading-[1.35] text-slate-200 sm:text-base lg:mt-5">
              A closer look at our school, how children learn here, and the values we share.
            </p>

            <div className="about-hero-item mt-2 flex items-center gap-2 text-sm text-white/85 lg:mt-7">
              <MapPin size={17} className="text-[#F2A900]" />
              Simri Bakhtiyarpur, Saharsa, Bihar
            </div>
          </div>
        </div>
      </section>

      {/* ================= INTRODUCTION ================= */}
      <section className="py-6 sm:py-8 lg:py-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
          {/* Left photo */}
          <div className="about-reveal relative">
            <div className="relative overflow-hidden rounded-3xl bg-slate-100 shadow-xl shadow-[#102C50]/10">
              <img
                src={images.about}
                alt="Students taking part in a learning activity at school"
                loading="lazy"
                className="h-60 w-full object-cover object-[center_75%] sm:h-80 lg:h-96"
              />

              <div className="absolute inset-0 bg-linear-to-t from-[#102C50]/40 via-transparent to-transparent" />
            </div>

          </div>

          {/* Right content */}
          <div className="about-reveal">
            <h2 className="text-3xl leading-[1.12] font-bold tracking-tight sm:text-4xl lg:text-[43px]">
              Welcome to
              <span className="block text-[#B78100]">
                Radiance Rahil
              </span>
              International School
            </h2>

            <p className="mt-2 text-[15px] leading-[1.4] text-slate-600">
              At Radiance Rahil International School, children learn to ask questions, share ideas and work together while growing in confidence and curiosity.
            </p>

            <p className="mt-1 text-[15px] leading-[1.4] text-slate-600">
              Every child learns at their own pace. We encourage good habits, build confidence and celebrate steady progress along the way.
            </p>

            <div className="mt-3 grid gap-x-3 gap-y-1.5 sm:grid-cols-2">
              {commitments.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#102C50]"
                >
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-[#D69A00]"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <Link
              to="/contact"
              className="btn-link mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13px] bg-[#F2A900] font-bold text-[#102C50] transition-all duration-300 hover:bg-[#FFD05B]  hover:shadow-lg"
            >
              Talk to Us <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= MISSION & VISION ================= */}
      <section className="bg-[#F7F9FC] py-4 sm:py-5 lg:py-6">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="about-reveal mx-auto mb-5 max-w-2xl text-center">
            <span className="text-sm font-bold tracking-widest text-[#B78100] uppercase">
              What Matters to Us
            </span>

            <h2 className="leading-[1.08] mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
              What We <span className="text-[#B78100]">Believe In</span>
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              We want children to understand their lessons, speak up when they have a question and treat others with respect.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Target,
                title: "Our Mission",
                description:
                  "We teach with care, explain ideas clearly, and help every child grow into a capable learner.",
              },
              {
                icon: Eye,
                title: "Our Vision",
                description:
                  "We want children to enjoy learning, think independently, and build confidence as they prepare for tomorrow.",
              },
              {
                icon: ShieldCheck,
                title: "Our Values",
                description:
                  "Kindness, honesty, respect, and responsibility help children treat others well, work together, and grow each day.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="about-reveal group rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8"
                >
                  <div className="flex items-center gap-3 md:gap-2 lg:gap-3">
                    <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF4D8] transition-colors duration-300 group-hover:bg-[#102C50] md:max-lg:size-10">
                      <Icon
                        size={26}
                        className="text-[#B78100] transition-colors duration-300 group-hover:text-white"
                      />
                    </div>
                    <h3 className="leading-[1.15] text-xl font-bold md:max-lg:text-base">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= LEARNING APPROACH ================= */}
      <section className="py-4 sm:py-5 lg:py-6">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="about-reveal mx-auto mb-5 max-w-2xl text-center">
            <span className="text-sm font-bold tracking-widest text-[#B78100] uppercase">
              How Children Learn Here
            </span>

            <h2 className="leading-[1.08] mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
              Learning That{" "}
              <span className="text-[#B78100]">Makes Sense</span>
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Clear explanations, practice and open conversation help children make sense of new ideas.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="about-reveal group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F2A900] hover:shadow-lg"
                >
                  <div className="flex items-center gap-2">
                    <div className="flex size-13 shrink-0 items-center justify-center rounded-xl bg-[#EEF3FA] text-[#102C50] transition-colors group-hover:bg-[#FFF4D8]">
                      <Icon size={25} />
                    </div>
                    <h3 className="leading-[1.15] text-base font-bold xl:text-lg">
                      {item.title}
                    </h3>
                    <span className="ml-auto text-lg font-bold text-slate-200">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-3 line-clamp-3 text-sm leading-[1.3] text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      {/* ================= ADMISSIONS CTA ================= */}
      <section className="px-5 pb-6 sm:px-8 sm:pb-8 lg:px-12">
        <div className="about-reveal relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#102C50] px-6 py-9 text-center sm:px-10 sm:py-12">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-24 h-64 w-64 rounded-full border-35 border-white/5"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-32 -left-20 h-64 w-64 rounded-full bg-[#F2A900]/10 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            {/* <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
              <GraduationCap
                size={27}
                className="text-[#F2A900]"
              />
            </div> */}
            <h2 className="leading-[1.08] mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Have questions about admission?
              <span className="mt-1 block text-[#F2A900]">
                Talk with our school team
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
              Ask us about classes, the admission process or arranging a school visit. Weâ€™ll be happy to help.
            </p>

            <div className="mt-5 flex flex-col items-center justify-center gap-2 sm:flex-row">
              <Link
                to="/admissions"
                className="btn-link inline-flex w-full max-w-72 items-center justify-center gap-1.5 rounded-xl bg-[#F2A900] px-4 py-2 text-xs font-bold text-[#102C50] transition-all duration-300 hover:bg-[#FFD05B] sm:w-auto sm:px-4 sm:py-2 sm:text-xs lg:px-5 lg:py-2.5 lg:text-[13px]"
              >
                Admission information
                <ArrowRight size={16} className="lg:size-[18px]" />
              </Link>

              <Link
                to="/contact"
                className="btn-link inline-flex w-full max-w-72 items-center justify-center rounded-xl border border-white/35 px-4 py-2 text-xs font-semibold text-white transition-all duration-300 hover:bg-white/10 sm:w-auto sm:px-4 sm:py-2 sm:text-xs lg:px-5 lg:py-2.5 lg:text-[13px]"
              >
                Contact the School
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
