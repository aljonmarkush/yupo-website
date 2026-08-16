"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white text-yupo-navy relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <h2 className="text-4xl md:text-7xl font-black tracking-tighter uppercase mb-16 text-yupo-navy">
          WE ARE <span className="text-yupo-blue">YUPO</span>.
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text Block (4 Cols) */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            <p className="text-2xl sm:text-3xl font-extrabold leading-snug tracking-tight text-yupo-navy mb-6">
              &ldquo;Young people are not just the leaders of tomorrow. We are the changemakers of today.&rdquo;
            </p>
            <p className="text-lg text-gray-700 leading-relaxed font-normal mb-8">
              The Youth United for Peace Organization (YUPO) is a city-wide youth organization committed to empowering young people through leadership, peacebuilding, community engagement, volunteerism, and sustainable development.
            </p>
            
            <Link
              href="#programs"
              className="inline-flex items-center gap-3 bg-yupo-navy text-white px-8 py-4 rounded-3xl font-bold text-xs uppercase tracking-wider hover:bg-yupo-blue transition-colors shadow-lg w-fit group"
            >
              Learn More <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Right Video Showcase with MP4 */}
          <div className="lg:col-span-8 relative w-full aspect-video bg-yupo-navy rounded-3xl overflow-hidden shadow-2xl border border-gray-200 group">
            <video
              className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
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