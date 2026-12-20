
import React from "react";
import {
  Mic,
  MessageCircle,
  Presentation,
  MessagesSquare,
  Trophy,
  Palette,
  FlaskConical,
  Music2,
  Users,
  BrainCircuit,
} from "lucide-react";

import "./StudentShine.css";

// =======================================
// STUDENT ACTIVITIES DATA
// =======================================

const activities = [
  {
    id: 1,
    title: "Daily Assembly Presentations",
    icon: Mic,
    color: "#402344",
  },
  {
    id: 2,
    title: "Classroom Speaking Activities",
    icon: MessageCircle,
    color: "#DB972D",
  },
  {
    id: 3,
    title: "Stage Exposure for Every Child",
    icon: Presentation,
    color: "#348DD2",
  },
  {
    id: 4,
    title: "Debates & Group Discussions",
    icon: MessagesSquare,
    color: "#402344",
  },
  {
    id: 5,
    title: "Sports & Physical Development",
    icon: Trophy,
    color: "#DB972D",
  },
  {
    id: 6,
    title: "Art, Craft & Creativity",
    icon: Palette,
    color: "#348DD2",
  },
  {
    id: 7,
    title: "Science Exhibitions & Innovation",
    icon: FlaskConical,
    color: "#402344",
  },
  {
    id: 8,
    title: "Cultural Events & Celebrations",
    icon: Music2,
    color: "#DB972D",
  },
  {
    id: 9,
    title: "Leadership & Personality Development",
    icon: Users,
    color: "#348DD2",
  },
  {
    id: 10,
    title: "Quiz Competitions & Olympiad Preparation",
    icon: BrainCircuit,
    color: "#402344",
  },
];

// =======================================
// SINGLE ACTIVITY CARD
// =======================================

const ActivityCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <div
      className="student-shine-card group flex w-72.5 shrink-0 items-center gap-5 rounded-2xl border border-gray-100 border-l-4 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:w-90"
      style={{ borderLeftColor: item.color }}
    >
      {/* Icon */}
      <div
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
        style={{
          backgroundColor: `${item.color}12`,
          color: item.color,
        }}
      >
        <Icon size={27} strokeWidth={1.8} />
      </div>

      {/* Title */}
      <h3 className="text-base font-semibold leading-[1.15] text-[#27222A] sm:text-lg">
        {item.title}
      </h3>
    </div>
  );
};

// =======================================
// MAIN COMPONENT
// =======================================

const StudentShine = () => {
  return (
    <section className="overflow-hidden bg-white py-5 sm:py-7">

      {/* Section Heading */}
      <div className="mx-auto mb-14 max-w-5xl px-5 text-center">

        {/* Upper Pill */}
        <span className="inline-block rounded-full bg-[#FFF2E1] px-7 py-3 text-xs font-bold tracking-[3px] text-[#402344] sm:text-sm">
          BEYOND THE CLASSROOM
        </span>

        {/* Main Heading */}
        <h2 className="mt-7 font-serif text-4xl font-bold leading-[1.08] text-[#211D24] sm:text-5xl lg:text-6xl">
          Our Students Shine
          <br />
          <span className="text-[#F2A900]">
            Beyond Classrooms
          </span>
        </h2>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-3xl text-base leading-[1.35] text-[#777280] sm:text-lg">
          We believe learning goes beyond textbooks.
          Our students grow through creativity,
          communication, leadership, sports and
          meaningful real-world experiences.
        </p>

      </div>

      {/* ===================================
          INFINITE MOVING CARDS
      =================================== */}

      <div
        className="student-shine-slider"
        aria-label="Student development activities"
      >
        <div className="student-shine-track">

          {/* First Set */}
          <div className="student-shine-group">
            {activities.map((item) => (
              <ActivityCard key={item.id} item={item} />
            ))}
          </div>

          {/* Duplicate Set For Seamless Loop */}
          <div
            className="student-shine-group"
            aria-hidden="true"
          >
            {activities.map((item) => (
              <ActivityCard
                key={`duplicate-${item.id}`}
                item={item}
              />
            ))}
          </div>

        </div>
      </div>

    </section>
  );
};

export default StudentShine;
