
// import { useEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import gsap from "gsap";
// import { FiFacebook as Facebook, FiInstagram as Instagram } from "react-icons/fi";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// import {
//   ArrowRight,
//   ArrowUp,
//   ArrowUpRight,
//   ChevronRight,
//   GraduationCap,
//   Mail,
//   MapPin,
//   Phone,
//   Sparkles,
// } from "lucide-react";

// gsap.registerPlugin(ScrollTrigger);

// // ===========================================
// // SCHOOL INFORMATION
// // ===========================================

// const SCHOOL = {
//   name: "Radiance Rahil International School",

//   // Image ko public/school-logo.png mein rakhein
//   // Ya yahan Cloudinary ka image URL dein
//   logo: import.meta.env.VITE_SCHOOL_LOGO_URL,

//   address: "Simri Bakhtiyarpur, Saharsa, Bihar, India",

//   // Official details yahan update karein
//   phone: "+91 7835899123",
//   email: "radiancerahiinstitution@gmail.com",

//   instagram:
//     "https://www.instagram.com/radiancerahil_school/",

//   facebook:
//     "https://www.facebook.com/radiancerahil.international.school.saharsa/",
//   twitter:
//   " ",

//   mapQuery:
//     "Radiance Rahil International School, Simri Bakhtiyarpur, Saharsa, Bihar, India",
// };

// // ===========================================
// // QUICK LINKS
// // ===========================================

// const quickLinks = [
//   { name: "Home", path: "/" },
//   { name: "About Us", path: "/about" },
//   { name: "Admissions", path: "/admissions" },
//   { name: "Co-curricular", path: "/co-curricular" },
//   { name: "Curriculum", path: "/curriculum" },
//   { name: "Contact Us", path: "/contact" },
// ];

// // ===========================================
// // FOOTER COMPONENT
// // ===========================================

// const Footer = () => {
//   const footerRef = useRef(null);
//   const [logoError, setLogoError] = useState(false);

//   const currentYear = new Date().getFullYear();

//   const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(
//     SCHOOL.mapQuery
//   )}&output=embed`;

//   const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
//     SCHOOL.mapQuery
//   )}`;

//   // =========================================
//   // GSAP SCROLL REVEAL ANIMATION
//   // =========================================

//   useEffect(() => {
//     const reduceMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     ).matches;

//     if (reduceMotion) return;

//     const ctx = gsap.context(() => {
//       gsap.fromTo(
//         ".footer-reveal",
//         {
//           y: 26,
//           opacity: 0,
//         },
//         {
//           y: 0,
//           opacity: 1,
//           duration: 0.72,
//           stagger: 0.1,
//           ease: "power3.out",
//           scrollTrigger: {
//             trigger: footerRef.current,
//             start: () => window.innerWidth < 768 ? "top bottom" : "top 90%",
//             once: true,
//           },
//         }
//       );
//     }, footerRef);

//     return () => ctx.revert();
//   }, []);

//   // =========================================
//   // BACK TO TOP
//   // =========================================

//   const scrollToTop = () => {
//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   };

//   return (
//     <footer
//       ref={footerRef}
//       className="relative overflow-hidden bg-[#0B2340] text-white"
//     >
//       {/* BACKGROUND DECORATION */}

//       <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[#F4BD50]/5 blur-3xl" />

//       <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#3473A6]/10 blur-3xl" />

//       {/* =====================================
//           TOP ADMISSION CALL TO ACTION
//       ===================================== */}

//       <div className="relative border-b border-white/10 bg-white/5">
//         <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-8 sm:px-8 lg:flex-row lg:items-center lg:px-10">
//           <div className="footer-reveal">
//             <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.17em] text-[#F4BD50]">
              
//             </div>

//             <h2 className="text-2xl font-bold leading-tight sm:text-3xl">
//               Give Your Child a{" "}
//               <span className="text-[#F4BD50]">
//                 Brighter Future.
//               </span>
//             </h2>

//             <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
//               Discover a nurturing learning environment where
//               knowledge, confidence and creativity grow together.
//             </p>
//           </div>

