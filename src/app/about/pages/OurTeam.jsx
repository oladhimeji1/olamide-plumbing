import React from "react";

const teamMembers = [
  {
    id: 1,
    name: "Leon Baker",
    role: "General Manager",
    image:
      "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "David Green",
    role: "Plumber",
    image:
      "https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Virgil Pierce",
    role: "Engineer",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop",
  },
];

export default function OurTeam() {
  return (
    <section className="bg-[#F4F7F6] py-20 sm:py-28 w-full">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20 flex flex-col items-center">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-950">
            Our Team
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

        {/* Team Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {teamMembers.map((member) => (
            <div key={member.id} className="flex flex-col w-full group">
              {/* Image Container with precise aspect-square formatting */}
              <div className="w-full aspect-square overflow-hidden mb-5 bg-slate-200">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-102"
                />
              </div>

              {/* Text Meta Info */}
              <div className="text-left">
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-slate-400 tracking-wide mt-1 uppercase">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
