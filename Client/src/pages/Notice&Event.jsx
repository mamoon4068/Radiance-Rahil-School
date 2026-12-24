
// import React, { useEffect, useRef, useState } from "react";

// import {
//   CalendarDays,
//   BellRing,
//   MapPin,
//   Download,
//   Utensils,
//   ClipboardList,
//   BookOpen,
//   ShieldCheck,
//   ChevronRight,
//   FileText,
//   CalendarRange,
//   Megaphone,
//   ArrowRight,
// } from "lucide-react";

// import { Link } from "react-router-dom";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import schoolApi from "../services/schoolApi";

// gsap.registerPlugin(ScrollTrigger);

// const heroImage =
//   import.meta.env.VITE_NOTICES_HERO_IMAGE;

// // ========================================
// // DOWNLOAD DOCUMENTS
// // ========================================

// const documents = [
//   {
//     title: "Hostel Food Menu",
//     description: "Weekly meal plans for hostel students.",
//     icon: Utensils,
//     file: "hostel-food-menu.pdf",
//   },
//   {
//     title: "Admission Form",
//     description: "Download the school admission application.",
//     icon: ClipboardList,
//     file: "admission-form.pdf",
//   },
//   {
//     title: "School Prospectus",
//     description: "Explore our school, facilities and academics.",
//     icon: BookOpen,
//     file: "school-prospectus.pdf",
//   },
//   {
//     title: "Rules & Regulations",
//     description: "Important school policies and guidelines.",
//     icon: ShieldCheck,
//     file: "rules-regulations.pdf",
//   },
// ];

// // Format date
// const formatDate = (date, options) =>
//   new Date(`${date}T00:00:00Z`).toLocaleDateString(
//     "en-IN",
//     {
//       timeZone: "UTC",
//       ...options,
//     }
//   );

// // ========================================
// // MAIN COMPONENT
// // ========================================

// const NoticesEvents = () => {
//   const pageRef = useRef(null);

//   const [events, setEvents] = useState([]);
//   const [notices, setNotices] = useState([]);
//   const [biharEvents, setBiharEvents] = useState([]);

//   const [loading, setLoading] = useState(true);
//   const [biharLoading, setBiharLoading] = useState(true);

//   const [error, setError] = useState("");
//   const [biharError, setBiharError] = useState("");

//   // Fetch school events and notices
//   useEffect(() => {
//     const controller = new AbortController();

//     const fetchAnnouncements = async () => {
//       try {
//         const { data } = await schoolApi.get(
//           "/announcements",
//           { signal: controller.signal }
//         );

//         setEvents(data.events || []);
//         setNotices(data.notices || []);
//       } catch (error) {
//         if (!controller.signal.aborted) {
//           setError("Unable to load school updates.");
//         }
//       } finally {
//         if (!controller.signal.aborted) {
//           setLoading(false);
//         }
//       }
//     };

//     const fetchBiharEvents = async () => {
//       try {
//         const { data } = await schoolApi.get(
//           "/announcements/bihar-events",
//           { signal: controller.signal }
//         );

//         setBiharEvents(data.events || []);
//       } catch (error) {
//         if (!controller.signal.aborted) {
//           setBiharError(
//             "Bihar calendar is temporarily unavailable."
//           );
//         }
//       } finally {
//         if (!controller.signal.aborted) {
//           setBiharLoading(false);
//         }
//       }
//     };

//     fetchAnnouncements();
//     fetchBiharEvents();

//     return () => controller.abort();
//   }, []);

//   // GSAP animation
//   useEffect(() => {
//     if (
//       window.matchMedia(
//         "(prefers-reduced-motion: reduce)"
//       ).matches
//     ) {
//       return;
//     }

//     const ctx = gsap.context(() => {
//       gsap.from(".hero-content", {
//         y: 30,
//         opacity: 0,
//         duration: 0.8,
//         ease: "power2.out",
//       });

