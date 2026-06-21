import React from "react";
import Link from "next/link";

export default function AppointmentBanner() {
  return (
    <section className="bg-[#114A7B] text-white py-12 sm:py-16">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              Schedule an appointment to meet or email us your questions
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
            <Link
              href="request-a-quote"
              className="bg-[#F4F7F6] text-[#114A7B] text-sm font-bold tracking-wide px-8 py-4 text-center hover:bg-white transition-colors duration-200"
            >
              Request a Quote
            </Link>
            <Link
              href="contact-us"
              className="bg-transparent text-white text-sm font-bold tracking-wide px-8 py-4 text-center border-2 border-white hover:bg-white/10 transition-colors duration-200"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
