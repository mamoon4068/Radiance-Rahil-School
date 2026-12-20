
import React, { useEffect, useRef } from "react";
import {
  MessageCircle,
  Users,
  Headphones,
  MapPin,
  Phone,
  Mail,
  Clock3,
  ArrowRight,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Background image from Cloudinary
const contactBg = import.meta.env.VITE_CONTACT_HERO_IMAGE;

// Hero section information
const contactItems = [
  {
    icon: MessageCircle,
    title: "Get Information",
    text: "About Our School",
  },
  {
    icon: Users,
    title: "Connect With Us",
    text: "For Admissions",
  },
  {
    icon: Headphones,
    title: "Academic Support",
    text: "We're Here to Help",
  },
  {
    icon: MapPin,
    title: "Visit Our Campus",
    text: "See the Difference",
  },
];

// School contact details
// Add correct phone, email and office timings
const school = {
  phone1: "+91 7835899123",

  email: "radiancerahiinstitution@gmail.com",
  address: "Simri Bakhtiyarpur, Saharsa, Bihar, India",
  city: "Saharsa, Bihar - 852127",
  mondayToSaturday: "8:00 AM - 7:00 PM",
  sunday: "9:00 AM - 1:00 PM",
};

const Contact = () => {
  const sectionRef = useRef(null);

  // GSAP animation for contact cards
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)")
        .matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-info-card",
        {
          opacity: 0.85,
          y: 15,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.52,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const mapLink =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "Radiance Rahil International School, " +
      school.address + ", " + school.city
    );

  const cardStyle =
    "contact-info-card flex items-start gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 transition-shadow duration-300 hover:shadow-md";

  return (
    <main className="w-full">

      {/* ===================================
          SECTION 1 - CONTACT HERO
      ==================================== */}

      <section className="relative w-full overflow-hidden bg-[#F2A900]">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url("${contactBg || ""}")`,
          }}
        />

        {/* Background Overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-[#FFE59D]/40 via-[#FFF3D1]/40 to-[#003D33]/56" />

        {/* Main Content */}
        <div className="min-h-64 sm:min-h-60 lg:min-h-86 relative z-10 mx-auto flex max-w-7xl flex-col justify-center px-4 py-2 sm:px-8 lg:px-14 lg:py-5">

          {/* Small Heading */}
          <p className="leading-[1.35] mb-1 text-xs font-bold uppercase tracking-[5px] text-[#F2A900] lg:mb-2 lg:text-sm">
            Contact Us
          </p>

          {/* Main Heading */}
          <h1 className="max-w-4xl font-serif text-[26px] font-bold leading-[1.12] text-white sm:text-[32px] md:text-4xl lg:text-6xl">
            We Are Always
            <span className="block text-[#F2A900]">
              Here for You
            </span>
          </h1>

          {/* Paragraph */}
          <p className="mt-1 max-w-3xl text-sm leading-[1.35] text-white/95 sm:text-base lg:mt-3 lg:text-lg">
            Have a question? Need guidance? We are just a
            message away.
            <span className="block">
              Let's build a brighter future together.
            </span>
          </p>

          {/* Hero Contact Items */}
          <div className="mt-2 grid grid-cols-2 gap-x-2 gap-y-1 sm:gap-x-3 lg:mt-5 lg:grid-cols-4 lg:gap-y-3">

            {contactItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="flex items-center gap-1.5 sm:gap-3 sm:border-l sm:border-white/25 sm:pl-4"
                >

                  {/* Icon */}
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-[#F2A900] text-white sm:size-9 lg:size-11">
                    <Icon size={21} strokeWidth={1.8} className="max-sm:size-4" />
                  </div>

                  {/* Text */}
                  <div>
                    <h3 className="leading-[1.15] text-xs font-bold text-white sm:text-sm">
                      {item.title}
                    </h3>

                    <p className="mt-0.5 text-[11px] leading-4 text-white/80 lg:mt-1 sm:text-xs">
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </section>


      {/* ===================================
          SECTION 2 - CONTACT INFORMATION
      ==================================== */}

      <section
        ref={sectionRef}
        className="w-full bg-[#F7FAFB] px-5 py-5 sm:px-8 lg:px-10 lg:py-7"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">

          {/* Card 1 - Call Us */}
          <div className={cardStyle}>

            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#075B4B] text-white">
              <Phone size={25} strokeWidth={1.8} />
            </div>

            <div className="min-w-0">
              <h3 className="leading-[1.15] mb-1 text-xl font-semibold text-[#102C50]">
                Call Us
              </h3>

              {school.phone1 ? (
                <>
                  <a
                    href={`tel:${school.phone1.replace(/\s/g, "")}`}
                    className="block text-[15px] leading-6 text-[#27384C] hover:underline"
                  >
                    {school.phone1}
                  </a>

                  {school.phone2 && (
                    <a
                      href={`tel:${school.phone2.replace(/\s/g, "")}`}
                      className="block text-[15px] leading-6 text-[#27384C] hover:underline"
                    >
                      {school.phone2}
                    </a>
                  )}
                </>
              ) : (
                <p className="text-sm leading-[1.35] text-[#64748B]">
                  School phone number will be added here.
                </p>
              )}

              <p className="mt-2 text-sm leading-[1.35] text-[#64748B]">
                For admissions and school enquiries.
              </p>
            </div>
          </div>


          {/* Card 2 - Email Us */}
          <div className={cardStyle}>

            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#1675D1] text-white">
              <Mail size={25} strokeWidth={1.8} />
            </div>

            <div className="min-w-0">
              <h3 className="leading-[1.15] mb-1 text-xl font-semibold text-[#102C50]">
                Email Us
              </h3>

              {school.email ? (
                <a
                  href={`mailto:${school.email}`}
                  className="block break-all text-[15px] leading-6 text-[#27384C] hover:underline"
                >
                  {school.email}
                </a>
              ) : (
                <p className="text-sm leading-[1.35] text-[#64748B]">
                  School email address will be added here.
                </p>
              )}

              <p className="mt-2 text-sm leading-[1.35] text-[#64748B]">
                We usually respond
                within 24 hours.
              </p>
            </div>
          </div>


          {/* Card 3 - Visit Us */}
          <div className={cardStyle}>

            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#E83E58] text-white">
              <MapPin size={25} strokeWidth={1.8} />
            </div>

            <div className="min-w-0">
              <h3 className="leading-[1.15] mb-1 text-xl font-semibold text-[#102C50]">
                Visit Us
              </h3>

              <p className="text-[15px] leading-[1.35] text-[#27384C]">
                {school.address}
                <br />
                {school.city}
              </p>

              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#1261B3] hover:underline"
              >
                Get Directions
                <ArrowRight size={17} />
              </a>
            </div>
          </div>


          {/* Card 4 - Our Timings */}
          <div className={cardStyle}>

            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#6D28D9] text-white">
              <Clock3 size={25} strokeWidth={1.8} />
            </div>

            <div className="min-w-0">
              <h3 className="leading-[1.15] mb-1 text-xl font-semibold text-[#102C50]">
                Our Timings
              </h3>

              <p className="leading-[1.35] text-[15px] text-[#27384C]">
                Monday - Saturday
              </p>

              <p className="leading-[1.35] mt-1 text-sm font-semibold text-[#102C50]">
                {school.mondayToSaturday ||
                  "Hours to be confirmed"}
              </p>

              <p className="leading-[1.35] mt-2 text-[15px] text-[#27384C]">
                Sunday
              </p>

              <p className="leading-[1.35] mt-1 text-sm font-semibold text-[#102C50]">
                {school.sunday ||
                  "Hours to be confirmed"}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ===================================
          SECTION 3 - CONTACT FORM
      ==================================== */}
      <ContactFormSection />

      {/* ===================================
          SECTION 4 - GOOGLE MAP
      ==================================== */}
      <ContactMapSection />

    </main>
  );
};

export default Contact;

// ===================================
// SECTION 3 - CONTACT FORM
// ===================================
function ContactFormSection() {
  const formSectionRef = useRef(null);
  const [formData, setFormData] = React.useState({
    name: "",
    phone: "",
    email: "",
    enquiry: "Admission enquiry",
    message: "",
  });
  const [sending, setSending] = React.useState(false);
  const [feedback, setFeedback] = React.useState("");
  const [feedbackType, setFeedbackType] = React.useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".new-contact-form-reveal",
        { opacity: 0.85, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.56,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: formSectionRef.current,
            start: "top bottom",
            once: true,
          },
        }
      );
    }, formSectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;

    const phone = formData.phone.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setFeedbackType("error");
      setFeedback("Please enter a valid 10-digit mobile number.");
      return;
    }

    const messageData = {
      name: formData.name.trim(),
      phone,
      email: formData.email.trim(),
      subject: formData.enquiry,
      message: formData.message.trim(),
    };

    // Optional backend API URL from your Client/.env file
    const apiUrl = import.meta.env.VITE_CONTACT_API_URL;

    // No backend yet? Open the visitor's email app instead.
    if (!apiUrl) {
      const subject = encodeURIComponent(
        `School enquiry: ${messageData.subject}`
      );
      const body = encodeURIComponent(
        `Name: ${messageData.name}\nPhone: ${messageData.phone}\nEmail: ${messageData.email || "Not provided"}\nEnquiry: ${messageData.subject}\n\n${messageData.message}`
      );

      setFeedbackType("info");
      setFeedback(
        "Your email app should open. Please press Send there to complete your enquiry."
      );
      window.location.href = `mailto:${school.email}?subject=${subject}&body=${body}`;
      return;
    }

    setSending(true);
    setFeedback("");
    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(messageData),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.message || "Unable to send your message.");
      }

      setFeedbackType("success");
      setFeedback("Thank you! Your message has been received.");
      setFormData({
        name: "",
        phone: "",
        email: "",
        enquiry: "Admission enquiry",
        message: "",
      });
    } catch (error) {
      setFeedbackType("error");
      setFeedback(error.message || "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-[#DDE5E8] bg-white px-4 py-2 text-[15px] text-[#102C50] outline-none transition-colors focus:border-[#D9A027] focus:ring-2 focus:ring-[#F2A900]/15";
  const labelClass = "mb-1 block text-sm font-medium text-[#102C50]";

  return (
    <section
      ref={formSectionRef}
      className="bg-white px-5 py-5 sm:px-8 lg:px-10 lg:py-7"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Friendly introduction */}
        <div className="new-contact-form-reveal lg:pt-8">
          <p className="leading-[1.35] mb-3 text-sm font-semibold text-[#A67500]">
            Send us a message
          </p>
          <h2 className="max-w-lg text-3xl font-bold leading-[1.08] text-[#102C50] sm:text-4xl">
            Have a question? We're here to help.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-[1.35] text-[#526575]">
            Want to know more about admissions, classes or school activities?
            Fill in the form and tell us what you need. We'd be happy to hear
            from you.
          </p>

          <div className="mt-8 border-l-4 border-[#F2A900] pl-4">
            <p className="leading-[1.35] text-sm font-medium text-[#102C50]">
              Prefer to talk to someone?
            </p>
            <a
              href={`tel:${school.phone1.replace(/\s/g, "")}`}
              className="mt-1 inline-block text-base font-semibold text-[#075B4B] hover:underline"
            >
              {school.phone1}
            </a>
            <p className="mt-2 text-sm leading-[1.35] text-[#64748B]">
              You can also call the school during office hours.
            </p>
          </div>
        </div>

        {/* Enquiry form */}
        <div id="contact-form" tabIndex={-1} aria-labelledby="contact-form-title" className="new-contact-form-reveal scroll-mt-28 rounded-2xl border border-[#E1E7EB] bg-[#FAFCFD] px-5 py-4 sm:px-8 sm:py-5">
          <h3 id="contact-form-title" className="leading-[1.15] text-xl font-semibold text-[#102C50]">
            Write to our school
          </h3>
          <p className="leading-[1.35] mb-4 mt-1 text-sm text-[#64748B]">
            Fields marked * are required.
          </p>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid gap-x-5 gap-y-3 sm:grid-cols-2">
              <div>
                <label htmlFor="school-contact-name" className={labelClass}>
                  Your name *
                </label>
                <input
                  id="school-contact-name"
                  className={inputClass}
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  maxLength={100}
                  required
                />
              </div>
              <div>
                <label htmlFor="school-contact-phone" className={labelClass}>
                  Phone number *
                </label>
                <input
                  id="school-contact-phone"
                  className={inputClass}
                  type="tel"
                  name="phone"
                  placeholder="10-digit mobile number"
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  inputMode="numeric"
                  pattern="[6-9][0-9]{9}"
                  maxLength={10}
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="school-contact-email" className={labelClass}>
                Email address (optional)
              </label>
              <input
                id="school-contact-email"
                className={inputClass}
                type="email"
                name="email"
                placeholder="yourname@example.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                maxLength={254}
              />
            </div>

            <div>
              <label htmlFor="school-contact-enquiry" className={labelClass}>
                What would you like to know?
              </label>
              <select
                id="school-contact-enquiry"
                name="enquiry"
                value={formData.enquiry}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Admission enquiry">Admissions</option>
                <option value="School fees">School fees</option>
                <option value="Classes and curriculum">Classes and curriculum</option>
                <option value="Campus visit">Campus visit</option>
                <option value="Other question">Something else</option>
              </select>
            </div>

            <div>
              <label htmlFor="school-contact-message" className={labelClass}>
                Your message *
              </label>
              <textarea
                id="school-contact-message"
                className={`${inputClass} min-h-20 resize-y`}
                name="message"
                placeholder="Tell us how we can help..."
                value={formData.message}
                onChange={handleChange}
                maxLength={2000}
                rows={3}
                required
              />
            </div>

            {feedback && (
              <p
                role={feedbackType === "error" ? "alert" : "status"}
                aria-live="polite"
                className={`rounded-lg border p-3 text-sm leading-[1.35] ${
                  feedbackType === "error"
                    ? "border-red-200 bg-red-50 text-red-700"
                    : "border-[#D9E8DF] bg-[#EFF8F2] text-[#075B4B]"
                }`}
              >
                {feedback}
              </p>
            )}

            <button
              type="submit"
              disabled={sending}
              className="mx-auto flex h-10 w-fit items-center justify-center gap-1.5 rounded-lg bg-[#F2A900] px-4 text-xs sm:px-4 sm:text-[13px] font-semibold text-[#102C50] transition-colors hover:bg-[#E1A100] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sending ? "Sending..." : "Send Enquiry"}
              {!sending && <ArrowRight size={16} />}
            </button>
            <p className="text-center text-xs leading-[1.35] text-[#708090]">
              We'll use your details only to reply to your enquiry.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

// ===================================
// SECTION 4 - SCHOOL LOCATION MAP
// ===================================
function ContactMapSection() {
  const mapSectionRef = useRef(null);
  const locationQuery = `Radiance Rahil International School, ${school.address}`;
  const mapEmbed =
    "https://www.google.com/maps?q=" +
    encodeURIComponent(locationQuery) +
    "&output=embed";
  const directionsUrl =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(locationQuery);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".new-contact-map-reveal",
        { opacity: 0.85, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.56,
          ease: "power2.out",
          scrollTrigger: {
            trigger: mapSectionRef.current,
            start: "top bottom",
            once: true,
          },
        }
      );
    }, mapSectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={mapSectionRef}
      id="school-location"
      className="bg-[#F7FAFB] px-5 pt-5 pb-4 sm:px-8 lg:px-10 lg:pt-7 lg:pb-5"
    >
      <div className="mx-auto max-w-7xl">
        <div className="new-contact-map-reveal mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="leading-[1.35] text-sm font-semibold text-[#A67500]">
              Our location
            </p>
            <h2 className="leading-[1.08] mt-3 text-3xl font-bold text-[#102C50] sm:text-4xl">
              Come and visit us
            </h2>
            <p className="mt-4 max-w-xl text-base leading-[1.35] text-[#526575]">
              We'd love to welcome you to our school. Use the map to find
              the area, and call us if you need directions.
            </p>
          </div>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-link inline-flex w-fit items-center gap-1.5 rounded-lg border border-[#C9D6DD] bg-white px-4 py-2 text-[13px] font-semibold text-[#102C50] transition-colors hover:border-[#F2A900]"
          >
            Get Directions <ArrowRight size={18} />
          </a>
        </div>

        <div className="new-contact-map-reveal overflow-hidden rounded-2xl border border-[#DDE5E9] bg-white">
          <iframe
            title="Map showing Radiance Rahil International School area"
            src={mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-80 w-full border-0 sm:h-105 lg:h-115"
          />
          <div className="flex flex-col gap-2 border-t border-[#E2E8F0] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div className="flex items-start gap-3">
              <MapPin size={22} className="mt-1 shrink-0 text-[#075B4B]" />
              <div>
                <h3 className="leading-[1.15] font-semibold text-[#102C50]">
                  Radiance Rahil International School
                </h3>
                <p className="mt-1 text-sm leading-[1.35] text-[#64748B]">
                  {school.address}
                </p>
              </div>
            </div>
            <a
              href={`tel:${school.phone1.replace(/\s/g, "")}`}
              className="mt-2 text-sm font-semibold text-[#075B4B] hover:underline sm:mt-0"
            >
              Call before visiting
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
