
import React from "react";
import {
  BookOpen,
  Brain,
  Users,
  Target,
  GraduationCap,
  School,
  Landmark,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

// ==================================
// 1. ACADEMIC PATHWAY DATA
// ==================================

const pathways = [
  {
    id: " ",
    icon: BookOpen,
    title: "Foundational Learning",
    description:
      "Developing strong reading, writing, numeracy and basic communication skills through joyful learning.",
  },
  {
    id: " ",
    icon: Brain,
    title: "Concept-Based Learning",
    description:
      "Building clear concepts in Mathematics, Science and Languages through interactive classroom activities.",
  },
  {
    id: " ",
    icon: Users,
    title: "Skills & Confidence",
    description:
      "Encouraging public speaking, creativity, teamwork and personality development for every child.",
  },
  {
    id: " ",
    icon: Target,
    title: "Future Readiness",
    description:
      "Strengthening academic knowledge, problem-solving skills and readiness for future entrance examinations.",
  },
];

// ==================================
// 2. SPECIAL GUIDANCE DATA
// ==================================

const entranceGuidance = [
  {
    id: 1,
    title: "JNV",
    fullName: "Jawahar Navodaya Vidyalaya",
    icon: School,
    description:
      "Focused preparation for entrance examinations covering mental ability, arithmetic and language skills.",
  },
  {
    id: 2,
    title: "BHU",
    fullName: "Banaras Hindu University",
    icon: Landmark,
    description:
      "Academic support and entrance guidance for relevant BHU school admission opportunities.",
  },
  {
    id: 3,
    title: "JAMIA",
    fullName: "Jamia Millia Islamia",
    icon: GraduationCap,
    description:
      "Preparation guidance for applicable school entrance tests with emphasis on concepts and practice.",
  },
  {
    id: 4,
    title: "AMU",
    fullName: "Aligarh Muslim University",
    icon: Landmark,
    description:
      "Special guidance for relevant AMU school entrance examinations, reasoning and subject knowledge.",
  },
];

const AcademicPathway = () => {
  return (
    <section
      id="academic-pathway"
      className="bg-[#FBF9FC] px-5 py-5 sm:px-8 lg:px-12 lg:py-7"
    >
      <div className="mx-auto max-w-7xl">

        {/* ================================
            SECTION HEADING
        ================================= */}

        <div className="mb-12 text-center">
          <span className="inline-block rounded-full bg-[#FFF2E1]  px-5 py-2 text-xs font-bold  tracking-[2px] text-[#F2A900] sm:text-sm">
            OUR ACADEMIC PATHWAY
          </span>

          <h2 className="mx-auto mt-6 max-w-4xl font-serif text-3xl font-bold leading-[1.08] text-[#211D24] sm:text-4xl lg:text-5xl">
            Building Strong Foundations
            <br className="hidden sm:block" />
            for a{" "}
            <span className="text-[#F2A900]">
              Brighter Future
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-[1.35] text-[#777280] sm:text-lg">
            From everyday classroom learning to competitive
            entrance preparation, we nurture confidence,
            curiosity and academic excellence.
          </p>
        </div>

        {/* ================================
            ACADEMIC PATHWAY CARDS
        ================================= */}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {pathways.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="group rounded-2xl border border-[#ECE5EE] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#C8B2CD] hover:shadow-lg hover:shadow-purple-950/5 sm:p-5"
              >
                <div className="mb-3 flex items-center gap-2">
                  <div className="flex size-13 shrink-0 items-center justify-center rounded-xl bg-[#FFF2E1] text-[#F2A900] lg:max-xl:size-10">
                    <Icon size={25} strokeWidth={1.8} />
                  </div>

                  <h3 className="leading-[1.15] min-w-0 text-base font-bold text-[#29212E] xl:text-lg">
                    {item.title}
                  </h3>
                  <span className="ml-auto shrink-0 text-sm font-semibold text-[#B7A6BA]">
                    {item.id}
                  </span>
                </div>

                <p className="text-sm leading-[1.35] text-[#777280]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* ================================
            SPECIAL GUIDANCE SECTION
        ================================= */}

        <div className="mt-20">

          <div className="mb-10 text-center">
            <span className="inline-block rounded-full bg-[#FFF2E1] px-5 py-2 text-xs font-bold tracking-[2px] text-[#AD6819] sm:text-sm">
              SPECIAL ENTRANCE GUIDANCE
            </span>

            <h2 className="leading-[1.08] lg:leading-none mt-5 font-serif text-3xl font-bold text-[#211D24] sm:text-4xl lg:text-5xl">
              Preparing Students for
              <br className="hidden sm:block" />
              <span className="text-[#F2A900]">
                {" "}Bigger Opportunities
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-base leading-[1.35] text-[#777280]">
              Along with regular academics, we provide special
              guidance for competitive school entrance
              examinations, helping students prepare with
              knowledge and confidence.
            </p>
          </div>

          {/* 4 ENTRANCE GUIDANCE CARDS */}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {entranceGuidance.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.id}
                  className="group flex h-full flex-col rounded-2xl border border-[#EAE4ED] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#D6B5DC] hover:shadow-lg hover:shadow-purple-950/5"
                >
                  <div className="flex items-center gap-2">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF2E1]">
                      <Icon
                        size={25}
                        strokeWidth={1.8}
                        className="text-[#C5822B]"
                      />
                    </div>

                    <h3 className="leading-[1.08] font-serif text-3xl font-bold text-[#402344] lg:max-xl:text-xl">
                      {item.title}
                    </h3>
                    <CheckCircle2
                      size={19}
                      className="ml-auto shrink-0 text-[#A18BA7]"
                    />
                  </div>

                  <h4 className="leading-[1.15] mt-2 min-h-12 text-sm font-semibold text-[#29212E]">
                    {item.fullName}
                  </h4>

                  <p className="mt-3 flex-1 text-sm leading-[1.35] text-[#777280]">
                    {item.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 border-t border-[#F0EBF2] pt-5 text-xs font-semibold text-[#704579]">
                    <GraduationCap size={17} />
                    Entrance Exam Guidance
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================================
            BOTTOM HIGHLIGHT
        ================================= */}

        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#102C50] p-7 text-white sm:p-9 lg:flex-row lg:items-center">

          <div>
            <div className="mb-3 flex items-center gap-2 text-[#F2BC73]">
              <GraduationCap size={20} />
              <span className="text-xs font-semibold uppercase tracking-widest">
                Learn • Grow • Achieve
              </span>
            </div>

            <h3 className="leading-[1.08] font-serif text-2xl font-bold sm:text-3xl">
              Every Child Deserves a Bright Future
            </h3>

            <p className="mt-3 max-w-2xl text-sm leading-[1.35] text-white/75">
              Strong academics, personal development and
              focused entrance guidance — all aimed at helping
              every student reach their full potential.
            </p>
          </div>

          <a
            href="/admissions"
            className="btn-link inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#E9AA53] px-4 py-2 text-[13px] font-bold text-[#302038] transition-colors duration-300 hover:bg-white"
          >
            Explore Admissions
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
};

export default AcademicPathway;

