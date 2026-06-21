"use client";
import React, { useState, useEffect } from "react";

const testimonials = [
  {
    quote:
      "We had been dealing with low water pressure and leaking pipes for months. Olamide Plumbing replaced the old pipes in our house and everything has been working perfectly since then. They also cleaned up properly after the job.",
    name: "Chidi Okafor",
    location: "Gwarinpa, Abuja",
  },
  {
    quote:
      "They installed our borehole pumping system and overhead water tanks. The team explained everything clearly and completed the work within the agreed time. I was really impressed with their professionalism.",
    name: "Tunde Alao",
    location: "Kubwa, Abuja",
  },
  {
    quote:
      "The water in our building used to come out brown, especially in the mornings. They installed a filtration system for us, and the difference was immediate. The water is now clean and clear.",
    name: "Amara Nwachukwu",
    location: "Wuse 2, Abuja",
  },
  {
    quote:
      "I had a hidden leak in one of the bathrooms that was damaging the wall. They found the exact problem without breaking everything apart and fixed it the same day. Their charges were also reasonable.",
    name: "Olumide Awosika",
    location: "Lokogoma, Abuja",
  },
  {
    quote:
      "A pipe burst in my kitchen late at night and water was spreading everywhere. I called them, and they responded faster than I expected. They stopped the leak and made sure everything was safe before leaving.",
    name: "Blessing Effiong",
    location: "Jabi, Abuja",
  },
  {
    quote:
      "We use their team for regular plumbing maintenance across our business locations in Abuja. They are always punctual, respectful, and consistent with the quality of their work.",
    name: "Musa Bello",
    location: "Maitama, Abuja",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 8000);

    return () => clearInterval(timer);
  }, []);

  const currentTestimonials = Array.from({ length: 3 }, (_, offset) => {
    const testimonialIndex = (activeIndex + offset) % testimonials.length;
    return testimonials[testimonialIndex];
  });

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 sm:mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 block">
            TESTIMONIALS
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight">
            Feedback from our clients
          </h2>
        </div>

        <div className="relative w-full min-h-150 md:min-h-100 lg:min-h-87.5 overflow-hidden">
          <div
            key={activeIndex}
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 w-full animate-in fade-in slide-in-from-right-4 duration-700"
          >
            {currentTestimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-[#F4F7F6] p-5 sm:p-5 w-full flex flex-col justify-between rounded-2xl"
              >
                <div className="w-full">
                  <div className="text-[#116A7B] mb-6">
                    <svg
                      className="w-10 h-10"
                      fill="currentColor"
                      viewBox="0 0 32 32"
                    >
                      <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H6c0-2.2 1.8-4 4-4V8zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-8c0-2.2 1.8-4 4-4V8z" />
                    </svg>
                  </div>
                  <p className="text-base sm:text-lg text-slate-700 font-bold leading-relaxed mb-8">
                    "{testimonial.quote}"
                  </p>
                </div>

                <div className="flex items-center space-x-4 mt-auto pt-4 border-t border-slate-200/40">
                  <div>
                    <h4 className="text-base font-bold text-slate-900 tracking-tight">
                      {testimonial.name}
                    </h4>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center space-x-2.5 mt-12 sm:mt-16">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? "bg-[#116A7B] scale-110"
                  : "bg-slate-200 hover:bg-slate-300"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