//       gsap.utils.toArray(".reveal-section").forEach(
//         (section) => {
//           gsap.from(section, {
//             y: 25,
//             opacity: 0,
//             duration: 0.7,
//             scrollTrigger: {
//               trigger: section,
//               start: "top 92%",
//               once: true,
//             },
//           });
//         }
//       );
//     }, pageRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <main
//       ref={pageRef}
//       className="min-h-screen bg-[#F8FAFC] text-[#102C50]"
//     >
//       {/* ========================================
//           SECTION 1 - HERO
//       ======================================== */}

//       <section
//         className="relative flex min-h-105 items-center
//         overflow-hidden bg-[#102C50] bg-cover bg-center
//         md:min-h-120"
//         style={{
//           backgroundImage: heroImage
//             ? `url("${heroImage}")`
//             : undefined,
//         }}
//       >
//         {/* Background overlay */}
//         <div
//           className="absolute inset-0 bg-linear-to-r
//           from-[#102C50]/95 via-[#102C50]/80
//           to-[#102C50]/40"
//         />

//         <div
//           className="hero-content relative z-10 mx-auto
//           w-full max-w-7xl px-6 py-20 lg:px-10"
//         >
//           <span
//             className="inline-flex items-center gap-2
//             rounded-full bg-[#F2A900] px-4 py-2
//             text-xs font-semibold uppercase tracking-wider"
//           >
//             <Megaphone size={16} />
//             Stay Connected
//           </span>

//           <h1
//             className="mt-6 text-4xl font-bold text-white
//             sm:text-5xl lg:text-6xl"
//           >
//             Notices &{" "}
//             <span className="text-[#F2A900]">
//               Events
//             </span>
//           </h1>

//           <p
//             className="mt-5 max-w-xl text-sm leading-7
//             text-white/85 md:text-base"
//           >
//             Stay informed about upcoming school activities,
//             important announcements, academic updates and
//             memorable moments at Radiance Rahil
//             International School.
//           </p>

//           <div
//             className="mt-7 flex items-center gap-2
//             text-sm text-white"
//           >
//             <Link
//               to="/"
//               className="hover:text-[#F2A900]"
//             >
//               Home
//             </Link>

//             <ChevronRight size={15} />

//             <span className="text-[#F2A900]">
//               Notices & Events
//             </span>
//           </div>
//         </div>
//       </section>

//       {/* ========================================
//           SECTION 2 - EVENTS & NOTICES
//       ======================================== */}

//       <section
//         className="mx-auto max-w-7xl px-5 py-16
//         lg:px-10 lg:py-20"
//       >
//         <div className="mb-10 text-center">
//           <span
//             className="text-xs font-semibold uppercase
//             tracking-widest text-[#A97500]"
//           >
//             School Updates
//           </span>

//           <h2 className="mt-3 text-3xl font-bold md:text-4xl">
//             What's Happening at Our School
//           </h2>

//           <p className="mt-3 text-sm text-slate-500">
//             Important information for students and parents.
//           </p>
//         </div>

//         {error && (
//           <p
//             role="alert"
//             className="mb-6 rounded-lg bg-red-50 p-4
//             text-sm text-red-700"
//           >
//             {error}
//           </p>
//         )}

//         <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">

//           {/* LEFT SIDE - EVENTS */}

//           <div
//             className="reveal-section rounded-xl
//             border border-slate-200 bg-white p-5
//             shadow-sm md:p-7"
//           >
//             <div
//               className="mb-6 flex items-center gap-3
//               border-b border-slate-100 pb-5"
//             >
//               <div
//                 className="rounded-lg bg-[#102C50]
//                 p-3 text-[#F2A900]"
//               >
//                 <CalendarDays size={24} />
//               </div>

//               <div>
//                 <h3 className="text-xl font-bold">
//                   Upcoming Events
//                 </h3>

//                 <p className="text-xs text-slate-500">
//                   Learn, participate and celebrate
//                 </p>
//               </div>
//             </div>

//             {loading && (
//               <p role="status" className="text-sm text-slate-500">
//                 Loading upcoming events...
//               </p>
//             )}

//             {!loading && !error && events.length === 0 && (
//               <p className="text-sm text-slate-500">
//                 No upcoming events at the moment.
//               </p>
//             )}

