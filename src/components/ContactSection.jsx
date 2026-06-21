"use client";
import React, { useState } from "react";

export default function ContactSection() {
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
    <section className="relative w-full min-h-150 md:h-162.5 lg:h-175 rounded-md flex items-center bg-slate-100 overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        <img
          src="https://plus.unsplash.com/premium_photo-1661963478928-2d2d3e9b1e25?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Professional plumber smiling with clipboard in front of kitchen cabinet structure"
          className="w-full h-full object-cover object-[center_left] md:object-center"
        />
        <div className="absolute inset-0 bg-black/10 md:bg-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-end py-12 md:py-0">
        <div className="w-full md:w-137.5 lg:w-150 bg-white rounded-3xl p-8 sm:p-12 lg:p-16 text-slate-900 border border-slate-100">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 block">
            CONTACT US
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-slate-900 leading-[1.15] mb-8 sm:mb-10">
            Have questions?
            <br />
            Get in touch!
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  id="name"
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
                  id="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Last Name"
                  required
                  className="w-full bg-transparent border-b border-slate-300 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-teal-700 transition duration-200"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-1 gap-6 sm:gap-8">
              <div className="relative">
                <textarea
                  name="message"
                  id="message"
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
    </section>
  );
}
