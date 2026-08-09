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

          {/* Right Video Showcase - Expanded Size (8 Cols) */}
          <div className="lg:col-span-8 relative w-full aspect-video bg-yupo-navy rounded-3xl overflow-hidden shadow-2xl border border-gray-200 group">
            <iframe
              className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
              src="https://www.youtube.com/embed/placeholder" 
              title="YUPO City-Wide Youth Leadership Summit"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            
            {/* Updated Overlay Caption */}
            <div className="absolute inset-0 bg-yupo-navy/80 flex flex-col items-center justify-center p-8 text-center text-white pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-xs font-mono font-bold text-yupo-yellow uppercase tracking-widest mb-3">
                FEATURED HIGHLIGHT
              </span>
              <h4 className="text-2xl font-bold mb-3">City-Wide Youth Leadership Summit</h4>
              <p className="text-sm text-gray-300 max-w-md">
                In proud collaboration with the 103rd &ldquo;Mabalasik&rdquo; Battalion.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}