//             <div className="space-y-4">
//               {events.map((event) => (
//                 <article
//                   key={event._id}
//                   className="flex items-start gap-4
//                   rounded-xl border border-slate-200
//                   p-4 transition hover:border-[#F2A900]
//                   hover:shadow-sm"
//                 >
//                   <div
//                     className="flex min-w-16.25 flex-col
//                     items-center rounded-lg bg-[#102C50]
//                     px-3 py-4 text-white"
//                   >
//                     <span className="text-2xl font-bold">
//                       {formatDate(event.date, {
//                         day: "2-digit",
//                       })}
//                     </span>

//                     <span
//                       className="text-xs font-semibold
//                       uppercase text-[#F2A900]"
//                     >
//                       {formatDate(event.date, {
//                         month: "short",
//                         year: "numeric",
//                       })}
//                     </span>
//                   </div>

//                   <div className="min-w-0 flex-1">
//                     <span
//                       className="rounded-full bg-amber-50
//                       px-2.5 py-1 text-xs text-amber-800"
//                     >
//                       {event.category}
//                     </span>

//                     <h4 className="mt-2 wrap-break-word font-semibold">
//                       {event.title}
//                     </h4>

//                     <p
//                       className="mt-2 whitespace-pre-wrap
//                       wrap-break-word text-sm leading-6
//                       text-slate-500"
//                     >
//                       {event.description}
//                     </p>

//                     <div
//                       className="mt-3 flex items-center
//                       gap-1.5 text-xs text-slate-500"
//                     >
//                       <MapPin size={14} />
//                       {event.location}
//                     </div>
//                   </div>
//                 </article>
//               ))}
//             </div>
//           </div>

//           {/* RIGHT SIDE - NOTICES */}

//           <div
//             className="reveal-section rounded-xl
//             border border-slate-200 bg-white p-5
//             shadow-sm md:p-7"
//           >
//             <div
//               className="mb-6 flex items-center gap-3
//               border-b border-slate-100 pb-5"
//             >
//               <div
//                 className="rounded-lg bg-[#F2A900]
//                 p-3 text-[#102C50]"
//               >
//                 <BellRing size={24} />
//               </div>

//               <div>
//                 <h3 className="text-xl font-bold">
//                   Latest Notices
//                 </h3>

//                 <p className="text-xs text-slate-500">
//                   Stay updated with announcements
//                 </p>
//               </div>
//             </div>

//             {loading && (
//               <p role="status" className="text-sm text-slate-500">
//                 Loading latest notices...
//               </p>
//             )}

//             {!loading && !error && notices.length === 0 && (
//               <p className="text-sm text-slate-500">
//                 No new notices at the moment.
//               </p>
//             )}

//             <div className="space-y-4">
//               {notices.map((notice) => (
//                 <article
//                   key={notice._id}
//                   className="flex items-start gap-4
//                   rounded-xl border border-slate-200
//                   p-4 transition hover:border-[#F2A900]
//                   hover:shadow-sm"
//                 >
//                   <div
//                     className="rounded-lg bg-amber-50
//                     p-3 text-[#A97500]"
//                   >
//                     <FileText size={22} />
//                   </div>

//                   <div className="min-w-0 flex-1">
//                     <div className="flex flex-wrap items-center gap-2">
//                       <span
//                         className="text-xs font-medium
//                         text-[#A97500]"
//                       >
//                         {notice.category}
//                       </span>

//                       <span className="text-xs text-slate-400">
//                         {formatDate(notice.date, {
//                           day: "numeric",
//                           month: "short",
//                           year: "numeric",
//                         })}
//                       </span>
//                     </div>

//                     <h4 className="mt-2 wrap-break-word font-semibold">
//                       {notice.title}
//                     </h4>

//                     <p
//                       className="mt-2 whitespace-pre-wrap
//                       wrap-break-word text-sm leading-6
//                       text-slate-500"
//                     >
//                       {notice.description}
//                     </p>
//                   </div>
//                 </article>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ========================================
//           SECTION 3 - IMPORTANT DOWNLOADS
//       ======================================== */}

