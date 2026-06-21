"use client";
import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const navigationLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/our-services" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const activeLink = navigationLinks.find((link) => link.href === pathname);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="relative bg-white text-slate-900 pt-20">
      <header className="fixed top-0 left-0 right-0 bg-white z-50 border-b border-slate-100 shadow-sm">
        <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2 cursor-pointer">
              <img src="/logo/logo.png" alt="" className="w-20 h-20 object-contain" />
            </div>

            <nav className="hidden md:flex space-x-8 text-sm font-semibold text-slate-600">
              {navigationLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`hover:text-teal-600 transition duration-200 ${activeLink?.name === link.name ? "text-teal-600" : ""}`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="hidden md:flex items-center">
              <Link
                href="/request-a-quote"
                className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2.5 rounded-md font-bold shadow-sm transition duration-200"
              >
                Get a Free Quote
              </Link>
            </div>

            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-700 hover:text-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-md p-1"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? (
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                ) : (
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden bg-slate-50 border-b border-slate-200 transition duration-200 ease-in-out max-h-[calc(100vh-5rem)] overflow-y-auto">
            <div className="px-4 pt-2 pb-4 space-y-2">
              {navigationLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`block px-3 py-2 rounded-md font-bold ${activeLink?.name === link.name ? "text-teal-600 bg-teal-100" : "text-slate-700 hover:bg-slate-100"}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}

              <div className="pt-2 border-t border-slate-200 mt-2">
                <a
                  href="#contact"
                  className="block w-full text-center bg-teal-600 text-white px-4 py-2.5 rounded-md font-bold shadow-sm"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Get a Free Quote
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
