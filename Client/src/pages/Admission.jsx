import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import schoolApi from "../services/schoolApi";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  BusFront,
  Check,
  ChevronDown,
  ClipboardList,
  MapPin,
  Phone,
  School,
  Send,
} from "lucide-react";
gsap.registerPlugin(ScrollTrigger);
// Radiance Rahil International School | Admissions
// One JSX file: React + Tailwind CSS + subtle GSAP animations.
const SCHOOL = {
  name: "Radiance Rahil International School",
  session: "2026–27",
  phone: "7835899123", // Confirm before publishing.
  location: "Ranibagh, Simri Bakhtiyarpur, Saharsa, Bihar",
  heroImage: import.meta.env.VITE_ADMISSION_HERO_IMAGE || "",
  transportImage: import.meta.env.VITE_ADMISSION_TRANSPORT || "",
};
const classes = [
  "Nursery", "LKG", "UKG", "Class 1", "Class 2", "Class 3",
  "Class 4", "Class 5", "Class 6", "Class 7", "Class 8",
];
const learningStages = [
  {
    name: "Pre-primary",
    grades: ["Nursery", "LKG", "UKG"],
    heading: "A gentle start to school",
    description: "For our youngest children, school begins with stories, games, conversation and play. These everyday activities help them make friends, express themselves and grow comfortable in the classroom.",
    focus: ["Listening and speaking", "Making friends", "Learning through play"],
  },
  {
    name: "Primary · Classes 1–5",
    grades: ["Class 1", "Class 2", "Class 3", "Class 4", "Class 5"],
    heading: "Getting the basics right",
    description: "In Classes 1 to 5, children build their reading, writing and maths skills. They also learn to ask questions, take part in discussions and work well with others.",
    focus: ["Reading and maths", "Class participation", "Hands-on activities"],
  },
  {
    name: "Middle · Classes 6–8",
    grades: ["Class 6", "Class 7", "Class 8"],
    heading: "Learning to think for themselves",
    description: "From Classes 6 to 8, lessons become more detailed. Students are encouraged to explain their ideas, solve problems and develop steady study habits.",
    focus: ["Clear understanding", "Problem-solving", "Independent learning"],
  },
];
const steps = [
  { no: "01", title: "Enquire", description: "Tell us which class you are interested in and how we can reach you." },
  { no: "02", title: "Speak with our team", description: "Ask about the age requirements, available seats, fees and school bus routes." },
  { no: "03", title: "Complete admission", description: "The school office will explain which documents to bring and how to complete admission." },
];
const documents = [
  { id: "age", name: "Child's birth certificate or age proof" },
  { id: "photos", name: "Recent passport-size photos of your child" },
  { id: "id", name: "Parent or guardian ID proof" },
  { id: "marksheet", name: "Previous school report card, if applicable" },
  { id: "tc", name: "Transfer certificate, if applicable" },
];
const faqs = [
  {
    question: "Which classes can I enquire about?",
    answer: "You can enquire about Nursery, LKG, UKG and Classes 1 to 8. Please speak with the school office to check whether seats are available in the class you need.",
  },
  {
    question: "How old should my child be?",
    answer: "The age requirement depends on the class and the rules for the admission year. Our school office can tell you the applicable age limit and cut-off date.",
  },
  {
    question: "Does the school bus come to my area?",
    answer: "Choose 'Yes' for school transport in the form below and tell us your village or a nearby landmark. The school office can check the route, pickup point, timings and charges.",
  },
  {
    question: "What documents will I need?",
    answer: "The list on this page is a useful starting point. The school office will confirm exactly which documents are needed for your child's class.",
  },
  {
    question: "Can we visit the school before deciding?",
    answer: "You can ask for a school visit by calling us or leaving a note in the enquiry form. Please confirm the day and time with the school office first.",
  },
];
const emptyForm = {
  parentName: "",
  childName: "",
  phone: "",
  email: "",
  grade: "Nursery",
  transport: "Not decided",
  pickupArea: "",
  message: "",
  consent: false,
};
const fieldClass =
  "mt-1.5 block w-full rounded-md border border-[#D8E0E6] bg-white px-3.5 py-3 text-[15px] text-[#102C50] outline-none transition-colors placeholder:text-slate-400 focus:border-[#08768A] focus:ring-2 focus:ring-[#08768A]/10";
