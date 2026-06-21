"use client";
import React, { useRef } from "react";

const projects = [
  {
    id: 1,
    alt: "Plumbing specialist holding adjustment channel locks",
    src: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    alt: "Heavy duty red pipe wrench tool close up setup",
    src: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    alt: "Modern kitchen faucet tap system installation repair",
    src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 4,
    alt: "Copper pipe soldering connections pressure testing line",
    src: "https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 5,
    alt: "Water filtration filtration system household unit pipeline",
    src: "https://images.unsplash.com/photo-1694875119129-d79757ef3780?auto=format&fit=crop&q=80&w=800",
  },
];

export default function ProjectsSlider() {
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
    <section className=" py-16 sm:py-24 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3 block">
              Work Examples
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">
              Our projects
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end gap-6 lg:max-w-2xl flex-grow justify-end">
            <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-xl">
              Explore our recent commercial installations and residential
              diagnostic repairs across Abuja. From robust borehole systems to
              flawless structural pipeline setups, we execute every development
              layer with clinical engineering precision.
            </p>

            <div className="flex space-x-3 shrink-0 self-end lg:self-auto">
              <button
                onClick={() => scroll("left")}
                className="w-12 h-12 rounded-full border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-white hover:border-slate-900 transition duration-200 focus:outline-none"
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
                    strokeWidth="2"
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
              </button>
              <button
                onClick={() => scroll("right")}
                className="w-12 h-12 rounded-full border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-white hover:border-slate-900 transition duration-200 focus:outline-none"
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
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l7-7m-7 7H3"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div
          ref={scrollContainerRef}
          className="flex space-x-6 overflow-x-auto scrollbar-none snap-x snap-mandatory touch-pan-x pb-4"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {projects.map((project) => (
            <div
              key={project.id}
              className="w-[85vw] sm:w-[45vw] lg:w-[32vw] shrink-0 snap-start aspect-[4/3] bg-slate-200 overflow-hidden"
            >
              <img
                src={project.src}
                alt={project.alt}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