//       <section className="border-y border-slate-100 bg-white">
//         <div
//           className="reveal-section mx-auto max-w-7xl
//           px-5 py-16 lg:px-10"
//         >
//           <div className="mb-10 text-center">
//             <span
//               className="text-xs font-semibold uppercase
//               tracking-widest text-[#A97500]"
//             >
//               Student & Parent Resources
//             </span>

//             <h2 className="mt-3 text-3xl font-bold md:text-4xl">
//               Important Downloads
//             </h2>

//             <p className="mt-3 text-sm text-slate-500">
//               Access important school documents in one place.
//             </p>
//           </div>

//           <div
//             className="grid grid-cols-1 gap-5 sm:grid-cols-2
//             xl:grid-cols-4"
//           >
//             {documents.map((document) => {
//               const Icon = document.icon;

//               return (
//                 <article
//                   key={document.title}
//                   className="flex flex-col rounded-xl
//                   border border-slate-200 bg-[#F8FAFC]
//                   p-6 transition duration-300
//                   hover:-translate-y-1 hover:shadow-md"
//                 >
//                   <div
//                     className="w-fit rounded-lg bg-[#102C50]
//                     p-3 text-[#F2A900]"
//                   >
//                     <Icon size={26} />
//                   </div>

//                   <h3 className="mt-5 font-semibold">
//                     {document.title}
//                   </h3>

//                   <p
//                     className="mb-6 mt-2 flex-1 text-sm
//                     leading-6 text-slate-500"
//                   >
//                     {document.description}
//                   </p>

//                   <a
//                     href={`${import.meta.env.BASE_URL}documents/${document.file}`}
//                     download
//                     className="inline-flex items-center
//                     justify-center gap-2 rounded-lg
//                     border border-[#102C50] px-4 py-3
//                     text-sm font-medium transition
//                     hover:bg-[#102C50] hover:text-white"
//                   >
//                     <Download size={17} />
//                     Download PDF
//                   </a>
//                 </article>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* ========================================
//           SECTION 4 - BIHAR EVENTS
//       ======================================== */}

//       {/* <section className="bg-[#102C50]">
//         <div
//           className="reveal-section mx-auto max-w-7xl
//           px-5 py-16 lg:px-10"
//         >
//           <div className="mb-9 text-center">
//             <CalendarRange
//               size={35}
//               className="mx-auto text-[#F2A900]"
//             />

//             <h2
//               className="mt-4 text-3xl font-bold
//               text-white md:text-4xl"
//             >
//               Bihar Holidays & Festivals
//             </h2>

//             <p className="mt-3 text-sm text-white/70">
//               Explore upcoming regional festivals and holidays.
//             </p>
//           </div>

//           {biharLoading && (
//             <p
//               role="status"
//               className="text-center text-sm text-white"
//             >
//               Loading Bihar calendar...
//             </p>
//           )}

//           {biharError && (
//             <p
//               role="status"
//               className="text-center text-sm text-white"
//             >
//               {biharError}
//             </p>
//           )}

//           {!biharLoading &&
//             !biharError &&
//             biharEvents.length === 0 && (
//               <p className="text-center text-white/80">
//                 No upcoming holidays available.
//               </p>
//             )}

//           <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
//             {biharEvents.map((event, index) => (
//               <article
//                 key={`${event.title}-${event.date}-${index}`}
//                 className="rounded-xl border border-white/15
//                 bg-white/5 p-6 transition hover:bg-white/10"
//               >
//                 <span className="text-sm font-semibold text-[#F2A900]">
//                   {formatDate(event.date, {
//                     day: "numeric",
//                     month: "long",
//                     year: "numeric",
//                   })}
//                 </span>

//                 <h3 className="mt-3 text-lg font-semibold text-white">
//                   {event.title}
//                 </h3>

//                 <p className="mt-3 text-sm leading-6 text-white/70">
//                   {event.description}
//                 </p>

//                 <span className="mt-4 flex items-center gap-2 text-xs text-white/70">
//                   <MapPin size={15} />
//                   Bihar, India
//                 </span>
//               </article>
//             ))}
//           </div>

