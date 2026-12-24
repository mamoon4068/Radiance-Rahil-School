import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import schoolApi from "../services/schoolApi";
import { useGSAP } from "@gsap/react";
import {
  Sparkles,
  MapPin,
  Users,
  BookOpen,
  Send,
  MapPinned,
  FileText,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Mic,
  MessageSquare,
  Presentation,
  Apple,
  CircleCheck,
} from "lucide-react";
import AcademicPathway from "../component/AcadmicPathway";
import StudentShine from "../component/StudentShine";
import FAQ from "../component/FAQ";
gsap.registerPlugin(useGSAP);
const slides = [
  import.meta.env.VITE_HERO_SLIDE_1,
  import.meta.env.VITE_HERO_SLIDE_2,
  import.meta.env.VITE_HERO_SLIDE_3,
  import.meta.env.VITE_HERO_SLIDE_4,
];
const classes = [
  "Nursery",
  "LKG",
  "UKG",
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
];
function HeroAdmissionSection() {
  const sectionRef = useRef(null);
  const submittingRef = useRef(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formData, setFormData] = useState({
    // campusBranch: "",
    studentName: "",
    gradeRequired: "",
    parentName: "",
    phoneNumber: "",
  });
  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    );
  };
  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };
  useGSAP(
    () => {
      gsap.from(".hero-left-animate", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
      });
      gsap.from(".hero-right-animate", {
        x: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
      });
      gsap.from(".float-card", {
        x: 50,
        opacity: 0,
        duration: 1,
        delay: 0.4,
        stagger: 0.15,
        ease: "power3.out",
      });
    },
    { scope: sectionRef }
  );
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current) return;
    if (!/^\d{10}$/.test(formData.phoneNumber.trim())) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }
    submittingRef.current = true;
    try {
      const { data } = await schoolApi.post("/admission-enquiries", formData);
      alert(data.message || "Admission Enquiry Submitted Successfully!");
      setFormData({
        studentName: "",
        gradeRequired: "",
        parentName: "",
        phoneNumber: "",
      });
    } catch (error) {
      alert(error.response?.data?.message || "Unable to submit enquiry. Please try again.");
    } finally {
      submittingRef.current = false;
    }
  };
  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#f4f4f4] px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto  max-w-[1600px] overflow-hidden rounded-[30px] bg-white shadow-[0_10px_40px_rgba(0,0,0,0.08)]">
        <div className="grid grid-cols-1 lg:grid-cols-[1.8fr_0.8fr] lg:items-stretch">
          {/* LEFT SIDE */}
          <div className="relative grid min-h-64 overflow-hidden sm:min-h-68 lg:min-h-86">
            {/* Background Images */}
            <div className="absolute inset-0">
              {slides.map((slide, index) => (
                <img
                  key={slide}
                  src={slide}
                  alt={`Slide ${index + 1}`}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ${
                    currentSlide === index
                      ? "scale-100 opacity-100"
                      : "scale-105 opacity-0"
                  }`}
                />
              ))}
            </div>
            {/* Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,20,40,0.72)_0%,rgba(16,20,40,0.55)_45%,rgba(16,20,40,0.3)_100%)]" />
            {/* Content */}
            <div className="relative z-10 flex min-h-full flex-col justify-between px-4 py-1 sm:px-6 lg:px-8 lg:py-2">
              <div className="max-w-190">
                {/* Badge */}
                <div className="hero-left-animate inline-flex items-center gap-1 lg:gap-2 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[7px] sm:text-[10px] lg:px-4 lg:py-1 lg:text-[11px] font-semibold text-white backdrop-blur-md">
                  <Sparkles size={16} className="text-[#f1b347] max-lg:size-3" />
                  Admissions open for 2026–27
                </div>
                {/* Heading */}
                <h1 className="hero-left-animate mt-0.5 max-w-180 text-[14px] font-bold leading-[1.05] tracking-tight text-white sm:text-[20px] lg:mt-1 lg:text-[clamp(25px,2.5vw,34px)]">
                  A strong start
                  <br />
                  for your child’s
                  <br />
                  future
                </h1>
                {/* Inline text */}
                <div className="hero-left-animate mt-0.5 flex flex-wrap items-center gap-x-1 gap-y-0 text-[7px] max-lg:leading-4 lg:gap-x-1 lg:gap-y-1 font-semibold text-[#f1a93a] sm:text-[11px] lg:mt-1 lg:text-[13px] xl:text-sm">
                  <span>CBSE Curriculum</span>
                  <span>|</span>
                  <span>No donations</span>
                  <span>|</span>
                  <span>Affordable Fees</span>
                </div>
                <p className="hero-left-animate mt-2 max-w-xl text-xs leading-relaxed text-white/90 sm:text-sm lg:mt-3 lg:text-base">
                  A caring school community, a CBSE-based education, and room for every child to grow.
                </p>
                {/* Feature points */}
                <div className="hero-left-animate mt-0.5 text-white max-lg:[&_svg]:size-3.5 max-lg:[&_svg]:shrink-0 lg:mt-1 lg:space-y-0">
                  <div className="flex items-center gap-2 text-[10px] font-medium max-lg:leading-4 sm:text-[11px] lg:gap-3 lg:text-[13px]">
                    <MapPin size={20} className="text-[#f1a93a]" />
                    <span>Simri Bakhtiyarpur, Saharsa, Bihar, India</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-medium max-lg:leading-4 sm:text-[11px] lg:gap-3 lg:text-[13px]">
                    <Users size={20} className="text-[#f1a93a]" />
                    <span>A safe, caring environment</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-medium max-lg:leading-4 sm:text-[11px] lg:gap-3 lg:text-[13px]">
                    <BookOpen size={20} className="text-[#f1a93a]" />
                    <span>Quality education at affordable fees</span>
                  </div>
                </div>
                {/* Apply button */}
                <div className="hero-left-animate mt-1 lg:mt-1">
                  <a href="#admission-enquiry" className="inline-flex items-center gap-2 rounded-xl bg-[#E9AA53] px-4 py-2 text-[10px] font-bold text-black transition-colors duration-300 hover:bg-[#f8f6f5] lg:px-4 lg:py-2 lg:text-[11px]">
                    <Send size={16} />
                    Enquire about admission
                  </a>
                </div>
              </div>
              {/* Bottom controls */}
              <div className="hero-left-animate mt-1 flex items-center justify-between gap-4 lg:mt-1">
                <div className="flex items-center gap-3">
                  <button
                    onClick={prevSlide}
                    aria-label="Previous slide"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20 sm:h-10 sm:w-10"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={nextSlide}
                    aria-label="Next slide"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20 sm:h-10 sm:w-10"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      aria-label={`Show slide ${index + 1}`}
                      aria-current={currentSlide === index ? "true" : undefined}
                      className={`h-2.5 w-2.5 rounded-full transition ${
                        currentSlide === index
                          ? "bg-[#f1b347]"
                          : "bg-white/55"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* RIGHT SIDE */}
          <div className="relative self-stretch bg-[#f7f7f7] px-5 py-1 sm:px-6 lg:h-full lg:px-4 lg:py-0">
            <div className="hero-right-animate rounded-3xl bg-white px-6 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.08)] sm:px-7 lg:flex lg:h-full lg:flex-col lg:px-4 lg:py-1.5">
              <h2 className="text-center font-serif text-[30px] sm:text-[32px] lg:text-[clamp(20px,1.8vw,28px)] font-bold leading-[1.15] text-[#2f2b33]">
                Admission Enquiry
              </h2>
              <p className="leading-[1.35] mt-1 lg:mt-0 text-center text-sm text-[#75707c]">
                Start a conversation about admission.
              </p>
              <form id="admission-enquiry" onSubmit={handleSubmit} className="mt-2 grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2 sm:gap-y-2 lg:mt-1 lg:flex-1 lg:grid-cols-1 lg:content-between lg:gap-y-0.5 lg:[&_input]:h-8 lg:[&_select]:h-8 lg:[&_label]:leading-5 lg:[&_label]:mb-0">
                {/* Campus Branch */}
                {/* <div className="hero-right-animate">
                  <label className="mb-1 block text-[15px] font-semibold text-[#2d2a30]">
                    Campus Branch*
                  </label>
                  <select
                    name="campusBranch"
                    value={formData.campusBranch}
                    onChange={handleChange}
                    required
                    className="h-11 w-full rounded-xl border border-[#d9d6dc] px-4 text-base text-[#423d47] outline-none transition focus:border-[#5a2b63]"
                  >
                    <option value="">Select Branch</option>
                    {branches.map((branch) => (
                      <option key={branch} value={branch}>
                        {branch}
                      </option>
                    ))}
                  </select>
                </div> */}
                {/* Student Name */}
                <div className="hero-right-animate">
                  <label className="mb-1 block text-[15px] font-semibold text-[#2d2a30]">
                    Student’s name*
                  </label>
                  <input
                    type="text"
                    name="studentName"
                    value={formData.studentName}
                    onChange={handleChange}
                    placeholder="Enter student’s name"
                    required
                    className="h-11 w-full rounded-xl border border-[#d9d6dc] px-4 text-base text-[#423d47] outline-none transition focus:border-[#5a2b63]"
                  />
                </div>
                {/* Grade Required */}
                <div className="hero-right-animate">
                  <label className="mb-1 block text-[15px] font-semibold text-[#2d2a30]">
                    Class applying for*
                  </label>
                  <select
                    name="gradeRequired"
                    value={formData.gradeRequired}
                    onChange={handleChange}
                    required
                    className="h-11 w-full rounded-xl border border-[#d9d6dc] px-4 text-base text-[#423d47] outline-none transition focus:border-[#5a2b63]"
                  >
                    <option value="">Select Class</option>
                    {classes.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                {/* Parent Name */}
                <div className="hero-right-animate">
                  <label className="mb-1 block text-[15px] font-semibold text-[#2d2a30]">
                    Parent or guardian’s name*
                  </label>
                  <input
                    type="text"
                    name="parentName"
                    value={formData.parentName}
                    onChange={handleChange}
                    placeholder="Enter parent or guardian’s name"
                    required
                    className="h-11 w-full rounded-xl border border-[#d9d6dc] px-4 text-base text-[#423d47] outline-none transition focus:border-[#5a2b63]"
                  />
                </div>
                {/* Phone */}
                <div className="hero-right-animate">
                  <label className="mb-2 block text-[15px] font-semibold text-[#2d2a30]">
                    Mobile number*
                  </label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="Enter 10-digit mobile number"
                    required
                    maxLength={10}
                    className="h-11 w-full rounded-xl border border-[#d9d6dc] px-4 text-base text-[#423d47] outline-none transition focus:border-[#5a2b63]"
                  />
                </div>
                {/* Button */}
                <div className="hero-right-animate col-span-full pt-1 lg:pt-0">
                  <button
                    type="submit"
                    className="mx-auto block min-h-9 max-w-full rounded-lg bg-[#E9AA53] px-5 py-2 text-xs font-bold text-black transition hover:bg-[#f8f6f5]"
                  >
                    Send enquiry
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
const advantageData = [
 
  {
    id: 1,
    icon: Mic,
    title: "Morning Assembly Activities",
    description: "Students share ideas and take turns leading the morning assembly.",
  },
  {
    id: 2,
    icon: MessageSquare,
    title: "Speak with Confidence",
    description: "Children ask questions, share ideas, and grow comfortable speaking in class.",
  },
  {
    id: 3,
    icon: Presentation,
    title: "Every Child Shines",
    description: "From activities to performances, every child gets a turn to shine.",
  },
  {
    id: 4,
    icon: BookOpen,
    title: "100-Day Reading Challenge",
    description: "A little reading each day helps children enjoy books and discover new words.",
  },
  {
    id: 5,
    icon: Apple,
    title: "Healthy Eating Habits",
    description: "Children explore healthy foods and build good habits through everyday choices.",
  },
  {
    id: 6,
    icon: Sparkles,
    title: "Growing Beyond Classroom",
    description: "Activities teach children to work together, help others, and take responsibility.",
  },

];
function RadianceAdvantage() {
  return (
    <section className="bg-white px-5 pt-5 pb-4 sm:px-8 lg:px-12 lg:pt-7 lg:pb-5">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <span className="inline-block rounded-full bg-[#F5F0F6] px-6 py-2 text-xs font-bold tracking-[3px] text-[#F2A900] sm:text-sm">
            THE RADIANCE ADVANTAGE
          </span>
          <h2 className="mx-auto mt-7 max-w-4xl font-serif text-4xl font-bold leading-[0.95] text-[#211D24] sm:text-5xl lg:text-6xl">
            Learning for life,
            <br className="hidden sm:block" />
            <span className="text-[#402344]">
              {" "}every day.
            </span>{" "}
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-[1.3] text-[#6D6875] sm:text-lg">
            At school, children learn by reading, trying things out, and sharing ideas. We make time for all of it every day.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {advantageData.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group flex flex-col rounded-2xl border border-[#EAE7ED] bg-white p-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#BFA5C4] hover:shadow-[0_12px_30px_rgba(64,35,68,0.07)] sm:p-5"
              >
                <div className="mb-2 flex items-center gap-3">
                  <Icon
                    size={30}
                    strokeWidth={1.9}
                    className="shrink-0 text-[#402344] transition-colors duration-300 group-hover:text-[#D58A26]"
                  />
                  <h3 className="font-serif text-lg font-bold leading-[1.15] text-[#25202A] xl:text-xl">
                    {item.title}
                  </h3>
                </div>
                <p className="line-clamp-3 text-sm leading-[1.35] text-[#777280] sm:text-base">
                  {item.description}
                </p>
                <div className="mt-auto flex justify-end pt-2">
                  {/* <CircleCheck
                    size={21}
                    strokeWidth={1.8}
                    className="text-[#402344] transition-colors duration-300 group-hover:text-[#D58A26]"
                  /> */}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function Hero() {
  return (
    <>
      <HeroAdmissionSection />
      <RadianceAdvantage />
      <AcademicPathway />
      <StudentShine />
      <FAQ />
    </>
  );
}
