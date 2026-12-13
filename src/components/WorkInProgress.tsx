"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Wrench, Clock } from "lucide-react";

interface WorkInProgressProps {
  sectionName?: string;
  description?: string;
}

export default function WorkInProgress({
  sectionName = "This Page",
  description = "We're currently building and updating this section to serve you better. Check back soon for the latest updates from YUP-O.",
}: WorkInProgressProps) {
  return (
    <section className="py-20 md:py-28 bg-gray-50 text-yupo-navy border-y border-gray-200">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="bg-yupo-navy text-white p-8 md:p-14 rounded-3xl shadow-2xl relative overflow-hidden text-center">
          {/* Subtle Background Glow */}
          <div className="absolute -right-20 -bottom-20 w-64 h-64 rounded-full bg-yupo-yellow/10 blur-3xl pointer-events-none" />
          <div className="absolute -left-20 -top-20 w-64 h-64 rounded-full bg-yupo-blue/25 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 mb-6">
              <span className="w-2 h-2 rounded-full bg-yupo-yellow animate-pulse" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-yupo-yellow">
                Work In Progress
              </span>
            </div>

            {/* Icon */}
            <div className="w-14 h-14 rounded-2xl bg-yupo-yellow/15 border border-yupo-yellow/30 flex items-center justify-center text-yupo-yellow mb-6">
              <Wrench size={26} />
            </div>

            {/* Heading */}
            <h2 className="font-sans text-3xl md:text-5xl font-black tracking-tighter uppercase mb-4 [-webkit-text-stroke:1px_currentColor]">
              {sectionName} is{" "}
              <span className="text-yupo-yellow">Under Construction.</span>
            </h2>

            {/* Description */}
            <p className="max-w-xl text-gray-300 text-sm md:text-base leading-relaxed mb-8">
              {description}
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-yupo-yellow text-yupo-navy font-extrabold text-xs uppercase tracking-wider rounded-xl hover:bg-yellow-400 transition-all shadow-md w-full sm:w-auto"
              >
                <ArrowLeft size={15} />
                Back to Home
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-transparent border border-white/25 text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-white/10 transition-all w-full sm:w-auto"
              >
                <Clock size={15} />
                Explore About Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}