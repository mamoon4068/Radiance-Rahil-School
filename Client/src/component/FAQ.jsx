
import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
import { Plus, Minus } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ============================================
// CLOUDINARY IMAGE
// ============================================

const schoolImage = import.meta.env.VITE_FAQ_IMAGE_URL;

// ============================================
// FAQ QUESTIONS & ANSWERS
// ============================================

const faqData = [
  {
    question: "What grades does Radiance offer?",
    answer:
      "Radiance Rahil International School focuses on providing quality education and strong academic foundations. For current classes, eligibility and seat availability, please contact the school admission office.",
  },
  {
    question: "What are the campus locations?",
    answer:
      "Radiance Rahil International School is associated with Saharsa, Bihar. For the complete campus address, directions and visiting hours, please contact the school office.",
  },
  {
    question: "What is the admission process?",
    answer:
      "Parents can begin by submitting an admission enquiry and contacting the school office. The admissions team can explain eligibility, required documents, available classes and the next steps.",
  },
  {
    question: "What safety measures are in place?",
    answer:
      "Student safety and well-being are important aspects of the school environment. Parents can contact the school administration for details about campus security, supervision and safety arrangements.",
  },
  {
    question: "What extracurricular activities are offered?",
    answer:
      "Our school activities focus on public speaking, daily assembly presentations, debates, sports, art and craft, cultural programmes, science exhibitions and personality development.",
  },
  {
    question: "Is transportation available?",
    answer:
      "Please contact the school office to confirm whether transportation is available for your area, along with the latest routes, pickup points and applicable charges.",
  },
  {
    question: "What makes Radiance unique?",
    answer:
      "Radiance emphasises confidence-building, communication, creative learning and personality development, alongside academic preparation and special guidance for JNV, BHU, Jamia and AMU entrance pathways.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const sectionRef = useRef(null);
  const answerRefs = useRef([]);

  // ============================================
  // GSAP SCROLL ANIMATION
  // ============================================

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".faq-heading", {
        y: 19,
        opacity: 0.85,
        duration: 0.56,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".faq-heading",
          start: "top bottom",
          once: true,
        },
      });

      gsap.from(".faq-image", {
        y: 22,
        opacity: 0.85,
        duration: 0.64,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".faq-image",
          start: "top bottom",
          once: true,
        },
      });

      gsap.from(".faq-item", {
        y: 14,
        opacity: 0.85,
        duration: 0.4,
        stagger: 0.06,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".faq-list",
          start: "top bottom",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // ============================================
  // GSAP ACCORDION ANIMATION
  // ============================================

  useEffect(() => {
    answerRefs.current.forEach((element, index) => {
      if (!element) return;

      const isOpen = activeIndex === index;

      gsap.to(element, {
        height: isOpen ? "auto" : 0,
        autoAlpha: isOpen ? 1 : 0,
        duration: 0.35,
        ease: "power2.inOut",
        overwrite: "auto",
        onComplete: () => {
          if (!isOpen) return;

          const list = element.closest(".faq-list");
          if (!list || list.scrollHeight <= list.clientHeight) return;

          const answer = element.getBoundingClientRect();
          const panel = list.getBoundingClientRect();
          if (answer.top < panel.top || answer.height > panel.height) {
            list.scrollTop += answer.top - panel.top;
          } else if (answer.bottom > panel.bottom) {
            list.scrollTop += answer.bottom - panel.bottom;
          }
        },
      });
    });
  }, [activeIndex]);

  const toggleFAQ = (index) => {
    setActiveIndex((current) =>
      current === index ? null : index
    );
  };

  return (
    <section
      ref={sectionRef}
      className="bg-[#FAF9FB] px-5 py-5 sm:px-8 lg:px-12 lg:py-7"
    >
      <div className="mx-auto max-w-7xl">

        {/* =====================================
            SECTION HEADING
        ===================================== */}

        <div className="faq-heading mb-12 text-center">

          <h2 className="font-serif text-3xl font-bold leading-[1.08] text-[#231E25] sm:text-4xl lg:text-5xl">
            Frequently Asked{" "}
            <span className="text-[#402344]">
              Questions
            </span>
          </h2>

          {/* Orange Underline */}
          {/* <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#D99237]" /> */}

        </div>

        {/* =====================================
            IMAGE + FAQ GRID
        ===================================== */}

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">

          {/* FAQ IMAGE */}

          <div className="faq-image overflow-hidden rounded-2xl bg-[#F0EAF2] shadow-[0_10px_35px_rgba(50,25,60,0.09)]">

            {schoolImage ? (
              <img
                src={schoolImage}
                alt="Radiance Rahil International School academic activities"
                loading="lazy"
                className="h-full w-full object-cover object-[80%_50%] sm:h-112.5 lg:h-147.5"
              />
            ) : (
              <div className="flex h-87.5 items-center justify-center px-6 text-center text-sm text-[#68546B] sm:h-112.5 lg:h-147.5">
                Upload the academic photo to Cloudinary and add its Secure URL to Client/.env
              </div>
            )}

          </div>

          {/* =====================================
              FAQ ACCORDION
          ===================================== */}

          <div className="faq-list space-y-4 lg:h-147.5 lg:space-y-3 lg:overflow-y-auto lg:[scrollbar-width:none] lg:[&::-webkit-scrollbar]:hidden">

            {faqData.map((item, index) => {
              const isOpen = activeIndex === index;

              return (
                <div
                  key={index}
                  className={`faq-item overflow-hidden rounded-xl border bg-white transition-colors duration-300 ${
                    isOpen
                      ? "border-[#D9C6DE] shadow-[0_6px_20px_rgba(64,35,68,0.05)]"
                      : "border-[#EEEAF0] hover:border-[#D8C9DC]"
                  }`}
                >

                  {/* QUESTION BUTTON */}

                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    className="text-sm flex w-full items-center justify-between gap-3 px-4 py-4 text-left sm:px-5 lg:py-3"
                  >

                    <span
                      className={`text-sm font-semibold leading-5 sm:text-base ${
                        isOpen
                          ? "text-[#402344]"
                          : "text-[#29242D]"
                      }`}
                    >
                      {item.question}
                    </span>

                    {/* Plus / Minus Icon */}

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                        isOpen
                          ? "bg-[#402344] text-white"
                          : "bg-[#F6F4F7] text-[#402344]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus size={19} strokeWidth={2} />
                      ) : (
                        <Plus size={19} strokeWidth={2} />
                      )}
                    </span>
                  </button>

                  {/* ANSWER WITH GSAP */}

                  <div
                    id={`faq-answer-${index}`}
                    ref={(el) => {
                      answerRefs.current[index] = el;
                    }}
                    aria-hidden={!isOpen}
                    className="invisible h-0 overflow-hidden opacity-0"
                  >
                    <div className="border-t border-[#F0EBF2] px-6 pb-6 pt-4 sm:px-7">
                      <p className="text-sm leading-[1.35] text-[#777280] sm:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </div>

                </div>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