//           <Link
//             to="/admissions"
//             className="footer-reveal group inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-[#F4BD50] px-7 py-3.5 text-sm font-bold text-[#0B2340] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFD36D] hover:shadow-xl"
//           >
//             Apply for Admission
//             <ArrowRight
//               size={18}
//               className="transition-transform duration-300 group-hover:translate-x-1"
//             />
//           </Link>
//         </div>
//       </div>

//       {/* =====================================
//           MAIN FOOTER
//       ===================================== */}

//       <div
//         className="relative"
//       >
//       <div className="relative mx-auto max-w-7xl px-5 pb-8 pt-14 sm:px-8 lg:px-10 lg:pt-16">
      
//         <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">

//           {/* =================================
//               COLUMN 1 - LOGO & SCHOOL NAME
//           ================================= */}

//           <div className="footer-reveal lg:col-span-4">
//             <Link
//               to="/"
//               className="group inline-flex items-center gap-3"
//             >
//               {/* SCHOOL LOGO */}

//               <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#F4BD50]/25 bg-white p-1.5 shadow-lg">
//                 {SCHOOL.logo && !logoError ? (
//                   <img
//                     src={SCHOOL.logo}
//                     alt="Radiance Rahil School Logo"
//                     className="h-full w-full object-contain"
//                     onError={() => setLogoError(true)}
//                   />
//                 ) : (
//                   <GraduationCap
//                     size={34}
//                     className="text-[#0B2340]"
//                   />
//                 )}
//               </div>

//               <div>
//                 <h3 className="max-w-60 text-lg font-extrabold leading-6 tracking-tight text-white transition-colors group-hover:text-[#F4BD50]">
//                   Radiance Rahil
//                   <span className="block text-sm font-semibold tracking-[0.09em] text-[#F4BD50]">
//                     INTERNATIONAL SCHOOL
//                   </span>
//                 </h3>
//               </div>
//             </Link>

//             <p className="mt-6 max-w-sm text-sm leading-7 text-slate-300">
//               Inspiring young minds through quality education,
//               creativity, discipline and strong values. We help
//               every child learn with confidence, discover their
//               talents and shine beyond classrooms.
//             </p>

//             {/* SOCIAL MEDIA */}

//             <div className="mt-7">
//               <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4BD50]">
//                 Connect With Us
//               </p>

//               <div className="flex items-center gap-3">
//                 <a
//                   href={SCHOOL.facebook}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   aria-label="Facebook"
//                   className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#F4BD50] hover:bg-[#F4BD50] hover:text-[#0B2340]"
//                 >
//                   <Facebook
//                     size={19}
//                     className="transition-transform group-hover:scale-110"
//                   />
//                 </a>

//                 <a
//                   href={SCHOOL.instagram}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   aria-label="Instagram"
//                   className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#F4BD50] hover:bg-[#F4BD50] hover:text-[#0B2340]"
//                 >
//                   <Instagram
//                     size={19}
//                     className="transition-transform group-hover:scale-110"
//                   />
//                 </a>
//               </div>
//             </div>
//           </div>

//           {/* =================================
//               COLUMN 2 - QUICK LINKS
//           ================================= */}

//           <div className="footer-reveal lg:col-span-2">
//             <h3 className="text-lg font-bold text-white">
//               Quick Links
//             </h3>

//             {/* <div className="mt-3 h-0.75 w-12 rounded-full bg-[#F4BD50]" /> */}

//             <ul className="mt-7 space-y-4">
//               {quickLinks.map((link) => (
//                 <li key={link.path}>
//                   <Link
//                     to={link.path}
//                     className="group inline-flex items-center gap-2 text-sm text-slate-300 transition-colors duration-300 hover:text-[#F4BD50]"
//                   >
//                     <ChevronRight
//                       size={15}
//                       className="text-[#F4BD50] transition-transform duration-300 group-hover:translate-x-1"
//                     />
//                     <span>{link.name}</span>
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* =================================
//               COLUMN 3 - GET IN TOUCH
//           ================================= */}

