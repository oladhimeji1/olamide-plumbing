"use client";
import React, { useRef } from "react";

const works = [
  {
    id: 1,
    title: "We solve plumbing puzzles for you",
    category: "Precision Engineering",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Complete pipeline restoration",
    category: "Commercial Services",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Industrial borehole installation",
    category: "Water Systems",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Advanced leak detection matrix",
    category: "Diagnostic Inspection",
    image:
      "https://images.unsplash.com/photo-1542013936693-8848e5742383?q=80&w=800&auto=format&fit=crop",
  },
];

export default function WorkExamples() {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    if (sliderRef.current) {
      const { scrollLeft, clientWidth } = sliderRef.current;
      const scrollAmount = clientWidth * 0.75;
      sliderRef.current.scrollTo({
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-5">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-4 block">
              VARIOUS SERVICES
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight">
              Work examples
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl">
              From intricate leaks hidden behind structural walls to complex
              commercial piping networks, our experienced engineering team steps
              in with advanced diagnostics and precision craftsmanship to
              resolve your toughest challenges.
            </p>

            <div className="flex items-center space-x-3 shrink-0 self-end sm:self-auto">
              <button
                onClick={() => scroll("left")}
                className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-slate-900 hover:bg-[#116A7B] hover:border-[#116A7B] hover:text-white transition-all duration-300"
                aria-label="Previous template"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                onClick={() => scroll("right")}
                className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-slate-900 hover:bg-[#116A7B] hover:border-[#116A7B] hover:text-white transition-all duration-300"
                aria-label="Next template"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        ref={sliderRef}
        className="w-full overflow-x-auto no-scrollbar flex snap-x snap-mandatory scroll-smooth px-4 sm:px-[max(2rem,calc((100vw-80rem)/2))] gap-6 pb-4"
        style={{ scrollbarWidth: "none" }}
      >
        {works.map((item) => (
          <div
            key={item.id}
            className="relative w-[85vw] sm:w-[55vw] lg:w-[42vw] shrink-0 snap-start group overflow-hidden bg-white"
          >
            <div className="aspect-[4/3] w-full overflow-hidden relative">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            <div className="absolute bottom-0 left-0 bg-white p-6 sm:p-8 max-w-[85%] min-w-[260px] transform md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-500 ease-out z-10">
              <h3 className="text-lg sm:text-2xl font-bold text-slate-900 tracking-tight">
                {item.title}
              </h3>
              <p className="text-xs font-semibold text-slate-400 tracking-wide mt-1.5 uppercase">
                {item.category}
              </p>
            </div>

            <div className="absolute right-6 bottom-6 lg:right-8 lg:bottom-8 w-12 h-12 rounded-full bg-slate-950 flex items-center justify-center text-white opacity-0 md:group-hover:opacity-100 transform translate-y-4 md:group-hover:translate-y-0 transition-all duration-500 ease-out shadow-md z-10">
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
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
