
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
            <div className="about-hero-item hidden flex-wrap items-center gap-2 text-sm text-white/80 lg:mb-6 lg:flex">
              {/* <Link to="/" className="hover:text-[#F2A900]">
                Home
              </Link> */}
              {/* <ChevronRight size={15} />
              <span className="font-semibold text-[#F2A900]">
                About Us
              </span> */}
            </div>

            <div className="about-hero-item mb-2 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase backdrop-blur-sm lg:mb-5">
              <Sparkles size={15} className="text-[#F2A900]" />
              Get to Know Our School
            </div>

            <h1 className="leading-[1.08] sm:leading-none about-hero-item text-[clamp(28px,9vw,36px)] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Life at <span className="text-[#F2A900]">Radiance Rahil</span>
            </h1>

            <p className="about-hero-item mt-2 max-w-2xl text-sm leading-[1.35] text-slate-200 sm:text-base lg:mt-5">
              School is where children make friends, ask questions
              and try things for the first time. Here's a little more
              about the place we want them to feel at home.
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

            <div className="absolute -bottom-6 left-4 right-4 max-w-56 rounded-xl border border-slate-100 bg-white px-1.5 py-1 shadow-xl sm:left-auto sm:-right-4 lg:-bottom-5 lg:max-w-77.5 lg:rounded-2xl lg:px-3 lg:py-2">
              <div className="flex items-center gap-1 lg:gap-2">
                <div className="flex size-7 shrink-0 items-center justify-center rounded-xl bg-[#FFF4D8] lg:size-10">
                  <GraduationCap
                    size={25}
                    className="text-[#A87500] max-lg:size-5"
                  />
                </div>

                <div>
                  <p className="text-xs font-bold leading-4 tracking-tight text-[#102C50] lg:text-base">
                    More Than Classroom Lessons
                  </p>
                  <p className="text-[10px] leading-3.5 tracking-tight text-slate-500 lg:text-xs">
                    Learning • Friendship • Confidence
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right content */}
          <div className="about-reveal">
            {/* <span className="inline-flex items-center gap-2 text-sm font-bold tracking-widest text-[#B78100] uppercase">
              <span className="h-0.5 w-8 bg-[#F2A900]" />
              Who We Are
            </span> */}

            <h2 className="text-3xl leading-[1.12] font-bold tracking-tight sm:text-4xl lg:text-[43px]">
              Welcome to
              <span className="block text-[#B78100]">
                Radiance Rahil
              </span>
              International School
            </h2>

            <p className="mt-3 text-[15px] leading-[1.35] text-slate-600">
              At Radiance Rahil International School, we want
              children to enjoy coming to school and feel
              comfortable asking questions. Along with their
              lessons, we pay attention to how they communicate,
              work with others and grow in confidence.
            </p>

            <p className="mt-2 text-[15px] leading-[1.35] text-slate-600">
              Every child learns a little differently. Our aim
              is to offer patient guidance, encourage curiosity
              and give children chances to discover what they
              are good at. We believe steady progress and good
              habits matter just as much as marks.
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

            <p className="mt-2 text-sm leading-[1.35] text-slate-600 sm:text-base">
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

                  {/* <div className="mt-4 h-1 w-10 rounded-full bg-[#F2A900]" /> */}

                  <p className="mt-5 text-sm leading-[1.35] text-slate-600">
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

            <p className="mt-2 text-sm leading-[1.35] text-slate-600 sm:text-base">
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

                  <p className="mt-3 text-sm leading-[1.35] text-slate-600">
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
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
              <GraduationCap
                size={27}
                className="text-[#F2A900]"
              />
            </div>

            <h2 className="leading-[1.08] mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Thinking About Admission?
              <span className="mt-1 block text-[#F2A900]">
                We'd Be Glad to Help
              </span>
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-[1.35] text-slate-200 sm:text-base">
              Choosing a school takes thought. If you'd like
              to know more about our classes, the admission
              process or visiting the campus, please get
              in touch with us.
            </p>

            <div className="mt-5 flex flex-col items-center justify-center gap-2 sm:flex-row">
              <Link
                to="/admissions"
                className="btn-link inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#F2A900] px-5 py-2.5 text-[13px] font-bold text-[#102C50] transition-all duration-300 hover:bg-[#FFD05B] sm:w-auto"
              >
                Ask About Admissions
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/contact"
                className="btn-link inline-flex w-full items-center justify-center rounded-xl border border-white/35 px-5 py-2.5 text-[13px] font-semibold text-white transition-all duration-300 hover:bg-white/10 sm:w-auto"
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
