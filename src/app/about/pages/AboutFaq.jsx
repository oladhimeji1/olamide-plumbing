"use client";
import React, { useState } from "react";

const faqData = [
  {
    id: 1,
    question: "How much do you charge for a plumbing inspection visit?",
    answer:
      "Our standard inspection and diagnostic fee depends on your location within Lagos, Port Harcourt, or Abuja. This covers our engineering team tracking down the exact root cause of the issue using advanced equipment before presenting a transparent quote.",
  },
  {
    id: 2,
    question: "Do you offer a guarantee on your plumbing installations?",
    answer:
      "Yes, we back our craftsmanship with a solid structural guarantee. If any fitting, joint, or pipeline configuration we worked on experiences issues within the warranty window, our emergency service team will rectify it completely free of charge.",
  },
  {
    id: 3,
    question: "What brand and quality of materials do you use for repairs?",
    answer:
      "We source high-pressure PVC pipes, durable PPR fittings, and premium brass valves engineered to handle irregular water pressure and prevent damp walls or underground leaks over extended periods.",
  },
  {
    id: 4,
    question: "What kind of work warranties do you offer for borehole systems?",
    answer:
      "Our industrial borehole systems, deep well installations, and overhead water distribution grids come with comprehensive technical warranties covering pump performance, filtration integrity, and pressure management consistency.",
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState(null);

  const toggleFaq = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="bg-[#F4F7F6] py-20 sm:py-28 w-full overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 sm:mb-24 flex flex-col items-center">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-950">
            FAQs
          </h2>
          <svg
            className="w-4 h-4 text-slate-950 mt-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start mb-20 sm:mb-28">
          <div className="lg:col-span-6 relative w-full h-[380px] sm:h-[500px] hidden sm:block">
            <div className="absolute top-0 left-0 w-[47%] h-full overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600&auto=format&fit=crop"
                alt="Plumbing maintenance fixing a tap sink"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="absolute top-0 right-0 w-[47%] h-full overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=600&auto=format&fit=crop"
                alt="Plumbing technician in orange uniform holding a folder clipboard"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-6 w-full space-y-2">
            {faqData.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="border-b border-slate-200/80 last:border-none"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full py-6 flex items-center justify-between gap-4 text-left group transition-colors duration-300"
                  >
                    <span className="text-base sm:text-lg font-bold text-slate-900 tracking-tight group-hover:text-[#116A7B]">
                      {faq.question}
                    </span>
                    <span className="shrink-0 flex items-center justify-center w-6 h-6 text-slate-900">
                      <svg
                        className={`w-5 h-5 transform transition-transform duration-300 ${
                          isOpen ? "rotate-45 text-[#116A7B]" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 4v16m8-8H4"
                        />
                      </svg>
                    </span>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "max-h-[300px] opacity-100 pb-6"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-sm sm:text-base text-slate-500 leading-relaxed pr-6">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="border-t border-slate-200/60 pt-16 flex flex-col items-center justify-center text-center">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-slate-400 mb-3">
            Quality plumbing at competitive prices
          </p>
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950 tracking-tight leading-tight max-w-3xl">
            Our services will make your home comfortable and cozy
          </h3>
        </div>
      </div>
    </section>
  );
}
