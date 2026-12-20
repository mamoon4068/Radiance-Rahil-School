
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calculator,
  FlaskConical,
  Globe2,
  Palette,
  Dumbbell,
  Lightbulb,
  MessageCircle,
  UsersRound,
  ClipboardCheck,
  CheckCircle2,
  GraduationCap,
  Heart,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// --------------------------------------
// IMAGE
// Replace with your Cloudinary image
// --------------------------------------

const curriculumBgImage = import.meta.env.VITE_CURRICULUM_HERO_IMAGE;

const heroImage =
  import.meta.env.VITE_CURRICULUM_MAIN_HERO_IMAGE ||
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85";

// --------------------------------------
// SUBJECTS
// Edit to match your school curriculum
// --------------------------------------

const subjects = [
  {
    title: "English & Languages",
    description:
      "Reading, writing, listening and speaking with confidence.",
    icon: BookOpen,
  },
  {
    title: "Mathematics",
    description:
      "Learning numbers, patterns and everyday problem-solving.",
    icon: Calculator,
  },
  {
    title: "Science",
    description:
      "Asking questions and discovering how things work.",
    icon: FlaskConical,
  },
  {
    title: "Social Studies",
    description:
      "Learning about people, places, history and our world.",
    icon: Globe2,
  },
  {
    title: "Art & Creativity",
    description:
      "Drawing, making and sharing new ideas.",
    icon: Palette,
  },
  {
    title: "Health & Physical Education",
    description:
      "Staying active and learning healthy habits.",
    icon: Dumbbell,
  },
];

// --------------------------------------
// NATIONAL LEARNING STAGES
// General NCF reference, not a confirmed
// list of classes offered by the school.
// --------------------------------------

const stages = [
  {
    name: "Foundational",
    classes: "Preschool – Class 2",
    heading: "A happy start to learning",
    description:
      "Young children learn through stories, games, songs and everyday experiences. The focus is on feeling comfortable, being curious and building early skills.",
    points: [
      "Letters, sounds and simple words",
      "Counting, shapes and patterns",
      "Stories, songs and picture books",
      "Learning through play",
    ],
  },
  {
    name: "Preparatory",
    classes: "Classes 3 – 5",
    heading: "Building strong basics",
    description:
      "Children begin to explore subjects in more detail. Reading, writing, mathematics and practical activities help them become more independent learners.",
    points: [
      "Reading and writing practice",
      "Mathematics in daily life",
      "Exploring the world around us",
      "Creative classroom activities",
    ],
  },
  {
    name: "Middle",
    classes: "Classes 6 – 8",
    heading: "Learning to think deeper",
    description:
      "Students start looking at ideas from different angles. They learn to ask better questions, discuss topics and work through problems.",
    points: [
      "Science and observation",
      "Mathematical reasoning",
      "Languages and communication",
      "Projects and group discussions",
    ],
  },
  {
    name: "Secondary",
    classes: "Classes 9 – 12",
    heading: "Getting ready for what comes next",
    description:
      "Learning becomes more detailed and focused. Students develop subject knowledge, study habits and the confidence to make informed choices.",
    points: [
      "Deeper subject understanding",
      "Critical thinking and reasoning",
      "Independent study and revision",
      "Exploring future interests",
    ],
  },
];

// --------------------------------------
// TEACHING APPROACH
// --------------------------------------

const approach = [
  {
    icon: MessageCircle,
    number: "01",
    title: "Ask Questions",
    description:
      "Every question is a chance to learn something new.",
  },
  {
    icon: Lightbulb,
    number: "02",
    title: "Learn by Doing",
    description:
      "Simple activities make difficult ideas easier to understand.",
  },
  {
    icon: UsersRound,
    number: "03",
    title: "Learn Together",
    description:
      "Sharing ideas helps children listen and understand others.",
  },
  {
    icon: ClipboardCheck,
    number: "04",
    title: "Practice & Improve",
    description:
      "Regular practice helps children see how far they have come.",
  },
];

// --------------------------------------
// MAIN COMPONENT
// --------------------------------------