//           <div id="contact" className="footer-reveal lg:col-span-3">
//             <h3 className="text-lg font-bold text-white">
//               Get in Touch
//             </h3>

//             {/* <div className="mt-3 h-0.75 w-12 rounded-full bg-[#F4BD50]" /> */}

//             <div className="mt-7 space-y-6">

//               {/* ADDRESS */}

//               <div className="flex items-start gap-3">
//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F4BD50]/15 bg-[#F4BD50]/10 text-[#F4BD50]">
//                   <MapPin size={19} />
//                 </div>

//                 <div>
//                   <p className="mb-1 text-sm font-semibold text-white">
//                     Our Location
//                   </p>

//                   <p className="text-sm leading-6 text-slate-300">
//                     {SCHOOL.address}
//                   </p>
//                 </div>
//               </div>

//               {/* PHONE */}

//               <div className="flex items-start gap-3">
//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F4BD50]/15 bg-[#F4BD50]/10 text-[#F4BD50]">
//                   <Phone size={18} />
//                 </div>

//                 <div>
//                   <p className="mb-1 text-sm font-semibold text-white">
//                     Call Us
//                   </p>

//                   {SCHOOL.phone ? (
//                     <a
//                       href={`tel:${SCHOOL.phone.replace(/[^\d+]/g, "")}`}
//                       className="break-all text-sm text-slate-300 transition-colors hover:text-[#F4BD50]"
//                     >
//                       {SCHOOL.phone}
//                     </a>
//                   ) : (
//                     <p className="text-sm text-slate-400">
//                       Phone number to be added
//                     </p>
//                   )}
//                 </div>
//               </div>

//               {/* EMAIL */}

//               <div className="flex items-start gap-3">
//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F4BD50]/15 bg-[#F4BD50]/10 text-[#F4BD50]">
//                   <Mail size={18} />
//                 </div>

//                 <div className="min-w-0">
//                   <p className="mb-1 text-sm font-semibold text-white">
//                     Email Us
//                   </p>

//                   {SCHOOL.email ? (
//                     <a
//                       href={`mailto:${SCHOOL.email}`}
//                       className="break-all text-sm text-slate-300 transition-colors hover:text-[#F4BD50]"
//                     >
//                       {SCHOOL.email}
//                     </a>
//                   ) : (
//                     <p className="text-sm text-slate-400">
//                       School email to be added
//                     </p>
//                   )}
//                 </div>
//               </div>

//             </div>
//           </div>

//           {/* =================================
//               COLUMN 4 - GOOGLE MAP
//           ================================= */}

//           <div className="footer-reveal lg:col-span-3">
//             <h3 className="text-lg font-bold text-white">
//               Find Our School
//             </h3>

//             {/* <div className="mt-3 h-0.75 w-12 rounded-full bg-[#F4BD50]" /> */}

//             <p className="mt-6 mb-4 text-sm leading-6 text-slate-300">
//               Explore our location and get directions to visit
//               the school.
//             </p>

//             {/* GOOGLE MAP */}

//             <div className="group overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-1.5 shadow-xl">
//               <div className="relative h-45 overflow-hidden rounded-xl bg-slate-200 sm:h-48">
//                 <iframe
//                   title="Radiance Rahil School Location Map"
//                   src={mapUrl}
//                   className="h-full w-full border-0"
//                   loading="lazy"
//                   referrerPolicy="no-referrer-when-downgrade"
//                   allowFullScreen
//                 />
//               </div>
//             </div>

//             <a
//               href={directionsUrl}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#F4BD50] transition-colors hover:text-white"
//             >
//             </a>
//           </div>
//         </div>
//       </div>
//       </div>

//       {/* =====================================
//           BOTTOM COPYRIGHT BAR
//       ===================================== */}

//       <div className="relative border-t border-white/10 bg-[#071A30]">
//         <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-6 text-center sm:px-8 lg:flex-row lg:px-10 lg:text-left">

//           {/* COPYRIGHT */}