function SectionHeading({ label, title, description }) {
  return (
    <div className="ad-reveal max-w-2xl">
      <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#08768A]">{label}</span>
      <h2 className="mt-3 text-[29px] font-bold leading-[1.15] tracking-tight text-[#102C50] sm:text-[36px]">
        {title}
      </h2>
      {description && <p className="mt-3 text-[15px] leading-[1.35] text-slate-600">{description}</p>}
    </div>
  );
}
function FormField({ label, htmlFor, required = false, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-semibold text-[#102C50]">
        {label}{required && <span className="ml-1 text-[#AF3F3F]">*</span>}
      </label>
      {children}
    </div>
  );
}
export default function Admissions() {
  const pageRef = useRef(null);
  const stageRef = useRef(null);
  const [selectedGrade, setSelectedGrade] = useState("Nursery");
  const [checkedDocs, setCheckedDocs] = useState({});
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState(emptyForm);
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });
  const activeStage = learningStages.find((stage) => stage.grades.includes(selectedGrade)) || learningStages[0];
  const checkedCount = documents.filter((item) => checkedDocs[item.id]).length;
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        ".ad-hero",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" }
      );
      gsap.utils.toArray(".ad-reveal").forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0.85, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.52,
            ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top bottom", once: true },
          }
        );
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);
  useEffect(() => {
    if (!stageRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(stageRef.current, { opacity: 0.5, y: 7 }, { opacity: 1, y: 0, duration: 0.25, ease: "power1.out" });
  }, [selectedGrade]);
  const scrollToForm = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("admission-enquiry")?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };
  const chooseGrade = (grade, scroll = false) => {
    setSelectedGrade(grade);
    setForm((prev) => ({ ...prev, grade }));
    if (scroll) scrollToForm();
  };
  const changeField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (feedback.message) setFeedback({ type: "", message: "" });
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;
    const phone = form.phone.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setFeedback({ type: "error", message: "Please enter a valid 10-digit mobile number." });
      return;
    }
    if (form.transport === "Yes" && !form.pickupArea.trim()) {
      setFeedback({ type: "error", message: "Please tell us the area where your child would need to be picked up." });
      return;
    }
    if (!form.consent) {
      setFeedback({ type: "error", message: "Please tick the consent box so the school can contact you." });
      return;
    }
    setSending(true);
    setFeedback({ type: "", message: "" });
    try {
      await schoolApi.post("/admission-enquiries", {
        parentName: form.parentName.trim(),
        studentName: form.childName.trim(),
        phoneNumber: phone,
        email: form.email.trim(),
        gradeRequired: form.grade,
        transport: form.transport,
        pickupArea: form.transport === "Yes" ? form.pickupArea.trim() : "",
        message: form.message.trim(),
        consent: true,
        source: "Admissions Page",
      });
      setFeedback({ type: "success", message: "Thank you for getting in touch. Your enquiry has been sent, and the school office can follow up with you." });
      setForm({ ...emptyForm, grade: selectedGrade });
    } catch (error) {
      setFeedback({ type: "error", message: error.message || "There was a connection problem. Please try again." });
    } finally {
      setSending(false);
    }
  };
  return (
    <main ref={pageRef} className="w-full overflow-x-clip bg-white font-sans text-[#102C50]">
      {/* HERO — clean layout, one real school photograph */}
      <section className="shadow-[inset_0_-1px_#E6ECEF] bg-[#FAFBFC]">
        <div className="page-hero mx-auto grid max-w-7xl items-center gap-2 px-5 py-2 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-3">
          <div>
            {/* <p className="ad-hero inline-flex items-center gap-2 text-sm font-semibold text-[#08768A]">
              <span className="h-0.5 w-7 " /> Admissions {SCHOOL.session}
            </p> */}
            <h1 className="ad-hero max-w-xl text-[26px] font-bold leading-[1.12] tracking-tight sm:text-[32px] lg:mt-2 lg:text-[clamp(40px,4vw,46px)]">
              A welcoming start for <span className="text-[#08768A]">every child.</span>
            </h1>
            <p className="ad-hero mt-2 max-w-lg text-sm leading-[1.35] text-slate-600 lg:mt-2 lg:text-base">
              Choosing a school is an important decision. At {SCHOOL.name}, families can enquire about Nursery to Class 8, our CBSE-oriented learning approach and school transport.
            </p>
            <div className="ad-hero mt-3 grid max-w-90 grid-cols-2 gap-2 text-center text-xs font-semibold sm:text-[13px] lg:mt-3">
              <button
                type="button"
                onClick={scrollToForm}
                className="text-sm inline-flex min-h-10 items-center justify-center gap-1 rounded-md bg-[#E9AA53] px-2 py-1 text-black transition-colors hover:bg-[#e5f4f7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d6e6e9]"
              >
                Enquire Now <ArrowRight size={14} className="hidden shrink-0 sm:block" />
              </button>
              <a href="#admission-classes" className="btn-link inline-flex min-h-10 items-center justify-center rounded-md border border-[#102C50] px-2 py-1 transition-colors hover:border-[#08768A] hover:text-[#08768A]">
                Explore classes
              </a>
            </div>
            <div className="ad-hero mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#E3E9ED] pt-2 text-xs text-slate-600 lg:mt-3 lg:gap-x-5 lg:gap-y-2 lg:pt-3 lg:text-sm">
              <span className="inline-flex items-center gap-2"><School size={16} className="text-[#08768A]" /> Nursery – Class 8</span>
              <span className="inline-flex items-center gap-2"><BusFront size={16} className="text-[#08768A]" /> School transport</span>
            </div>
          </div>
          <div className="ad-hero relative mx-auto w-full max-w-lg lg:max-w-none overflow-hidden rounded-md bg-[#DDE9EB] lg:min-h-0 lg:self-center lg:h-76">
            {SCHOOL.heroImage ? (
              <img
                src={SCHOOL.heroImage}
                alt="Learning activities at Radiance Rahil International School"
                className="block h-auto w-full lg:absolute lg:inset-0 lg:h-full lg:object-cover"
                fetchPriority="high"
              />
            ) : (
              <div className="flex min-h-40 flex-col lg:absolute lg:inset-0 items-center justify-center bg-[#E8EFF1] px-8 text-center">
                <School size={76} strokeWidth={1.1} className="text-[#08768A]" />
                <p className="leading-[1.35] mt-5 max-w-xs text-lg font-semibold text-[#102C50]">A place to feel at home and learn</p>
                <p className="mt-2 text-xs leading-[1.35] text-slate-500">A school photo will appear here when added.</p>
              </div>
            )}
            <div className="bg-[#102C50]/95 px-3 py-2 text-xs font-medium text-white sm:px-7 sm:text-sm lg:absolute lg:inset-x-0 lg:bottom-0 lg:py-4">
              Nursery, LKG, UKG &amp; Classes 1 to 8
            </div>
          </div>
        </div>
      </section>
      {/* CLASSES — usable selector, restrained editorial layout */}
      <section id="admission-classes" className="scroll-mt-28 px-5 py-6 sm:px-8 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            label="Learning at every stage"
            title="Choose your child's class"
            description="Select a class below for a quick look at what children learn at that stage. For details about the class you need, please speak with our school office."
          />
          <div className="mt-9 grid gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
            <div className="ad-reveal flex content-start flex-wrap gap-2.5" role="group" aria-label="Choose a class">
              {classes.map((grade) => (
                <button
                  key={grade}
                  type="button"
                  aria-pressed={selectedGrade === grade}
                  onClick={() => chooseGrade(grade)}
                  className={`min-w-23 rounded-md border px-3 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08768A] ${
                    selectedGrade === grade
                      ? "border-[#08768A] bg-[#08768A] text-white"
                      : "border-[#DCE4E9] bg-white text-[#102C50] hover:border-[#08768A]"
                  }`}
                >
                  {grade}
                </button>
              ))}
            </div>
            <article ref={stageRef} className="ad-reveal  bg-[#F6F9FA] p-6 sm:p-8      ">
              <p className="leading-[1.35] text-xs font-bold uppercase tracking-widest text-[#08768A]">{activeStage.name}</p>
              <h3 className="leading-[1.15] mt-2 text-2xl font-bold">{activeStage.heading}</h3>
              <p className="mt-3 text-sm leading-[1.35] text-slate-600">{activeStage.description}</p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3">
                {activeStage.focus.map((item) => (
                  <span key={item} className="inline-flex items-center gap-2 text-sm text-[#102C50]">
                    <Check size={16} className="text-[#08768A]" /> {item}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => chooseGrade(selectedGrade, true)}
                className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#08768A] hover:underline"
              >
                Enquire for {selectedGrade} <ArrowRight size={17} />
              </button>
            </article>
          </div>
        </div>
      </section>
      {/* ADMISSION STEPS */}
      <section className="bg-[#F7F9FA] px-5 py-6 sm:px-8 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            label="Admission process"
            title="How to get started"
            description="Start by sharing a few details about your child. Our school office can then explain what to do next."
          />
          <div className="mt-5 grid gap-y-4 md:grid-cols-3 md:gap-x-5">
            {steps.map((step) => (
              <div key={step.no} className="ad-reveal grid grid-cols-[auto_1fr] content-start items-baseline gap-x-2 gap-y-1">
                <span className="text-sm font-bold tabular-nums text-[#08768A]">{step.no}</span>
                <h3 className="leading-[1.15] text-lg font-bold md:text-base lg:text-xl">{step.title}</h3>
                <p className="col-start-2 text-sm leading-[1.35] text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* TRANSPORT */}
      <section id="admission-transport" className="px-5 py-6 sm:px-8 lg:px-10 lg:py-10">
        <div className="mx-auto grid max-w-7xl items-center gap-9 lg:grid-cols-2 lg:gap-14">
          <div className="ad-reveal relative min-h-70 overflow-hidden rounded-md bg-[#DFE9ED] sm:min-h-92.5">
            {SCHOOL.transportImage ? (
              <img src={SCHOOL.transportImage} alt="School transport" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#E8EFF1]">
                <BusFront size={80} strokeWidth={1.2} className="text-[#08768A]" />
                <span className="text-sm font-semibold text-[#102C50]">School transport enquiries</span>
              </div>
            )}
          </div>
          <div>
            <SectionHeading
              label="School transport"
              title="Need a school bus near your home?"
              description="If your child needs the school bus, tell us your village or a nearby landmark. The school office can check the route, pickup and drop-off times, and transport charges."
            />
            <div className="ad-reveal mt-6 space-y-3 text-sm text-[#102C50]">
              <p className="leading-[1.35] flex items-start gap-3"><Check size={18} className="mt-0.5 shrink-0 text-[#08768A]" /> Find out if your area is on a bus route</p>
              <p className="leading-[1.35] flex items-start gap-3"><Check size={18} className="mt-0.5 shrink-0 text-[#08768A]" /> Check pickup and drop-off times</p>
              <p className="leading-[1.35] flex items-start gap-3"><Check size={18} className="mt-0.5 shrink-0 text-[#08768A]" /> Ask about charges and safety arrangements</p>
            </div>
            <button
              type="button"
              onClick={() => { changeField("transport", "Yes"); scrollToForm(); }}
              className="ad-reveal mt-7 inline-flex items-center gap-1.5 rounded-md bg-[#102C50] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#08768A]"
            >
              Ask about school transport <ArrowRight size={17} />
            </button>
            <p className="leading-[1.35] mt-3 text-xs text-slate-500">Bus routes, timings and charges are confirmed by the school office.</p>
          </div>
        </div>
      </section>
      {/* CHECKLIST + FAQs */}
      <section className="bg-[#F7F9FA] px-5 py-6 sm:px-8 lg:px-10 lg:py-10">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              label="Before you visit"
              title="Documents to keep ready"
              description="You may be asked for the following documents. Please check with the school office before your visit, as the requirements can differ by class."
            />
            <div className="ad-reveal mt-7 divide-y divide-[#E1E7EA] border-y border-[#E1E7EA]">
              {documents.map((item) => (
                <label key={item.id} className="flex cursor-pointer items-center gap-3 py-4 text-sm text-[#102C50]">
                  <input
                    type="checkbox"
                    checked={!!checkedDocs[item.id]}
                    onChange={(event) => setCheckedDocs((prev) => ({ ...prev, [item.id]: event.target.checked }))}
                    className="h-4 w-4 shrink-0 accent-[#08768A]"
                  />
                  <span className={checkedDocs[item.id] ? "text-slate-500 line-through" : ""}>{item.name}</span>
                </label>
              ))}
            </div>
            <p className="leading-[1.35] mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#08768A]">
              <ClipboardList size={17} /> {checkedCount} of {documents.length} items checked
            </p>
          </div>
          <div>
            <SectionHeading
              label="Frequently asked questions"
              title="A few questions parents ask us"
            />
            <div className="ad-reveal mt-7 divide-y divide-[#E1E7EA] border-y border-[#E1E7EA]">
              {faqs.map((faq, index) => (
                <div key={faq.question}>
                  <h3 className="leading-[1.15]">
                    <button
                      type="button"
                      aria-expanded={openFaq === index}
                      aria-controls={`admission-faq-${index}`}
                      onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                      className="flex w-full items-center justify-between gap-2 py-3 text-left text-[13px] font-semibold text-[#102C50] hover:text-[#08768A]"
                    >
                      {faq.question}
                      <ChevronDown size={18} className={`shrink-0 transition-transform duration-200 ${openFaq === index ? "rotate-180" : ""}`} />
                    </button>
                  </h3>
                  <div id={`admission-faq-${index}`} hidden={openFaq !== index} className="pb-4 pr-6 text-sm leading-7 text-slate-600">
                    {faq.answer}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* ENQUIRY FORM — requires POST /api/admissions/enquiries backend */}
      <section id="admission-enquiry" className="scroll-mt-28 px-5 py-6 sm:px-8 lg:px-10 lg:py-10">
        <div className="mx-auto grid max-w-7xl overflow-hidden border border-[#DFE7EB] lg:grid-cols-[0.78fr_1.22fr]">
          <aside className="bg-[#102C50] p-7 text-white sm:p-10 lg:p-12">
            {/* <span className="text-xs font-bold uppercase tracking-widest text-[#F2A900]">Admission enquiry</span> */}
            <h2 className="mt-4 text-3xl font-bold leading-[1.08] sm:text-[38px]">Let's talk about your child's admission.</h2>
            <p className="mt-5 max-w-sm text-sm leading-[1.35] text-[#DFE9F0]">
              Tell us a little about your child and the class you're considering. The school office can then get in touch to answer your questions.
            </p>
            <div className="mt-9 space-y-5 border-t border-white/20 pt-7 text-sm">
              <a href={`tel:+91${SCHOOL.phone}`} className="flex items-center gap-3 hover:text-[#F2A900]">
                <Phone size={18} /> +91 {SCHOOL.phone}
              </a>
              <p className="leading-[1.35] flex items-start gap-3 text-[#DFE9F0]">
                <MapPin size={18} className="mt-0.5 shrink-0" /> {SCHOOL.location}
              </p>
            </div>
            <p className="mt-10 text-xs leading-[1.35] text-[#B8CAD5]">Sending this form does not reserve a seat or confirm admission.</p>
          </aside>
          <div className="bg-white p-6 sm:p-9 lg:p-11">
            <h3 className="leading-[1.15] text-2xl font-bold">Admission enquiry form</h3>
            <p className="leading-[1.35] mt-2 text-sm text-slate-600">Please fill in the required fields marked with *.</p>
            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField htmlFor="ad-parent" label="Parent / Guardian name" required>
                  <input id="ad-parent" required minLength={2} autoComplete="name" value={form.parentName} onChange={(e) => changeField("parentName", e.target.value)} placeholder="Your full name" className={fieldClass} />
                </FormField>
                <FormField htmlFor="ad-child" label="Child's name" required>
                  <input id="ad-child" required minLength={2} value={form.childName} onChange={(e) => changeField("childName", e.target.value)} placeholder="Child's full name" className={fieldClass} />
                </FormField>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField htmlFor="ad-phone" label="Mobile number" required>
                  <input id="ad-phone" required type="tel" autoComplete="tel" inputMode="numeric" maxLength={10} value={form.phone} onChange={(e) => changeField("phone", e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="10-digit mobile number" className={fieldClass} />
                </FormField>
                <FormField htmlFor="ad-email" label="Email (optional)">
                  <input id="ad-email" type="email" autoComplete="email" value={form.email} onChange={(e) => changeField("email", e.target.value)} placeholder="name@example.com" className={fieldClass} />
                </FormField>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField htmlFor="ad-grade" label="Applying for" required>
                  <select id="ad-grade" required value={form.grade} onChange={(e) => chooseGrade(e.target.value)} className={fieldClass}>
                    {classes.map((grade) => <option key={grade} value={grade}>{grade}</option>)}
                  </select>
                </FormField>
                <FormField htmlFor="ad-transport" label="Need school transport?" required>
                  <select id="ad-transport" required value={form.transport} onChange={(e) => changeField("transport", e.target.value)} className={fieldClass}>
                    <option value="Not decided">Not decided yet</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </FormField>
              </div>
              {form.transport === "Yes" && (
                <FormField htmlFor="ad-area" label="Pickup area / nearby landmark" required>
                  <input id="ad-area" required value={form.pickupArea} onChange={(e) => changeField("pickupArea", e.target.value)} placeholder="Your village or nearest landmark" className={fieldClass} />
                </FormField>
              )}
              <FormField htmlFor="ad-message" label="Any question? (optional)">
                <textarea id="ad-message" rows={3} maxLength={1000} value={form.message} onChange={(e) => changeField("message", e.target.value)} placeholder="You can ask about fees, a school visit or anything else..." className={`${fieldClass} resize-y`} />
              </FormField>
              <label className="flex cursor-pointer items-start gap-3 text-xs leading-6 text-slate-600">
                <input type="checkbox" required checked={form.consent} onChange={(e) => changeField("consent", e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#08768A]" />
                I agree that the school may contact me about my child's admission enquiry.
              </label>
              {feedback.message && (
                <p role="status" aria-live="polite" className={`border-l-[3px] px-4 py-3 text-sm leading-[1.35] ${feedback.type === "success" ? "border-[#08768A] bg-[#EFF8F6] text-[#075A54]" : "border-[#A64242] bg-[#FFF4F3] text-[#9A3535]"}`}>
                  {feedback.message}
                </p>
              )}
              <button type="submit" disabled={sending} className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[#E9AA53] px-4 py-2.5 text-[13px] font-semibold text-black transition-colors hover:bg-[#102C50] disabled:cursor-wait disabled:opacity-60 sm:w-auto">
                {sending ? "Submitting..." : "Send enquiry"} {!sending && <Send size={16} />}
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
