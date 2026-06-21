"use client";
import React from "react";

export default function Services() {
  const servicesList = [
    {
      title: "Fitting",
      description:
        "Precision valve, faucet, and fixture installations to guarantee leak-free water flow across your entire home property.",
      svg: (
        <svg
          className="w-14 h-14 text-[#11487A]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 0-7.94 0l-.83.83z" />
          <path d="M10.14 13.86l-5.32 5.32a2.5 2.5 0 0 0 3.54 3.54l5.32-5.32" />
          <path d="M14.5 17.5l2.5 2.5" />
          <path d="M17.5 14.5l2.5 2.5" />
          <circle cx="11.5" cy="8.5" r="2.5" />
          <path d="M7 11.5L4 14.5" />
        </svg>
      ),
    },
    {
      title: "Repiping",
      description:
        "Complete replacement of degraded or broken lines with premium, modern piping systems to prevent pressure loss.",
      svg: (
        <svg
          className="w-14 h-14 text-[#11487A]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 10h18" />
          <path d="M3 14h18" />
          <path d="M6 7v10" />
          <path d="M18 7v10" />
          <path d="M12 14v2a2 2 0 0 1-2 2H8" />
          <path d="M12 10V7a3 3 0 0 1 3-3h2" />
          <circle cx="12" cy="20" r="1" fill="currentColor" />
        </svg>
      ),
    },
    {
      title: "Connection",
      description:
        "Seamless integration of main supply connections, heavy-duty appliances, and water treatment filtration networks.",
      svg: (
        <svg
          className="w-14 h-14 text-[#11487A]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 4H6a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
          <path d="M12 11v3" />
          <path d="M8 14h8v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-4z" />
          <path d="M10 6h4" />
        </svg>
      ),
    },
    {
      title: "Pipeline",
      description:
        "Comprehensive layout designs, strategic commercial maintenance, and heavy drainage routing solutions.",
      svg: (
        <svg
          className="w-14 h-14 text-[#11487A]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 6h5a3 3 0 0 1 3 3v6a3 3 0 0 0 3 3h9" />
          <path d="M2 10h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2" />
          <path d="M22 14h-3a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1h3" />
          <path d="M9 6v3" />
          <path d="M15 15v3" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-[#F4F7F6] py-20 sm:py-28 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 sm:mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 block">
            Our Services
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight">
            Expert Plumbing Services
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {servicesList.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 sm:p-10 flex flex-col items-center text-center transition-all duration-300 hover:scale-[1.02] border border-slate-100"
            >
              <div className="mb-6 flex items-center justify-center h-20 w-20">
                {service.svg}
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">
                {service.title}
              </h3>

              <p className="text-sm text-slate-500 leading-relaxed mb-8 flex-grow">
                {service.description}
              </p>

              <div className="flex space-x-1.5 justify-center items-center">
                <span className="w-1.5 h-1.5 bg-slate-200 rounded-full"></span>
                <span className="w-1.5 h-1.5 bg-slate-200 rounded-full"></span>
                <span className="w-1.5 h-1.5 bg-slate-200 rounded-full"></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
