import React from "react";
import Link from "next/link";

const serviceFeatures = [
  {
    id: 1,
    title: "Quality Guarantee",
    description:
      "Every pipeline assembly, repair, and structural installation comes with an ironclad warranty to ensure long-term stability.",
    icon: (
      <svg
        className="w-12 h-12 text-[#116A7B]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
    link: "/services",
  },
  {
    id: 2,
    title: "Expert Engineering",
    description:
      "Our certified technicians deploy advanced diagnostic instruments and precise workflows to build premium fluid setups.",
    icon: (
      <svg
        className="w-12 h-12 text-[#116A7B]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    link: "/services",
  },
  {
    id: 3,
    title: "24/7 Response",
    description:
      "Plumbing disasters don't wait. Our dispatch teams are primed round-the-clock to manage critical leaks and sudden bursts.",
    icon: (
      <svg
        className="w-12 h-12 text-[#116A7B]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    link: "/contact",
  },
];

export default function ServiceFeatures() {
  return (
    <section className="bg-[#F4F7F6] py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 md:gap-12 lg:gap-8">
          {serviceFeatures.map((feature) => (
            <div
              key={feature.id}
              className="flex flex-col items-center text-center group"
            >
              <div className="mb-6 flex items-center justify-center transform group-hover:scale-105 transition-transform duration-300">
                {feature.icon}
              </div>

              <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-4 group-hover:text-[#116A7B] transition-colors duration-200">
                {feature.title}
              </h3>

              <p className="text-sm text-slate-500 leading-relaxed max-w-xs mb-6">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
