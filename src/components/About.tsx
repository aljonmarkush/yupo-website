"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-white text-yupo-navy relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
      <h2 className="font-sans text-4xl md:text-7xl font-black tracking-tighter uppercase mb-14 text-yupo-navy [-webkit-text-stroke:1.5px_currentColor]">
        WE ARE <span className="text-yupo-blue">YUPO.</span>
      </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Text Block (4 Cols) */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            <p className="text-2xl sm:text-3xl font-extrabold leading-snug tracking-tight text-yupo-navy mb-6">
              “Young people are not just the leaders of tomorrow. We are
              the changemakers of today.”
            </p>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed font-normal mb-8">
              The Youth United for Peace Organization (YUPO) is a city-wide
              youth organization committed to empowering young people through
              leadership, peacebuilding, community engagement, volunteerism, and
              sustainable development.
            </p>

            <Link
              href="/about"
              className="group inline-flex items-center gap-3 bg-yupo-navy text-white px-8 py-4 rounded-full font-bold text-xs uppercase tracking-wider hover:bg-yupo-blue transition-all hover:-translate-y-0.5 shadow-lg w-fit"
            >
              Learn More
              <ArrowRight
                size={16}
                className="transform group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>

          {/* Right Video Showcase (8 Cols - Larger) */}
          <div className="lg:col-span-8 relative w-full aspect-video bg-yupo-navy rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
            <video
              className="w-full h-full object-cover"
              src="/images/logo/CWYLS (2).mp4"
              controls
              autoPlay
              muted
              loop
              playsInline
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}