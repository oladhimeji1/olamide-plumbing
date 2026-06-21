"use client";
import React, { useRef } from "react";

const testimonials = [
  {
    id: 1,
    name: "Chidi Okafor",
    location: "Gwarinpa, Abuja",
    text: "We had been dealing with low water pressure and leaking pipes for months. Olamide Plumbing replaced the old pipes in our house and everything has been working perfectly since then. They also cleaned up properly after the job.",
    rating: 5,
  },
  {
    id: 2,
    name: "Tunde Alao",
    location: "Kubwa, Abuja",
    text: "They installed our borehole pumping system and overhead water tanks. The team explained everything clearly and completed the work within the agreed time. I was really impressed with their professionalism.",
    rating: 5,
  },
  {
    id: 3,
    name: "Amara Nwachukwu",
    location: "Wuse 2, Abuja",
    text: "The water in our building used to come out brown, especially in the mornings. They installed a filtration system for us, and the difference was immediate. The water is now clean and clear.",
    rating: 5,
  },
  {
    id: 4,
    name: "Olumide Awosika",
    location: "Lokogoma, Abuja",
    text: "I had a hidden leak in one of the bathrooms that was damaging the wall. They found the exact problem without breaking everything apart and fixed it the same day. Their charges were also reasonable.",
    rating: 5,
  },
  {
    id: 5,
    name: "Blessing Effiong",
    location: "Jabi, Abuja",
    text: "A pipe burst in my kitchen late at night and water was spreading everywhere. I called them, and they responded faster than I expected. They stopped the leak and made sure everything was safe before leaving.",
    rating: 5,
  },
  {
    id: 6,
    name: "Musa Bello",
    location: "Maitama, Abuja",
    text: "We use their team for regular plumbing maintenance across our business locations in Abuja. They are always punctual, respectful, and consistent with the quality of their work.",
    rating: 5,
  },
  {
    id: 7,
    name: "Halima Sani",
    location: "Asokoro, Abuja",
    text: "We called them for recurring drainage problems in our compound, and they fixed the issue properly instead of giving us a temporary patch. Since then everything has been flowing well.",
    rating: 5,
  },
  {
    id: 8,
    name: "Ifeanyi Eze",
    location: "Utako, Abuja",
    text: "They handled the plumbing for our renovation project with a lot of care and attention to detail. The finishes were neat, and the water system has been reliable since installation.",
    rating: 5,
  },
  {
    id: 9,
    name: "Ngozi Daniel",
    location: "Life Camp, Abuja",
    text: "I appreciated how quickly they diagnosed the source of our water leak. The team explained the repair clearly, worked neatly, and finished the job the same day.",
    rating: 5,
  },
  {
    id: 10,
    name: "Samuel Adeyemi",
    location: "Mabushi, Abuja",
    text: "We needed urgent help with a faulty pump system, and they responded fast. Their technicians were professional, respectful, and got everything working again without delay.",
    rating: 5,
  },
];

export default function ClientsTestimonials() {
  const scrollContainerRef = useRef(null);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollAmount = clientWidth * 0.75;

      scrollContainerRef.current.scrollTo({
        left:
          direction === "left"
            ? scrollLeft - scrollAmount
            : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="bg-[#F4F7F6] py-20 sm:py-28 overflow-hidden w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4 block">
              PEOPLE SAY ABOUT US
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight">
              Clients' testimonials
            </h2>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <button
              onClick={() => scroll("left")}
              className="w-12 h-12 rounded-full border border-slate-300 flex items-center justify-center text-slate-900 hover:bg-[#116A7B] hover:border-[#116A7B] hover:text-white transition-all duration-300"
              aria-label="Scroll left"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-12 h-12 rounded-full border border-slate-300 flex items-center justify-center text-slate-900 hover:bg-[#116A7B] hover:border-[#116A7B] hover:text-white transition-all duration-300"
              aria-label="Scroll right"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        className="w-full overflow-x-auto no-scrollbar flex snap-x snap-mandatory scroll-smooth px-4 sm:px-[max(2rem,calc((100vw-80rem)/2))] gap-6 pb-8"
        style={{ scrollbarWidth: "none" }}
      >
        {testimonials.map((item) => (
          <div
            key={item.id}
            className="bg-white p-8 sm:p-12 border border-slate-200/40 rounded-none flex flex-col justify-between min-h-[320px] h-full w-[85vw] sm:w-[45vw] lg:w-[30vw] shrink-0 snap-start"
          >
            <div>
              <div className="flex items-center space-x-1 mb-6 text-[#FFC107]">
                {[...Array(item.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-8">
                "{item.text}"
              </p>
            </div>

            <div>
              <h4 className="text-base font-bold text-slate-900 tracking-tight">
                {item.name}
              </h4>
              <p className="text-xs font-semibold text-slate-400 tracking-wide mt-1">
                {item.location}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
