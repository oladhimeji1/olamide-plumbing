"use client";
import React, { useState } from "react";

export default function RequestQuote() {
  const whatsappNumber = "2349035310175";
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = encodeURIComponent(
      `Hello, I would like to request a quote.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nSubject: ${formData.subject || "Not provided"}\nMessage: ${formData.message}`,
    );

    window.open(
      `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section className="bg-[#F4F7F6] py-20 sm:py-28 w-full overflow-hidden">
      <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 sm:mb-24 flex flex-col items-center">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-950">
            Request a Quote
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-4 block">
              WHAT WE DO
            </span>
            <h3 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight mb-6">
              We solve plumbing puzzles for you
            </h3>
            <p className="text-sm sm:text-base text-slate-500 leading-relaxed mb-10 max-w-xl">
              From intricate leaks hidden behind structural walls to complex
              commercial piping networks, our experienced engineering team steps
              in with advanced diagnostics and precision craftsmanship to trace,
              fix, and optimize your systems.
            </p>

            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white flex items-center justify-center text-slate-900 shadow-sm border border-slate-100">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <span className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                  info@olamideplumbing.ng
                </span>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white flex items-center justify-center text-slate-900 shadow-sm border border-slate-100">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <span className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                  0903 531 0175
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 w-full bg-white p-8 sm:p-12 lg:p-16 border border-slate-100 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="relative flex items-center border-b border-slate-200 focus-within:border-slate-900 transition-colors duration-300 pb-2">
                <span className="text-slate-500 mr-3 shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </span>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  required
                  className="w-full bg-transparent text-sm sm:text-base text-slate-900 placeholder-slate-500 focus:outline-none"
                />
              </div>

              <div className="relative flex items-center border-b border-slate-200 focus-within:border-slate-900 transition-colors duration-300 pb-2">
                <span className="text-slate-500 mr-3 shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </span>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone"
                  required
                  className="w-full bg-transparent text-sm sm:text-base text-slate-900 placeholder-slate-500 focus:outline-none"
                />
              </div>

              <div className="relative flex items-center border-b border-slate-200 focus-within:border-slate-900 transition-colors duration-300 pb-2">
                <span className="text-slate-500 mr-3 shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                  className="w-full bg-transparent text-sm sm:text-base text-slate-900 placeholder-slate-500 focus:outline-none"
                />
              </div>

              <div className="relative flex items-center border-b border-slate-200 focus-within:border-slate-900 transition-colors duration-300 pb-2">
                <span className="text-slate-500 mr-3 shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </span>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  className="w-full bg-transparent text-sm sm:text-base text-slate-900 placeholder-slate-500 focus:outline-none"
                />
              </div>

              <div className="relative flex items-start border-b border-slate-200 focus-within:border-slate-900 transition-colors duration-300 pb-12">
                <span className="text-slate-500 mr-3 mt-0.5 shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                    />
                  </svg>
                </span>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you? Feel free to get in touch!"
                  required
                  rows="1"
                  className="w-full bg-transparent text-sm sm:text-base text-slate-900 placeholder-slate-500 focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="bg-[#116A7B] text-white text-xs sm:text-sm font-bold uppercase tracking-wider py-4 px-8 flex items-center space-x-3 hover:bg-slate-900 transition-colors duration-300"
                >
                  <svg
                    className="w-4 h-4 transform rotate-45"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                  </svg>
                  <span>Get in Touch</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
