"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const images = [
  "https://images.unsplash.com/photo-1542013936693-884638332954?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://plus.unsplash.com/premium_photo-1726761625778-1d13ba956d13?q=80&w=1187&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1694875119129-d79757ef3780?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];
export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="grow flex flex-col md:flex-row items-stretch">
      <div className="w-full md:w-[45%] relative min-h-87.5 md:min-h-0 bg-slate-100 flex items-end overflow-hidden">
        {images.map((src, index) => (
          <Image
            fill
            key={src}
            src={src}
            alt="Professional plumbing work"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
              index === currentImageIndex ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          />
        ))}
      </div>

      <div className="w-full md:w-[55%] flex flex-col justify-center px-6 sm:px-12 lg:px-10 py-12 md:py-20 lg:py-10 bg-white">
        <div className="max-w-xl">
          <h1 className="text-4xl sm:text-5xl lg:text-5xl font-bold text-slate-900 tracking-wider mb-6">
            Expert Repairs, Smart Solutions — Plumbing Made Dependable.
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
            From urgent emergency leak repairs and stubborn clogged drains to
            high-end appliance installations, our certified plumbers deliver
            rapid, precision solutions you can trust 24/7.
          </p>

          <div>
            <a
              href="#services"
              className="inline-block bg-teal-700 hover:bg-teal-800 text-white font-semibold px-8 py-4 rounded-md shadow-md transition duration-200 transform active:scale-95"
            >
              Explore Services
            </a>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 border-t border-slate-200 mt-12 sm:mt-16 lg:mt-10 pt-8">
          <div className="text-center md:text-left md:border-r border-slate-200 pr-2">
            <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              5+
            </p>
            <p className="text-xs sm:text-sm text-slate-500 font-bold mt-1">
              Years Experience
            </p>
          </div>

          <div className="text-center md:text-left md:border-r border-slate-200 px-2">
            <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              100+
            </p>
            <p className="text-xs sm:text-sm text-slate-500 font-bold mt-1">
              Happy Clients
            </p>
          </div>

          <div className="text-center md:text-left pl-2">
            <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              98.9%
            </p>
            <p className="text-xs sm:text-sm text-slate-500 font-bold mt-1">
              Satisfaction Rated
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
