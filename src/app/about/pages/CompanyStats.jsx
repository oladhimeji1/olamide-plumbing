"use client";
import React from "react";
import CountUp from "react-countup";

const statsData = [
  {
    id: 1,
    title: "Business Served",
    value: 20,
    suffix: "+",
  },
  {
    id: 2,
    title: "Happy Clients",
    value: 200,
    suffix: "",
  },
  {
    id: 3,
    title: "Years",
    value: 15,
    suffix: "+",
  },
  {
    id: 4,
    title: "Projects",
    value: 256,
    suffix: "",
  },
];

export default function CompanyStats() {
  return (
    <section className="bg-[#F4F7F6] py-16 sm:py-24 w-full">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-6 text-center">
          {statsData.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col items-center justify-center"
            >
              <span className="text-sm sm:text-base font-bold text-slate-900 tracking-tight mb-2 sm:mb-3">
                {stat.title}
              </span>

              <div className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-850 tracking-tight flex items-center justify-center">
                <CountUp end={stat.value} duration={2.5} useEasing={true} />
                {stat.suffix && (
                  <span className="ml-0.5 select-none">{stat.suffix}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