export default function Curriculum() {
  const pageRef = useRef(null);
  const [activeStage, setActiveStage] = useState(0);

  const selectedStage = stages[activeStage];

  // ------------------------------------
  // GSAP ANIMATIONS
  // ------------------------------------

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".curr-hero", {
        opacity: 0,
        y: 22,
        duration: 0.64,
        stagger: 0.1,
        ease: "power2.out",
      });

      gsap.utils.toArray(".curr-reveal").forEach((element) => {
        gsap.from(element, {
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            once: true,
          },
          opacity: 0.85,
          y: 19,
          duration: 0.56,
          ease: "power2.out",
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={pageRef}
      className="overflow-clip bg-[#F8FAF8] text-[#17354A]"
    >
      {/* ==================================
          1. HERO SECTION
      ================================== */}

     <section
  className="relative bg-[#EDF6F2] bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage: curriculumBgImage
      ? `url("${curriculumBgImage}")`
      : "none",
  }}
>
  {/* Background overlay - keeps text readable */}
  <div className="pointer-events-none absolute inset-0 bg-[#EDF6F2]/85" />

  <div className="min-h-64 sm:min-h-56 lg:min-h-86 relative z-10 mx-auto grid max-w-7xl items-center gap-y-1 px-3 pt-1 pb-3 lg:pt-2 sm:grid-cols-[1.2fr_1fr] sm:gap-x-5 sm:px-5 lg:gap-y-2 lg:gap-x-8 lg:px-10 lg:pb-4">

    {/* Left content */}

    <div>
      <div className="curr-hero mb-1 inline-flex items-center gap-2 rounded-full border border-[#C9E7DB] bg-white px-4 py-1 lg:py-2 text-xs font-bold text-[#F2A900] sm:text-sm">
        <BookOpen size={16} />
        Our Curriculum
      </div>

      <h1 className="curr-hero text-[20px] font-extrabold leading-[1.12] tracking-tight sm:text-[22px] lg:text-[34px]">
        A better way
        <span className="block text-[#F2A900]">
          to learn and grow.
        </span>
      </h1>

      <p className="curr-hero mt-1 lg:mt-2 text-xs lg:text-sm leading-[1.35] text-[#526975]">
        At Radiance Rahil International School, we encourage understanding, curiosity, confidence, and exploration.
      </p>

      <div className="curr-hero mt-1 lg:mt-2 flex flex-wrap gap-1 lg:gap-2">
        <a
          href="#learning-stages"
          className="btn-link inline-flex min-h-9 lg:min-h-10 items-center gap-1 rounded-xl bg-[#F2A900] px-1.5 py-1.5 text-[11px] sm:px-2 sm:text-xs lg:px-3 lg:text-[13px] font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-[#e7f0ef] hover:shadow-lg"
        >
          Explore Curriculum
          <ArrowRight size={18} />
        </a>

        <Link
          to="/admissions"
          className="btn-link inline-flex min-h-9 lg:min-h-10 items-center gap-1 rounded-xl border border-[#C7DCD2] bg-white px-1.5 py-1.5 text-[11px] sm:px-2 sm:text-xs lg:px-3 lg:text-[13px] font-bold text-[#17354A] transition-colors hover:border-[#238F85]"
        >
          Admissions
          <ArrowUpRight size={17} />
        </Link>
      </div>

      {/* <div className="curr-hero mt-2 flex flex-wrap gap-x-4 gap-y-1">
        <span className="flex items-center gap-1 text-xs font-semibold text-[#617783]">
          <CheckCircle2
            size={18}
            className="text-[#F2A900]"
          />
          Strong Basics
        </span>

        <span className="flex items-center gap-1 text-xs font-semibold text-[#617783]">
          <CheckCircle2
            size={18}
            className="text-[#F2A900]"
          />
          Curious Minds
        </span>
      </div> */}
    </div>

    {/* Right image */}

    <div className="curr-hero relative mx-auto w-full max-w-xl max-sm:rounded-2xl max-sm:bg-white max-sm:shadow-lg">
      <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#F4BC65]/40 blur-2xl" />

      <div className="relative overflow-hidden rounded-2xl border-4 border-white sm:shadow-xl">
        <img
          src={heroImage}
          alt="Classroom learning activity"
          className="h-auto w-full object-cover sm:h-40 lg:h-60"
        />

        <div className="absolute inset-0 bg-linear-to-t from-[#17354A]/25 to-transparent" />
      </div>

      {/* Floating card */}

      <div className="relative mx-auto mb-1 sm:mx-0 sm:mb-0 sm:absolute sm:-bottom-2 lg:-bottom-3 flex w-fit max-w-full sm:max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-xl border border-[#E6EFEA] bg-white px-2 py-1 sm:shadow-md sm:-left-2 lg:-left-5">
        <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#E6F4EE] text-[#F2A900]">
          <GraduationCap size={16} />
        </div>

        <div>
          <h3 className="leading-[1.15] text-xs font-extrabold">
            Small steps, big progress
          </h3>
          <p className="text-[11px] leading-3.5 text-[#536977]">
            Learning something new every day.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
      {/* ==================================
          2. INTRODUCTION
      ================================== */}

      <section className="px-5 py-4 sm:px-8 lg:px-10 lg:py-5">
        <div className="curr-reveal mx-auto max-w-3xl text-center">
          <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F2A900]">
            About Learning
          </span>

          <h2 className="leading-[1.08] mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Learning that makes sense
            <span className="text-[#F2A900]"> in everyday life.</span>
          </h2>

          <p className="mt-2.5 text-base leading-[1.35] text-[#687B85]">
            A good lesson is more than something written
            in a notebook. Children learn better when
            they can connect ideas with real life,
            practise what they know and share their thoughts.
          </p>
        </div>
      </section>

      {/* ==================================
          3. SUBJECTS SECTION
      ================================== */}

      <section
        id="subjects"
        className="bg-[#F0F6F3] px-5 py-4 sm:px-8 lg:px-10 lg:py-5"
      >
        <div className="mx-auto max-w-7xl">

          <div className="curr-reveal mb-5 max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F2A900]">
              Areas of Learning
            </span>

            <h2 className="leading-[1.08] mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Every subject opens
              <span className="text-[#F2A900]">
                {" "}a new door.
              </span>
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-[1.35] text-[#687B85] sm:text-base">
              Different subjects help children build
              different skills. Here are some important
              areas of school learning.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject) => {
              const Icon = subject.icon;

              return (
                <article
                  key={subject.title}
                  className="curr-reveal group rounded-2xl border border-[#E1EBE5] bg-white px-7 py-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#B8DFD1] hover:shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#E5F4EE] text-[#F2A900] transition-colors duration-300 group-hover:bg-[#238F85] group-hover:text-white">
                      <Icon size={26} strokeWidth={1.8} />
                    </div>
                    <h3 className="leading-[1.15] text-lg font-extrabold lg:text-xl">
                      {subject.title}
                    </h3>
                  </div>
                

                  <p className="mt-2 text-sm leading-[1.35] text-[#687B85]">
                    {subject.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================
          4. INTERACTIVE LEARNING STAGES
      ================================== */}

      <section
        id="learning-stages"
        className="scroll-mt-24 px-5 py-4 sm:px-8 lg:px-10 lg:py-5"
      >
        <div className="mx-auto max-w-7xl">

          <div className="curr-reveal mx-auto mb-5 max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F2A900]">
              Learning Stages
            </span>

            <h2 className="leading-[1.08] mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Growing one step
              <span className="text-[#F2A900]">
                {" "}at a time.
              </span>
            </h2>

            <p className="mt-2 text-sm leading-[1.35] text-[#687B85] sm:text-base">
              Children learn differently as they grow.
              Explore the four stages described in
              India's National Curriculum Framework.
            </p>
          </div>

          {/* Stage selection buttons */}

          <div className="curr-reveal mb-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            {stages.map((stage, index) => (
              <button
                key={stage.name}
                type="button"
                onClick={() => setActiveStage(index)}
                aria-pressed={activeStage === index}
                className={`rounded-xl border px-3 py-3 text-left transition-all duration-300 ${
                  activeStage === index
                    ? "border-[#F2A900] bg-[#F2A900] text-white shadow-lg"
                    : "border-[#DCE9E2] bg-white text-[#17354A] hover:border-[#F2A900]"
                }`}
              >
                <span className="block text-sm font-extrabold">
                  {stage.name}
                </span>

                <span
                  className={`mt-1 block text-xs ${
                    activeStage === index
                      ? "text-white/80"
                      : "text-[#74858C]"
                  }`}
                >
                  {stage.classes}
                </span>
              </button>
            ))}
          </div>

          {/* Active stage content */}

          <div
            key={selectedStage.name}
            className="grid gap-5 rounded-[26px] border border-[#E1EDE6] bg-[#EDF6F2] px-6 py-4 sm:px-10 sm:py-6 lg:grid-cols-2 lg:items-center lg:px-12 lg:py-7"
          >
            <div>
              <span className="inline-block rounded-full bg-white px-4 py-2 text-xs font-bold text-[#238F85]">
                {selectedStage.classes}
              </span>

              <h3 className="mt-3 text-2xl font-extrabold leading-[1.08] sm:text-3xl">
                {selectedStage.heading}
              </h3>

              <p className="mt-2.5 text-sm leading-[1.35] text-[#627782] sm:text-base">
                {selectedStage.description}
              </p>
            </div>

            <div className="rounded-2xl border border-[#DCECE5] bg-white px-6 py-4 shadow-sm sm:px-8 sm:py-5">
              <h4 className="leading-[1.15] mb-3 text-lg font-extrabold">
                What children explore
              </h4>

              <div className="space-y-2">
                {selectedStage.points.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-[#238F85]"
                    />

                    <span className="text-sm leading-6 text-[#607580]">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        
        </div>
      </section>

      {/* ==================================
          5. HOW CHILDREN LEARN
      ================================== */}

      <section className="bg-[#EDF6F2] px-5 py-4 sm:px-8 lg:px-10 lg:py-5">
        <div className="mx-auto max-w-7xl">

          <div className="curr-reveal mx-auto mb-5 max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F2A900]">
              Our Approach
            </span>

            <h2 className="leading-[1.08] mt-2 text-3xl font-extrabold sm:text-4xl">
              Simple ways to
              <span className="text-[#F2A900]">
                {" "}learn better.
              </span>
            </h2>

            <p className="mt-2 text-sm leading-[1.35] text-[#687B85] sm:text-base">
              Small moments of learning can make
              a big difference over time.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="curr-reveal rounded-2xl border border-[#E2ECE6] bg-white px-6 py-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center gap-2">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#E5F3ED] text-[#F2A900]">
                      <Icon size={23} strokeWidth={1.8} />
                    </div>

                    <h3 className="leading-[1.15] text-base font-extrabold xl:text-lg">
                      {item.title}
                    </h3>
                    <span className="ml-auto text-2xl font-extrabold text-[#D5E8DE]">
                      {item.number}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-[1.35] text-[#687B85]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================
          6. LEARNING MESSAGE
      ================================== */}

      <section className="px-5 py-4 sm:px-8 lg:px-10 lg:py-5">
        <div className="relative isolate mx-auto grid max-w-7xl items-center gap-4 [clip-path:inset(0_round_28px)] rounded-[28px] bg-[#17354A] px-6 pt-[24vw] pb-5 sm:px-10 lg:grid-cols-2 lg:px-14 lg:py-8">
          <div className="pointer-events-none absolute inset-0 -z-10 lg:contents">
            <img
              src="https://res.cloudinary.com/dbmivpy1j/image/upload/a_270/v1797753865/WhatsApp_Image_2026-12-18_at_3.51.41_PM.jpg"
              alt=""
              className="pointer-events-none sticky top-17 w-full opacity-60 max-lg:[mask-image:linear-gradient(black_30%,transparent_98%)] lg:fixed lg:inset-x-0 lg:top-12 lg:-z-10 lg:h-full lg:object-cover lg:object-top lg:opacity-30"
            />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F4BC65]">
              More Than Marks
            </span>

            <h2 className="mt-2.5 text-3xl font-extrabold leading-[1.08] text-white sm:text-4xl">
              Understanding matters
              more than memorising.
            </h2>

            <p className="mt-2.5 max-w-lg text-sm leading-[1.35] text-[#D3E1E6] sm:text-base">
              Good learning takes time. Every question
              asked, every mistake corrected and every
              idea understood is a step forward.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              "Clear concepts",
              "Daily practice",
              "Creative thinking",
              "Growing confidence",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-5 py-3"
              >
                <CheckCircle2
                  size={20}
                  className="shrink-0 text-[#F4BC65]"
                />

                <span className="text-sm font-bold text-white">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================
          7. ADMISSION CALL TO ACTION
      ================================== */}

      <section className="bg-[#E7F3EE] px-5 py-4 text-center sm:px-8 lg:py-5">
        <div className="curr-reveal mx-auto max-w-2xl">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#F2A900]">
            <Heart size={25} />
          </div>

          <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F2A900]">
            Radiance Rahil International School
          </span>

          <h2 className="mt-2.5 text-3xl font-extrabold leading-[1.08] sm:text-4xl">
            A good beginning makes
            a difference.
          </h2>

          <p className="mx-auto mt-2.5 max-w-lg text-sm leading-[1.35] text-[#657985] sm:text-base">
            Have questions about classes, subjects
            or admissions? Get in touch with our
            school team. We are happy to help.
          </p>

          <Link
            to="/admissions"
            className="btn-link mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F2A900] px-5 py-3 text-[13px] font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-[#18796F] hover:shadow-lg"
          >
            Explore Admissions
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