//           <div className="mt-8 text-center">
//             <p className="text-xs text-white/60">
//               Calendar data powered by{" "}
//               <a
//                 href="https://calendarific.com/"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="underline"
//               >
//                 Calendarific
//               </a>
//               . School holidays are subject to school approval.
//             </p>

//             <a
//               href="https://tourism.bihar.gov.in/en/events"
//               target="_blank"
//               rel="noreferrer"
//               className="mt-5 inline-flex items-center gap-2
//               text-sm font-medium text-[#F2A900]"
//             >
//               Explore Bihar Events
//               <ArrowRight size={16} />
//             </a>
//           </div>
//         </div>
//       </section> */}
//     </main>
//   );
// };

// export default NoticesEvents;


import React, { useEffect, useRef, useState } from "react";

import {
  CalendarDays,
  BellRing,
  MapPin,
  Download,
  ChevronRight,
  FileText,
  Megaphone,
} from "lucide-react";

import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import schoolApi from "../services/schoolApi";

gsap.registerPlugin(ScrollTrigger);

const heroImage = import.meta.env.VITE_NOTICES_HERO_IMAGE;

// ========================================
// DOWNLOAD DOCUMENTS
// ========================================

const documents = [
  {
    title: "Hostel Food Menu",
    file: "Radiance_Rahil_Hostel_Food_Menu.pdf",
    color: "#F00046",
  },
  {
    title: "School Profile",
    file: "Radiance_Rahil_International_School_Profile.pdf",
    color: "#008ACA",
  },
  {
    title: "Admission Form",
    file: "Radiance_Rahil_Admission_Form_Revised.pdf",
    color: "#00AD46",
  },
  {
    title: "School Prospectus",
    file: "school-prospectus.pdf",
    color: "#9200FF",
  },
];

// ========================================
// PDF ICON
// ========================================

const PdfIcon = ({ color }) => (
  <svg
    width="28"
    height="32"
    viewBox="0 0 28 32"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <path
      d="M5 2H17L24 9V29H5V2Z"
      fill={color}
    />

    <path
      d="M17 2V9H24"
      fill="white"
      fillOpacity="0.65"
    />

    <path
      d="M9 23C12 19 15 12 13 12C11 12 12 19 19 21C22 22 18 24 15 21C12 19 7 22 9 23Z"
      stroke="white"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <text
      x="14.5"
      y="28"
      textAnchor="middle"
      fontSize="4.5"
      fontWeight="bold"
      fill="white"
    >
      PDF
    </text>
  </svg>
);

// ========================================
// FORMAT DATE
// ========================================

const formatDate = (date, options) => {
  if (!date) return "";

  const value = new Date(date);

  if (Number.isNaN(value.getTime())) return "";

  return value.toLocaleDateString("en-IN", {
    timeZone: "UTC",
    ...options,
  });
};

const getShortDescription = (description) => {
  const cleaned = String(description || "")
    .replace(/\s*Information provided by\s+www\.officeholidays\.com\.?/gi, "")
    .replace(/\s+/g, " ")
    .trim();

  if (cleaned.length <= 100) return cleaned;

  const cutoff = cleaned.lastIndexOf(" ", 97);
  return `${cleaned.slice(0, cutoff > 70 ? cutoff : 97).trimEnd()}…`;
};

// ========================================
// MAIN COMPONENT
// ========================================

