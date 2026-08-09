"use client";

import React from "react";

const stats = [
  { number: "01+", label: "CITY-WIDE ORGANIZATION" },
  { number: "50+", label: "ACTIVE YOUTH MEMBERS" },
  { number: "10+", label: "PARTNER ORGANIZATIONS" },
  { number: "10+", label: "COMMUNITY INITIATIVES" },
  { number: "100+", label: "YOUTH REACHED" },
];

export default function ImpactStats() {
  return (
    <section className="py-20 bg-yupo-navy text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {stats.map((stat, idx) => (
            <div key={idx} className={`flex flex-col pt-6 md:pt-0 ${idx !== 0 ? 'md:pl-8' : ''}`}>
              <span className="text-4xl md:text-5xl font-extrabold text-yupo-yellow tracking-tighter mb-2">
                {stat.number}
              </span>
              <span className="text-xs font-semibold tracking-wider text-gray-300">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}