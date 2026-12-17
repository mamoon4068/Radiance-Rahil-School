
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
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
    description:
      "We focus on clear explanations, regular practice and helping children understand what they learn.",
  },
  {
    icon: Heart,
    title: "Values & Character",
    description:
      "Good manners matter. We encourage children to be kind, responsible and respectful of others.",
  },
  {
    icon: Users,
    title: "Confidence Building",
    description:
      "Children are encouraged to ask questions, share their thoughts and take part in group activities.",
  },
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    description:
      "We give children room to explore ideas, think for themselves and try different solutions.",
  },
];

const commitments = [
  "Learning at each child's pace",
  "Progress in and beyond the classroom",
  "Opportunities to speak and create",
  "Respect, good habits and responsibility",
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
      <section className="relative flex min-h-90 items-center overflow-hidden bg-[#102C50] py-20 sm:min-h-105">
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
            <div className="about-hero-item mb-6 flex flex-wrap items-center gap-2 text-sm text-white/80">
              {/* <Link to="/" className="hover:text-[#F2A900]">
                Home
              </Link> */}
              {/* <ChevronRight size={15} />
              <span className="font-semibold text-[#F2A900]">
                About Us
              </span> */}
            </div>

            <div className="about-hero-item mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase backdrop-blur-sm">
              <Sparkles size={15} className="text-[#F2A900]" />
              Get to Know Our School
            </div>

            <h1 className="about-hero-item text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Life at <span className="text-[#F2A900]">Radiance Rahil</span>
            </h1>

            <p className="about-hero-item mt-5 max-w-2xl text-sm leading-8 text-slate-200 sm:text-base">
              School is where children make friends, ask questions
              and try things for the first time. Here's a little more
              about the place we want them to feel at home.
            </p>

            <div className="about-hero-item mt-7 flex items-center gap-2 text-sm text-white/85">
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
                className="h-82.5 w-full object-cover sm:h-107.5 lg:h-122.5"
              />

              <div className="absolute inset-0 bg-linear-to-t from-[#102C50]/40 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-6 left-4 right-4 max-w-56 rounded-xl border border-slate-100 bg-white p-2 shadow-xl sm:left-auto sm:-right-4 lg:-bottom-5 lg:max-w-77.5 lg:rounded-2xl lg:p-5">
              <div className="flex items-center gap-1.5 lg:gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-[#FFF4D8] lg:size-12">
                  <GraduationCap
                    size={25}
                    className="text-[#A87500] max-lg:size-5"
                  />
                </div>

                <div>
                  <p className="text-xs font-bold text-[#102C50] lg:text-base">
                    More Than Classroom Lessons
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500 lg:mt-1 lg:text-xs">
                    Learning • Friendship • Confidence
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right content */}
          <div className="about-reveal pt-6 lg:pt-0">
            {/* <span className="inline-flex items-center gap-2 text-sm font-bold tracking-widest text-[#B78100] uppercase">
              <span className="h-0.5 w-8 bg-[#F2A900]" />
              Who We Are
            </span> */}

            <h2 className="mt-5 text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-[43px]">
              Welcome to
              <span className="mt-2 block text-[#B78100]">
                Radiance Rahil
              </span>
              International School
            </h2>

            <p className="mt-6 text-[15px] leading-8 text-slate-600">
              At Radiance Rahil International School, we want
              children to enjoy coming to school and feel
              comfortable asking questions. Along with their
              lessons, we pay attention to how they communicate,
              work with others and grow in confidence.
            </p>

            <p className="mt-4 text-[15px] leading-8 text-slate-600">
              Every child learns a little differently. Our aim
              is to offer patient guidance, encourage curiosity
              and give children chances to discover what they
              are good at. We believe steady progress and good
              habits matter just as much as marks.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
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
              className="mt-9 inline-flex items-center gap-3 rounded-xl px-6 py-3.5 text-sm bg-[#F2A900] font-bold text-[#102C50] transition-all duration-300 hover:bg-[#FFD05B]  hover:shadow-lg"
            >
              Talk to Us <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= MISSION & VISION ================= */}
      <section className="bg-[#F7F9FC] py-6 sm:py-8 lg:py-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="about-reveal mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-bold tracking-widest text-[#B78100] uppercase">
              What Matters to Us
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              What We <span className="text-[#B78100]">Believe In</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              We want children to understand what they learn,
              feel confident speaking up and treat the people
              around them with care.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Target,
                title: "Our Mission",
                description:
                  "To teach with care, explain things clearly and help children become capable, confident and considerate people.",
              },
              {
                icon: Eye,
                title: "Our Vision",
                description:
                  "We hope every child grows into someone who enjoys learning, thinks independently and treats others well.",
              },
              {
                icon: ShieldCheck,
                title: "Our Values",
                description:
                  "We value honesty, kindness, respect, responsibility and working together. These are habits we encourage every day.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="about-reveal group rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF4D8] transition-colors duration-300 group-hover:bg-[#102C50]">
                    <Icon
                      size={26}
                      className="text-[#B78100] transition-colors duration-300 group-hover:text-white"
                    />
                  </div>

                  <h3 className="text-xl font-bold">
                    {item.title}
                  </h3>

                  {/* <div className="mt-4 h-1 w-10 rounded-full bg-[#F2A900]" /> */}

                  <p className="mt-5 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= LEARNING APPROACH ================= */}
      <section className="py-6 sm:py-8 lg:py-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="about-reveal mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-bold tracking-widest text-[#B78100] uppercase">
              How Children Learn Here
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Learning That{" "}
              <span className="text-[#B78100]">Makes Sense</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Children learn best when they understand the lesson
              and feel free to ask questions. We make space for
              practice, conversation and new ideas.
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
                  <div className="flex items-start justify-between">
                    <div className="flex h-13 w-13 items-center justify-center rounded-xl bg-[#EEF3FA] text-[#102C50] transition-colors group-hover:bg-[#FFF4D8]">
                      <Icon size={25} />
                    </div>

                    <span className="text-lg font-bold text-slate-200">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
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
        <div className="about-reveal relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#102C50] px-6 py-12 text-center sm:px-10 sm:py-16">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-24 h-64 w-64 rounded-full border-35 border-white/5"
          />

          <div
            aria-hidden="true"
            className="absolute -bottom-32 -left-20 h-64 w-64 rounded-full bg-[#F2A900]/10 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
              <GraduationCap
                size={27}
                className="text-[#F2A900]"
              />
            </div>

            <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Thinking About Admission?
              <span className="mt-2 block text-[#F2A900]">
                We'd Be Glad to Help
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-slate-200 sm:text-base">
              Choosing a school takes thought. If you'd like
              to know more about our classes, the admission
              process or visiting the campus, please get
              in touch with us.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/admissions"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F2A900] px-7 py-3.5 text-sm font-bold text-[#102C50] transition-all duration-300 hover:bg-[#FFD05B] sm:w-auto"
              >
                Ask About Admissions
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center rounded-xl border border-white/35 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10 sm:w-auto"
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