//           <p className="text-xs leading-6 text-slate-400 sm:text-sm">
//             © {currentYear}{" "}
//             <span className="font-semibold text-white">
//               {SCHOOL.name}.
//             </span>{" "}
//             All Rights Reserved.
//           </p>

//           {/* DEVELOPED BY */}

//           <div className="flex items-center gap-2 text-xs text-slate-400 sm:text-sm">
//             <span>Designed & Developed by</span>

//             <span className="inline-flex items-center gap-1.5 font-bold tracking-wide text-[#F4BD50]">
//               <Sparkles size={15} />
//               Earthix
//             </span>
//           </div>

//           {/* BACK TO TOP */}

//           <button
//             type="button"
//             onClick={scrollToTop}
//             aria-label="Back to top"
//             className="group inline-flex items-center gap-2 rounded-xl border border-[#F4BD50]/40 px-4 py-2.5 text-xs font-semibold text-[#F4BD50] transition-all duration-300 hover:-translate-y-1 hover:border-[#F4BD50] hover:bg-[#F4BD50] hover:text-[#0B2340] sm:text-sm"
//           >
//             Back to Top

//             <ArrowUp
//               size={16}
//               className="transition-transform duration-300 group-hover:-translate-y-1"
//             />
//           </button>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;




import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { FiFacebook as Facebook, FiInstagram as Instagram } from "react-icons/fi";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  ArrowRight,
  ArrowUp,
  ChevronRight,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// ===========================================
// SCHOOL INFORMATION
// ===========================================

const SCHOOL = {
  name: "Radiance Rahil International School",

  // Image ko public/school-logo.png mein rakhein
  // Ya yahan Cloudinary ka image URL dein
  logo: import.meta.env.VITE_SCHOOL_LOGO_URL,

  address: "Simri Bakhtiyarpur, Saharsa, Bihar, India",

  // Official details yahan update karein
  phone: "+91 7835899123",
  email: "radiancerahiinstitution@gmail.com",

  instagram:
    "https://www.instagram.com/radiancerahil_school/",

  facebook:
    "https://www.facebook.com/radiancerahil.international.school.saharsa/",
  twitter:
  " ",

  mapQuery:
    "Radiance Rahil International School, Simri Bakhtiyarpur, Saharsa, Bihar, India",
};

// ===========================================
// QUICK LINKS
// ===========================================

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Admissions", path: "/admissions" },
  { name: "Co-curricular", path: "/co-curricular" },
  { name: "Curriculum", path: "/curriculum" },
  { name: "Contact Us", path: "/contact" },
];

// ===========================================
// FOOTER COMPONENT
// ===========================================