const NoticesEvents = () => {
  const pageRef = useRef(null);

  const [events, setEvents] = useState([]);
  const [notices, setNotices] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ========================================
  // FETCH EVENTS AND NOTICES
  // ========================================

  useEffect(() => {
    const controller = new AbortController();

    const fetchAnnouncements = async () => {
      try {
        setLoading(true);
        setError("");

        const { data } = await schoolApi.get(
          "/announcements",
          {
            signal: controller.signal,
          }
        );

        if (controller.signal.aborted) return;

        setEvents(
          Array.isArray(data.events) ? data.events : []
        );

        setNotices(
          Array.isArray(data.notices) ? data.notices : []
        );
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            "Unable to load school updates. Please try again later."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchAnnouncements();

    return () => controller.abort();
  }, []);

  // Show the three upcoming events and latest notices

  const upcomingEvents = events.slice(0, 3);
  const latestNotices = notices.slice(0, 3);

  // ========================================
  // GSAP ANIMATION
  // ========================================

  useEffect(() => {
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(".hero-content", {
        y: 22,
        opacity: 0,
        duration: 0.64,
        ease: "power2.out",
      });

      gsap.utils
        .toArray(".reveal-section")
        .forEach((section) => {
          gsap.from(section, {
            y: 19,
            opacity: 0.85,
            duration: 0.56,
            ease: "power2.out",

            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              once: true,
            },
          });
        });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!loading) {
      ScrollTrigger.refresh();
    }
  }, [loading]);

  return (
    <main
      ref={pageRef}
      className="min-h-screen bg-[#F8FAFC] text-[#102C50]"
    >
      {/* ========================================
          SECTION 1 - HERO
      ======================================== */}

      <section
        className="relative flex min-h-64 sm:min-h-68 lg:min-h-86
        items-center overflow-hidden bg-[#102C50]
        bg-cover bg-right md:bg-center"
        style={{
          backgroundImage: heroImage
            ? `url("${heroImage}")`
            : undefined,
        }}
      >
        {/* Background Overlay */}

        <div
          className="absolute inset-0 bg-linear-to-r
          from-[#102C50]/95 via-[#102C50]/80
          to-[#102C50]/40"
        />

        <div
          className="hero-content relative z-10
          mx-auto w-full max-w-7xl px-6 py-3 md:py-5 lg:py-7
          lg:px-10"
        >
          <span
            className="inline-flex items-center gap-2
            rounded-full bg-[#F2A900] px-4 py-2
            text-xs font-semibold uppercase tracking-wider"
          >
            <Megaphone size={16} />
            School updates
          </span>

          <h1
            className="leading-[1.08] sm:leading-none mt-2 text-4xl font-bold lg:mt-3
            text-white sm:text-5xl lg:text-6xl"
          >
            Notices &{" "}
            <span className="text-[#F2A900]">
              Events
            </span>
          </h1>

          <p
            className="mt-2 max-w-xl text-sm lg:mt-3
            leading-relaxed text-white/85 md:text-base"
          >
            Find upcoming events, school announcements and useful documents here.
          </p>

          {/* Breadcrumb */}

          {/* <div
            className="mt-7 flex items-center
            gap-2 text-sm text-white"
          >
            <Link
              to="/"
              className="transition hover:text-[#F2A900]"
            >
              Home
            </Link>

            <ChevronRight size={15} />

            <span className="text-[#F2A900]">
              Notices & Events
            </span>
          </div> */}
        </div>
      </section>

      {/* ========================================
          SECTION 2 - EVENTS & NOTICES
      ======================================== */}

      <section
        className="mx-auto max-w-7xl
        px-5 py-4 lg:px-10 lg:py-6"
      >
        {/* Section Heading */}

        <div className="mb-5 text-center lg:mb-6">
          <span
            className="text-xs font-semibold uppercase
            tracking-widest text-[#A97500]"
          >
            School Updates
          </span>

          <h2
            className="leading-[1.08] mt-3 text-3xl
            font-bold md:text-4xl"
          >
            What's happening at school?
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            Events and notices for students and families.
          </p>
        </div>

        {/* Error Message */}

        {error && (
          <p
            role="alert"
            className="leading-[1.35] mb-6 rounded-lg bg-red-50
            p-4 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <div
          className="grid grid-cols-1
          items-start gap-x-6 gap-y-4 lg:grid-cols-2 lg:items-stretch"
        >
          {/* ========================================
              LEFT SIDE - UPCOMING EVENTS
          ======================================== */}

          <div
            className="reveal-section overflow-hidden lg:flex lg:flex-col
            rounded-2xl border border-[#D5DFEC]
            bg-white"
          >
            {/* Events Header */}

            <div
              className="flex items-center gap-4
              bg-[#193F73] px-5 py-5 md:px-6"
            >
              <div
                className="flex h-13 w-13 shrink-0
                items-center justify-center
                rounded-xl bg-white text-[#193F73]"
              >
                <CalendarDays size={28} />
              </div>

              <div>
                <h3
                  className="leading-[1.15] font-serif text-2xl
                  font-bold text-[#FFCA18]"
                >
                  Upcoming Events
                </h3>

                <p className="mt-1 text-xs leading-relaxed text-white/80">
                  Dates and details for school events
                </p>
              </div>
            </div>

            {/* Events Body */}

            <div className={`grid gap-3 p-4 md:p-5 ${
                upcomingEvents.length === latestNotices.length ? "lg:flex-1 lg:auto-rows-fr" : ""
              }`}>
              {loading && (
                <p
                  role="status"
                  className="leading-[1.35] py-5 text-center
                  text-sm text-slate-500"
                >
                  Loading upcoming events...
                </p>
              )}

              {!loading &&
                !error &&
                upcomingEvents.length === 0 && (
                  <p
                    className="leading-[1.35] py-5 text-center
                    text-sm text-slate-500"
                  >
                    There are no upcoming events right now.
                  </p>
                )}

              {/* Upcoming Events */}

              {upcomingEvents.map((event) => (
                <article
                  key={event._id || event.sourceId || `${event.date}-${event.title}`}
                  className="flex items-start gap-4
                  rounded-xl border border-[#D5DFEC]
                  p-4 transition-all duration-300
                  hover:border-[#F2A900]
                  hover:bg-amber-50/20"
                >
                  {/* Date Box */}

                  <div
                    className="flex min-w-13
                    shrink-0 flex-col items-center
                    justify-center rounded-lg
                    bg-[#193F73] px-2 py-2 text-white"
                  >
                    <span className="text-lg font-bold leading-tight">
                      {formatDate(event.date, {
                        day: "2-digit",
                      })}
                    </span>

                    <span
                      className="text-[10px] font-semibold
                      uppercase text-[#FFCA18]"
                    >
                      {formatDate(event.date, {
                        month: "short",
                      })}
                    </span>

                    <span className="text-[10px] text-white/80">
                      {formatDate(event.date, {
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  {/* Event Information */}

                  <div className="min-w-0 flex-1">
                    <span
                      className="rounded-full bg-amber-50
                      px-2.5 py-1 text-[11px]
                      font-medium text-amber-800"
                    >
                      {event.source === "bihar-calendar"
                        ? "Bihar Calendar"
                        : event.category}
                    </span>

                    <h4
                      className="leading-[1.15] mt-2 wrap-break-word
                      text-base font-semibold"
                    >
                      {event.title}
                    </h4>

                    <div className="mt-2 w-full min-w-0 max-w-full rounded-lg bg-slate-50 px-3 py-2">
                      <p className="whitespace-normal break-words text-sm leading-relaxed text-slate-500">
                        {getShortDescription(event.description)}
                      </p>
                    </div>

                    {event.location && (
                      <div
                        className="mt-3 flex items-center
                        gap-1.5 text-xs text-slate-500"
                      >
                        <MapPin
                          size={15}
                          className="shrink-0 text-[#A97500]"
                        />

                        {event.location}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* ========================================
              RIGHT SIDE - LATEST NOTICES
          ======================================== */}

          <div
            className="reveal-section overflow-hidden lg:flex lg:flex-col
            rounded-2xl border border-[#D5DFEC]
            bg-white"
          >
            {/* Notices Header */}

            <div
              className="flex items-center gap-4
              bg-[#193F73] px-5 py-5 md:px-6"
            >
              <div
                className="flex h-13 w-13 shrink-0
                items-center justify-center
                rounded-xl bg-white text-[#193F73]"
              >
                <BellRing size={27} />
              </div>

              <div>
                <h3
                  className="leading-[1.15] font-serif text-2xl
                  font-bold text-[#FFCA18]"
                >
                  Latest Notices
                </h3>

                <p className="mt-1 text-xs leading-relaxed text-white/80">
                  Updates from the school
                </p>
              </div>
            </div>

            {/* Notices Body */}

            <div className={`grid gap-3 p-4 md:p-5 ${
                upcomingEvents.length === latestNotices.length ? "lg:flex-1 lg:auto-rows-fr" : ""
              }`}>
              {loading && (
                <p
                  role="status"
                  className="leading-[1.35] py-5 text-center
                  text-sm text-slate-500"
                >
                  Loading latest notices...
                </p>
              )}

              {!loading &&
                !error &&
                latestNotices.length === 0 && (
                  <p
                    className="leading-[1.35] py-5 text-center
                    text-sm text-slate-500"
                  >
                    There are no new notices right now.
                  </p>
                )}

              {/* Latest Notices */}

              {latestNotices.map((notice) => (
                <article
                  key={notice._id}
                  className="flex items-start gap-4
                  rounded-xl border border-[#D5DFEC]
                  p-4 transition-all duration-300
                  hover:border-[#F2A900]
                  hover:bg-amber-50/20"
                >
                  {/* Notice Icon */}

                  <div
                    className="flex h-12 w-12 shrink-0
                    items-center justify-center
                    rounded-lg bg-amber-50
                    text-[#A97500]"
                  >
                    <FileText size={24} />
                  </div>

                  {/* Notice Information */}

                  <div className="min-w-0 flex-1">
                    <div
                      className="flex flex-wrap
                      items-center gap-2"
                    >
                      <span
                        className="text-xs font-medium
                        text-[#A97500]"
                      >
                        {notice.category}
                      </span>

                      <span className="text-xs text-slate-400">
                        {formatDate(notice.date, {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>

                    <h4
                      className="leading-[1.15] mt-2 wrap-break-word
                      text-base font-semibold"
                    >
                      {notice.title}
                    </h4>

                    <div className="mt-2 w-full min-w-0 max-w-full rounded-lg bg-slate-50 px-3 py-2">
                      <p className="whitespace-normal break-words text-sm leading-relaxed text-slate-500">
                        {getShortDescription(notice.description)}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          SECTION 3 - DOWNLOADS
          DESIGN ACCORDING TO SCREENSHOT
      ======================================== */}

      <section
        className="mx-auto max-w-7xl
        px-5 pb-4 lg:px-10 lg:pb-6"
      >
        <div
          className="reveal-section overflow-hidden
          rounded-3xl border border-[#D5DFEC]
          bg-white"
        >
          {/* Downloads Header */}

          <div
            className="flex items-center gap-4
            bg-[#193F73] px-5 py-4
            sm:px-7 sm:py-5"
          >
            <div
              className="flex h-14 w-14 shrink-0
              items-center justify-center
              rounded-xl bg-white text-[#193F73]
              sm:h-15 sm:w-15"
            >
              <Download
                size={28}
                strokeWidth={3}
              />
            </div>

            <h2
              className="leading-[1.08] font-serif text-2xl font-bold
              text-[#FFCA18] sm:text-3xl"
            >
              School documents
            </h2>
          </div>

          {/* Download Documents Grid */}

          <div
            className="grid grid-cols-1
            gap-3 p-4 sm:p-6 md:grid-cols-2"
          >
            {documents.map((document) => (
              <a
                key={document.file}
                href={`${import.meta.env.BASE_URL}documents/${document.file}`}
                download={document.file}
                aria-label={`Download ${document.title} PDF`}
                className="btn-link group flex min-h-14
                w-full items-center justify-between
                gap-2 rounded-xl
                border border-[#D5DFEC]
                bg-white px-3 py-3
                transition-all duration-300
                hover:border-[#F2A900]
                hover:bg-[#FFFBEB]
                focus-visible:outline-2
                focus-visible:outline-[#193F73]"
              >
                {/* PDF Icon And Document Name */}

                <div
                  className="flex min-w-0
                  items-center gap-3"
                >
                  <PdfIcon color={document.color} />

                  <span
                    className="text-sm font-medium
                    text-[#102C50] sm:text-lg
                    lg:text-xl"
                  >
                    {document.title}
                  </span>
                </div>

                {/* Download Icon */}

                <Download
                  size={23}
                  strokeWidth={2.8}
                  className="shrink-0 text-[#193F73]
                  transition-transform duration-300
                  group-hover:translate-y-0.5"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default NoticesEvents;
