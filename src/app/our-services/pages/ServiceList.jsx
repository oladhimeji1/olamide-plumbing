import React from "react";

const serviceHighlights = [
  {
    id: 1,
    tag: "Residential Plumbing",
    title: "Pipeline Installation",
    description:
      "We install and upgrade water supply and waste pipelines for new builds, renovations, and existing properties that need a more reliable plumbing system.",
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 2,
    tag: "Water Systems",
    title: "Tank and Pump Connection",
    description:
      "From borehole pump setups to overhead tank connections, we ensure smooth water flow, stable pressure, and safe fittings for homes and businesses.",
    image:
      "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 3,
    tag: "Repair and Upgrades",
    title: "Repiping and Leak Repairs",
    description:
      "We trace hidden leaks, replace damaged sections, and carry out full repiping work to restore efficiency and prevent long-term water damage.",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=400&auto=format&fit=crop",
  },
];

export default function ServiceList() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 sm:mb-24 max-w-3xl mx-auto">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-4 block">
            PREMIUM QUALITY
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
            Plumbing services built for comfort and peace of mind
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 md:gap-12 lg:gap-8">
          {serviceHighlights.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-full overflow-hidden mb-8 relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>

              <span className="text-xs font-semibold text-slate-400 tracking-wide mb-2 block">
                {item.tag}
              </span>

              <h3 className="text-2xl font-bold text-slate-900 tracking-tight mb-4 group-hover:text-[#116A7B] transition-colors">
                {item.title}
              </h3>

              <p className="text-sm text-slate-400 leading-relaxed max-w-xs mb-8">
                {item.description}
              </p>

              <button className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-900 group-hover:bg-[#116A7B] group-hover:border-[#116A7B] group-hover:text-white transition-all duration-300">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
