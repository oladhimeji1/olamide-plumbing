"use client";
import React, { useState } from "react";

export default function ContactForm() {
  const whatsappNumber = "2349035310175";
  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = encodeURIComponent(
      `Hello, my name is ${formData.name} ${formData.lastName}. I am contacting you about ${formData.message}`,
    );

    window.open(
      `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section className="bg-[#F4F7F6] py-20 sm:py-28 w-full overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 sm:mb-24 flex flex-col items-center">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-950">
            Contact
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-4 block">
              CONTACT US
            </span>
            <h3 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight mb-6">
              Have questions? Get in touch!
            </h3>
            <p className="text-sm sm:text-base text-slate-500 leading-relaxed mb-10 max-w-xl">
              Have an urgent leak, planning a bathroom renovation, or need
              routine maintenance? Our expert plumbing team is standing by to
              deliver fast, reliable support when you need it most.
            </p>

            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <span className="text-[#116A7B] shrink-0">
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
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </span>
                <span className="text-sm sm:text-base text-slate-600 font-medium">
                  Abuja, Nigeria
                </span>
              </div>

              <div className="flex items-center space-x-4">
                <span className="text-[#116A7B] shrink-0">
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
                </span>
                <span className="text-sm sm:text-base text-slate-600 font-medium">
                  +234 903 531 0175
                </span>
              </div>

              <div className="flex items-center space-x-4">
                <span className="text-[#116A7B] shrink-0">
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
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </span>
                <span className="text-sm sm:text-base text-slate-600 font-medium">
                  nurudeenolamide247@gmail.com
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 w-full bg-transparent">
            <div className="w-full bg-white rounded-3xl p-8 sm:p-12 lg:p-16 text-slate-900 border border-slate-100 shadow-sm">
              <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Name"
                      required
                      className="w-full bg-transparent border-b border-slate-300 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-teal-700 transition duration-200"
                    />
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Last Name"
                      required
                      className="w-full bg-transparent border-b border-slate-300 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-teal-700 transition duration-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:gap-8">
                  <div className="relative">
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="What are you contacting for?"
                      required
                      rows={1}
                      className="w-full bg-transparent border-b border-slate-300 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-teal-700 transition duration-200 resize-none"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="bg-[#116A7B] hover:bg-[#0E5562] text-white font-semibold text-sm px-8 py-3.5 shadow-sm transition duration-200 transform active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#116A7B] focus:ring-offset-2"
                  >
                    Get in Touch
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
