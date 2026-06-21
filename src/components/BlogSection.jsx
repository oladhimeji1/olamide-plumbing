import React from "react";

const blogPosts = [
  {
    id: 1,
    title:
      "How to Detect and Fix Hidden Pipe Leaks Before They Cause Damp Walls",
    category: "Maintenance",
    date: "June 3, 2026",
    excerpt:
      "Hidden water leaks can quietly destroy your home's foundation and structural stability. Learn how to spot early warning signs like drops in water pressure or unexplained mold expansion.",
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=600&auto=format&fit=crop",
    readTime: "5 min read",
  },
  {
    id: 2,
    title:
      "Choosing the Right Water Filtration System for Industrial Overheads",
    category: "Water Systems",
    date: "May 28, 2026",
    excerpt:
      "From deep borehole plumbing to industrial overhead storage tanks, keeping water pure requires specific engineering workflows. We break down standard commercial carbon filters vs reverse osmosis.",
    image:
      "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?q=80&w=600&auto=format&fit=crop",
    readTime: "7 min read",
  },
  {
    id: 3,
    title:
      "Emergency Plumbing Prep: What to Do When a Kitchen Pipe Bursts at 2 AM",
    category: "Emergency",
    date: "May 14, 2026",
    excerpt:
      "A burst plumbing line can completely flood your ground floor sitting room in minutes. Master this swift checklist to locate your main control gate valve and isolate the damage instantly.",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=600&auto=format&fit=crop",
    readTime: "4 min read",
  },
];

export default function BlogSection() {
  return (
    <section className="bg-[#F4F7F6] py-20 sm:py-28">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#116A7B] mb-3 block">
              OUR JOURNAL
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight">
              Latest plumbing insights & professional advice
            </h2>
          </div>
          <div>
            <a
              href="#"
              className="inline-flex items-center text-sm font-bold uppercase tracking-wider text-slate-900 hover:text-[#116A7B] transition-colors pb-1 border-b-2 border-slate-900 hover:border-[#116A7B]"
            >
              View All Articles
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white flex flex-col h-full border border-slate-200/60 overflow-hidden group hover:border-slate-300 transition-all duration-300"
            >
              <div className="aspect-[16/10] w-full bg-slate-100 overflow-hidden relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  loading="lazy"
                />
                <span className="absolute top-4 left-4 bg-white text-[#116A7B] text-[10px] font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-none shadow-sm">
                  {post.category}
                </span>
              </div>

              <div className="p-8 sm:p-10 flex flex-col flex-grow">
                <div className="flex items-center text-xs font-semibold text-slate-400 space-x-3 mb-4">
                  <span>{post.date}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 tracking-tight leading-snug mb-4 group-hover:text-[#116A7B] transition-colors">
                  <a href="#">{post.title}</a>
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed mb-8 flex-grow">
                  {post.excerpt}
                </p>

                <div className="pt-4 border-t border-slate-100 mt-auto">
                  <a
                    href="#"
                    className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-slate-900 group-hover:text-[#116A7B] transition-colors gap-2"
                  >
                    Read Article
                    <svg
                      className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
