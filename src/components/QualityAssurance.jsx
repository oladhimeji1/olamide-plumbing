"use client";
import React from "react";

export default function QualityAssurance() {
  return (
    <section className="bg-white overflow-hidden py-16 sm:py-24 lg:py-32">
      <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 block">
              Quality Assurance
            </span>

            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1] mb-6">
              Plumbing solutions on demand
            </h2>

            <h3 className="text-lg sm:text-xl font-semibold text-slate-800 mb-4">
              We install the best plumbing for your home
            </h3>

            <p className="text-slate-500 leading-relaxed mb-10 max-w-xl">
              Our team combines years of hands-on expertise with premium grade
              materials to ensure your domestic systems operate flawlessly. From
              preventative line upgrades to complex structural diagnostic
              overhauls, we deliver standard-setting reliability that safeguards
              your property's value.
            </p>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <a
                href="about"
                className="bg-[#11487A] hover:bg-[#0b3357] text-white text-sm font-bold px-8 py-4 transition duration-200 shadow-sm"
              >
                About Us
              </a>

              <a
                href="tel:+2349035310175"
                className="flex items-center space-x-4 group"
              >
                <div className="bg-slate-50 group-hover:bg-slate-100 p-3.5 transition duration-200 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-slate-700"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <span className="text-sm font-bold text-slate-900 group-hover:text-[#11487A] transition duration-200 tracking-wider">
                  09035310175
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 relative flex items-center justify-center min-h-[550px] sm:min-h-[700px] lg:min-h-[750px] mt-12 lg:mt-0 w-full">
            <div className="absolute top-0 right-0 w-[60%] h-[48%] overflow-hidden shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1542013936693-884638332954?q=80&w=1974&auto=format&fit=crop"
                alt="Industrial pipe pressure systems"
                className="w-full h-full object-cover grayscale-[15%]"
              />
            </div>

            <div className="absolute top-1/4 left-0 w-[58%] h-[48%] overflow-hidden z-20 border-[10px] sm:border-[16px] border-white shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800"
                alt="Plumber handshaking with homeowner client"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute bottom-0 right-4 w-[55%] h-[45%] overflow-hidden z-30 border-[10px] sm:border-[16px] border-white shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&q=80&w=800"
                alt="Close up of pipe wrench work"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
