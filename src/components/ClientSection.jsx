"use client";
import React from "react";
import Image from "next/image";
export default function ClientLogos() {
  const corporateClients = [
    {
      name: "disney",
      logo: "/images/clients/disney.png",
    },

    {
      name: "market",
      logo: "/images/clients/market.jpg",
    },

    {
      name: "Mobil",
      logo: "/images/clients/mobil.png",
    },

    {
      name: "Opppo",
      logo: "/images/clients/opppo.png",
    },

    {
      name: "Shell",
      logo: "/images/clients/shell.png",
    },

    {
      name: "Toyota",
      logo: "/images/clients/toyota.png",
    },
  ];

  return (
    <section className="bg-white  sm:py-10 border-t border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
            Trusted by Enterprise Clients Nationwide
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center">
          {corporateClients.map((client, index) => (
            <div
              key={index}
              className="flex items-center justify-center h-16 w-full p-2  transition duration-300"
              title={`${client.name} Commercial Maintenance`}
            >
              <Image
                src={client.logo}
                alt={client.name}
                width={100}
                height={100}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
