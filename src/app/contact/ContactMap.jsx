"use client";
import React from "react";

export default function FullscreenMap() {
  const abujaCoordinates = {
    lat: 9.0765,
    lng: 7.3986,
  };

  const mapEmbedUrl = `https://maps.google.com/maps?q=${abujaCoordinates.lat},${abujaCoordinates.lng}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <section className="w-full h-[500px] sm:h-[600px] relative overflow-hidden bg-slate-100">
      <iframe
        title="Map of Abuja, Nigeria"
        src={mapEmbedUrl}
        className="w-full h-full border-0 m-0 p-0 vertical-align-middle"
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  );
}