const Footer = () => {
  const footerRef = useRef(null);
  const [logoError, setLogoError] = useState(false);

  const currentYear = new Date().getFullYear();

  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    SCHOOL.mapQuery
  )}&output=embed`;

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    SCHOOL.mapQuery
  )}`;

  // =========================================
  // GSAP SCROLL REVEAL ANIMATION
  // =========================================

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-reveal",
        {
          y: 26,
          opacity: 0.85,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top bottom",
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  // =========================================
  // BACK TO TOP
  // =========================================

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-[#0B2340] text-white"
    >
      {/* BACKGROUND DECORATION */}

      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[#F4BD50]/5 blur-3xl" />

      <div className="pointer-events-none absolute -left-32 bottom-0 h-56 w-80 rounded-full bg-[#3473A6]/10 blur-3xl" />

      {/* =====================================
          TOP ADMISSION CALL TO ACTION
      ===================================== */}

      <div className="relative border-b border-white/10 bg-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-y-2 gap-x-6 px-5 py-2 sm:px-8 lg:flex-row lg:items-center lg:px-10">
          <div className="footer-reveal">
            <h2 className="text-2xl font-bold leading-tight sm:text-3xl">
              Give Your Child a{" "}
              <span className="text-[#F4BD50]">
                Brighter Future.
              </span>
            </h2>

            <p className="mt-1 max-w-xl text-sm leading-5 text-slate-300">
              Discover a nurturing learning environment where
              knowledge, confidence and creativity grow together.
            </p>
          </div>

          <Link
            to="/admissions"
            className="footer-reveal group inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-[#F4BD50] px-7 py-2 text-sm font-bold text-[#0B2340] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFD36D] hover:shadow-xl"
          >
            Apply for Admission
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>

      {/* =====================================
          MAIN FOOTER
      ===================================== */}

      <div
        className="relative"
      >
      <div className="relative mx-auto max-w-7xl px-5 pb-2 pt-3 sm:px-8 lg:px-10">
      
        <div className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-12">

          {/* =================================
              COLUMN 1 - LOGO & SCHOOL NAME
          ================================= */}

          <div className="footer-reveal lg:col-span-4">
            <Link
              to="/"
              className="group inline-flex items-center gap-3"
            >
              {/* SCHOOL LOGO */}

              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#F4BD50]/25 bg-white p-1.5 shadow-lg">
                {SCHOOL.logo && !logoError ? (
                  <img
                    src={SCHOOL.logo}
                    alt="Radiance Rahil School Logo"
                    className="h-full w-full object-contain"
                    onError={() => setLogoError(true)}
                  />
                ) : (
                  <GraduationCap
                    size={34}
                    className="text-[#0B2340]"
                  />
                )}
              </div>

              <div>
                <h3 className="max-w-60 text-lg font-extrabold leading-6 tracking-tight text-white transition-colors group-hover:text-[#F4BD50]">
                  Radiance Rahil
                  <span className="block text-sm font-semibold tracking-[0.09em] text-[#F4BD50]">
                    INTERNATIONAL SCHOOL
                  </span>
                </h3>
              </div>
            </Link>

            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-300">
              Inspiring young minds through quality education,
              creativity, discipline and strong values. We help
              every child learn with confidence, discover their
              talents and shine beyond classrooms.
            </p>

            {/* SOCIAL MEDIA */}

            <div className="mt-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4BD50]">
                Connect With Us
              </p>

              <div className="flex items-center gap-3">
                <a
                  href={SCHOOL.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#F4BD50] hover:bg-[#F4BD50] hover:text-[#0B2340]"
                >
                  <Facebook
                    size={19}
                    className="transition-transform group-hover:scale-110"
                  />
                </a>

                <a
                  href={SCHOOL.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#F4BD50] hover:bg-[#F4BD50] hover:text-[#0B2340]"
                >
                  <Instagram
                    size={19}
                    className="transition-transform group-hover:scale-110"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* =================================
              COLUMN 2 - QUICK LINKS
          ================================= */}

          <div className="footer-reveal lg:col-span-2">
            <h3 className="text-lg font-bold text-white">
              Quick Links
            </h3>

            {/* <div className="mt-3 h-0.75 w-12 rounded-full bg-[#F4BD50]" /> */}

            <ul className="mt-2 space-y-1">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-2 text-sm text-slate-300 transition-colors duration-300 hover:text-[#F4BD50]"
                  >
                    <ChevronRight
                      size={15}
                      className="text-[#F4BD50] transition-transform duration-300 group-hover:translate-x-1"
                    />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* =================================
              COLUMN 3 - GET IN TOUCH
          ================================= */}

          <div id="contact" className="footer-reveal lg:col-span-3">
            <h3 className="text-lg font-bold text-white">
              Get in Touch
            </h3>

            {/* <div className="mt-3 h-0.75 w-12 rounded-full bg-[#F4BD50]" /> */}

            <div className="mt-2 space-y-2">

              {/* ADDRESS */}

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F4BD50]/15 bg-[#F4BD50]/10 text-[#F4BD50]">
                  <MapPin size={19} />
                </div>

                <div>
                  <p className="mb-1 text-sm font-semibold text-white">
                    Our Location
                  </p>

                  <p className="text-sm leading-6 text-slate-300">
                    {SCHOOL.address}
                  </p>
                </div>
              </div>

              {/* PHONE */}

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F4BD50]/15 bg-[#F4BD50]/10 text-[#F4BD50]">
                  <Phone size={18} />
                </div>

                <div>
                  <p className="mb-1 text-sm font-semibold text-white">
                    Call Us
                  </p>

                  {SCHOOL.phone ? (
                    <a
                      href={`tel:${SCHOOL.phone.replace(/[^\d+]/g, "")}`}
                      className="break-all text-sm text-slate-300 transition-colors hover:text-[#F4BD50]"
                    >
                      {SCHOOL.phone}
                    </a>
                  ) : (
                    <p className="text-sm text-slate-400">
                      Phone number to be added
                    </p>
                  )}
                </div>
              </div>

              {/* EMAIL */}

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F4BD50]/15 bg-[#F4BD50]/10 text-[#F4BD50]">
                  <Mail size={18} />
                </div>

                <div className="min-w-0">
                  <p className="mb-1 text-sm font-semibold text-white">
                    Email Us
                  </p>

                  {SCHOOL.email ? (
                    <a
                      href={`mailto:${SCHOOL.email}`}
                      className="break-all text-sm text-slate-300 transition-colors hover:text-[#F4BD50]"
                    >
                      {SCHOOL.email}
                    </a>
                  ) : (
                    <p className="text-sm text-slate-400">
                      School email to be added
                    </p>
                  )}
                </div>
              </div>

            </div>
          </div>

          {/* =================================
              COLUMN 4 - GOOGLE MAP
          ================================= */}

          <div className="footer-reveal lg:col-span-3">
            <h3 className="text-lg font-bold text-white">
              Find Our School
            </h3>

            {/* <div className="mt-3 h-0.75 w-12 rounded-full bg-[#F4BD50]" /> */}

            <p className="mt-3 mb-2 text-sm leading-6 text-slate-300">
              Explore our location and get directions to visit
              the school.
            </p>

            {/* GOOGLE MAP */}

            <div className="group overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-1.5 shadow-xl">
              <div className="relative h-32 overflow-hidden rounded-xl bg-slate-200 sm:h-36">
                <iframe
                  title="Radiance Rahil School Location Map"
                  src={mapUrl}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#F4BD50] transition-colors hover:text-white"
            >
            </a>
          </div>
        </div>
      </div>
      </div>

      {/* =====================================
          BOTTOM COPYRIGHT BAR
      ===================================== */}

      <div className="relative border-t border-white/10 bg-[#071A30]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-y-2 gap-x-5 px-5 py-3 text-center sm:px-8 lg:flex-row lg:gap-x-3 xl:gap-x-5 lg:px-10 lg:text-left">

          {/* COPYRIGHT */}

          <p className="text-xs leading-6 text-slate-400 sm:text-sm lg:max-xl:text-xs">
            © {currentYear}{" "}
            <span className="font-semibold text-white">
              {SCHOOL.name}.
            </span>{" "}
            All Rights Reserved.
          </p>

          {/* DEVELOPED BY */}

          <div className="flex items-center gap-2 text-xs text-slate-400 sm:text-sm lg:max-xl:text-xs">
            <span>Designed & Developed by</span>

            <a href="https://earthix.in"  className="inline-flex items-center gap-1.5 font-bold tracking-wide text-[#F4BD50]">
              <Sparkles size={15} />
              Earthix
            </a>
          </div>

          {/* BACK TO TOP */}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 rounded-xl border border-[#F4BD50]/40 px-4 py-2.5 text-xs font-semibold text-[#F4BD50] transition-all duration-300 hover:-translate-y-1 hover:border-[#F4BD50] hover:bg-[#F4BD50] hover:text-[#0B2340] sm:text-sm lg:max-xl:text-xs"
          >
            Back to Top

            <ArrowUp
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-1"
            />
          </button>

          {/* ADMIN LOGIN */}
          <Link
            to="/admin/login"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#F4BD50]/40 px-4 py-2.5 text-xs font-semibold text-[#F4BD50] transition-all duration-300 hover:-translate-y-1 hover:border-[#F4BD50] hover:bg-[#F4BD50] hover:text-[#0B2340] sm:text-sm lg:max-xl:text-xs"
          >
            <ShieldCheck size={17} />
            Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
