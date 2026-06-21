import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function PipeWorkPromo() {
  return (
    <section className="bg-[#F4F7F6] py-20 sm:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center">
          <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-6 order-2 lg:order-1">
            <div className="aspect-[4/7] w-full bg-slate-200 overflow-hidden relative">
              <Image
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=500"
                alt="Professional technician in orange overalls looking forward"
                fill
                sizes="(max-w-768px) 50vw, 35vw"
                className="object-cover object-center"
                priority
              />
            </div>
            <div className="aspect-[4/7] w-full bg-slate-200 overflow-hidden relative">
              <Image
                src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=500"
                alt="Hands with black gloves cutting a pipe with a red pipe cutter tool"
                fill
                sizes="(max-w-768px) 50vw, 35vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-5 max-w-xl order-1 lg:order-2">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-4 block">
              MODERN SOLUTIONS
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-tight mb-6">
              Top notch pipe work & plumbing systems
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-10">
              We engineer dependable, heavy-duty piping layouts and structural
              fluid networks tailored to sustain perfect water pressure and
              prevent underground system failures.
            </p>
            <div>
              <Link
                href="/contact"
                className="inline-block bg-[#116A7B] text-white text-xs font-bold uppercase tracking-widest px-8 py-4 hover:bg-[#0e5866] transition-colors duration-200"
              >
                Book An Inspection
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
