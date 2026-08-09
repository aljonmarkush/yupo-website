"use client";

import React from "react";

export default function MissionVision() {
  return (
    <section className="py-24 bg-yupo-light border-y border-yupo-blue/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* Mission */}
        <div className="flex flex-col justify-between border-l-4 border-yupo-blue pl-6 md:pl-8">
          <div>
            <span className="text-xs font-bold tracking-widest text-yupo-blue uppercase">
              OUR MISSION
            </span>
            <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-yupo-navy mt-4 leading-snug">
              &ldquo;To empower young people to become active leaders and partners in building peaceful, inclusive, resilient, and sustainable communities.&rdquo;
            </h3>
          </div>
        </div>

        {/* Vision */}
        <div className="flex flex-col justify-between border-l-4 border-yupo-yellow pl-6 md:pl-8">
          <div>
            <span className="text-xs font-bold tracking-widest text-yupo-yellow uppercase bg-yupo-navy px-2 py-0.5 rounded-sm">
              OUR VISION
            </span>
            <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-yupo-navy mt-4 leading-snug">
              &ldquo;A united generation of young people leading communities toward peace, progress, and sustainable development.&rdquo;
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}