"use client";
import React from "react";

export default function WhatsAppButton() {
  const phoneNumber = "+2349035310175";
  const message = encodeURIComponent(
    "Hello! I'm reaching out from your website.",
  );
  const whatsAppUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center group">
      <span className="mr-3 bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded opacity-0 scale-95 translate-x-2 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap shadow-md">
        Chat with us
      </span>
      <a
        href={whatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#20ba56] hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center"
        aria-label="Contact us on WhatsApp"
      >
        <svg
          className="w-6 h-6 sm:w-7"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397 0 11.99 0c3.196.001 6.2 1.242 8.46 3.499 2.261 2.258 3.501 5.257 3.5 8.455-.005 6.643-5.342 11.99-11.935 11.99-2.004-.001-3.974-.503-5.728-1.46L0 24zm6.59-4.846c1.665.989 3.3 1.49 5.33 1.491 5.429 0 9.849-4.417 9.853-9.849.002-2.632-1.023-5.105-2.887-6.97C17.079 1.96 14.61 .934 11.99.934c-5.432 0-9.851 4.416-9.855 9.848-.001 2.073.543 4.103 1.571 5.881L2.65 21.17l4.597-1.206zM17.1 14.855c-.277-.14-1.641-.81-1.895-.903-.255-.093-.44-.14-.626.14-.185.279-.718.903-.88 1.09-.162.186-.324.209-.601.069-.277-.14-1.173-.433-2.234-1.382-.826-.738-1.384-1.649-1.547-1.928-.163-.28-.018-.431.12-.571.125-.125.277-.325.416-.488.14-.162.185-.279.278-.465.092-.186.046-.349-.023-.489-.069-.14-.626-1.507-.857-2.064-.225-.542-.452-.47-.626-.478-.162-.008-.347-.01-.532-.01s-.486.07-.741.349c-.255.279-.972.951-.972 2.325s.999 2.705 1.138 2.891c.14.186 1.966 3.003 4.763 4.21 1.152.496 2.053.8 2.753.1.7-.197 1.642-.672 1.874-1.323.231-.651.231-1.208.162-1.323-.07-.116-.255-.186-.532-.326z" />
        </svg>
      </a>
    </div>
  );
}
