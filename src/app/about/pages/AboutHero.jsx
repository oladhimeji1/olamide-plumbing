import React from "react";

export default function AboutHero() {
  return (
    <section className="bg-[#F4F7F6] py-20 sm:py-28 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 sm:mb-24 flex flex-col items-center">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-950">
            About Us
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center">
          {/* Text Content Area - Left Side */}
          <div className="lg:col-span-5 max-w-xl order-2 lg:order-1">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-4 block">
              ABOUT US
            </span>
            <h3 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight mb-6">
              We solve plumbing puzzles for you
            </h3>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-2">
              From intricate leaks hidden behind walls to complex commercial
              piping networks, plumbing issues can feel like an unsolvable maze.
            </p>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-6">
              Our experienced engineering team steps in with advanced
              diagnostics and precision craftsmanship to trace, fix, and
              optimize your systems, leaving you with absolute peace of mind.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#"
                className="bg-[#116A7B] text-white text-xs font-bold uppercase tracking-widest px-8 py-4 hover:bg-[#0e5866] transition-colors"
              >
                About Us
              </a>
              <div className="flex items-center space-x-3">
                <div className="bg-white w-12 h-12 flex items-center justify-center text-[#116A7B]">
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
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <a
                  href="tel:+2349035310175"
                  className="text-base font-bold text-slate-900 tracking-tight hover:text-[#116A7B] transition-colors"
                >
                  0903 531 0175
                </a>
              </div>
            </div>
          </div>

          {/* Image Overlap Area - Right Side */}
          <div className="lg:col-span-7 relative w-full h-[380px] sm:h-[500px] mt-8 lg:mt-0 order-1 lg:order-2">
            <div className="absolute top-0 right-0 w-[65%] h-[75%] overflow-hidden z-0">
              <img
                src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?q=80&w=600&auto=format&fit=crop"
                alt="Plumber fixing radiator pipe"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="absolute bottom-0 left-0 w-[60%] h-[75%] border-[12px] border-[#F4F7F6] overflow-hidden z-10">
              <img
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=600&auto=format&fit=crop"
                alt="Plumbing professionals shaking hands"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
