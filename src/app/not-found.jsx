"use client";
import React from "react";

export default function NotFound() {
  return (
    <main className="min-h-screen w-full bg-[#F4F7F6] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl w-full text-center flex flex-col items-center">
        <h1 className="text-[120px] sm:text-[180px] font-bold text-slate-900 leading-none tracking-tight select-none">
          404
        </h1>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mt-4 mb-3">
          Page Not Found
        </h2>
        <p className="text-sm sm:text-base text-slate-500 leading-relaxed mb-8 max-w-sm">
          We're sorry, but something went wrong.
        </p>
        <a
          href="/"
          className="inline-flex items-center justify-center bg-[#116A7B] text-white text-xs sm:text-sm font-bold uppercase tracking-wider py-4 px-10 hover:bg-slate-900 transition-colors duration-300 min-w-[160px]"
        >
          Homepage
        </a>
      </div>
    </main>
  );
}
