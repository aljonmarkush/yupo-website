"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function UnifiedCTA() {
  return (
    <section
      id="membership"
      className="py-16 md:py-20 bg-gray-50 text-yupo-navy relative overflow-hidden border-t border-gray-200"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-sans text-3xl md:text-5xl font-black tracking-tighter uppercase mb-3 [-webkit-text-stroke:1px_currentColor]">
            Shape The Future <span className="text-yupo-blue">Together.</span>
          </h2>
          <p className="text-gray-600 text-sm md:text-base font-medium leading-relaxed">
            Whether you are an individual ready to lead or an institution
            looking to collaborate, there is a place for you here.
          </p>
        </div>

        {/* Dual CTA Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 1: Membership (Youth Focused) */}
          <div className="bg-yupo-blue text-white p-6 md:p-8 rounded-2xl relative overflow-hidden flex flex-col justify-between shadow-lg hover:shadow-xl transition-shadow group">
            <div className="absolute -right-16 -bottom-16 w-48 h-48 rounded-full bg-yupo-yellow/10 blur-2xl pointer-events-none" />

            <div className="relative z-10">
              <span className="text-[10px] font-mono font-bold text-yupo-yellow uppercase tracking-widest">
                YOUR VOICE MATTERS
              </span>
              <h3 className="text-2xl md:text-3xl font-black tracking-tight mt-1 mb-3 uppercase">
                Become a Member
              </h3>
              <p className="text-gray-200 text-xs md:text-sm leading-relaxed mb-6">
                Be part of a generation that chooses to lead, serve, and build
                lasting peace in our community.
              </p>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href="/#membership"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-yupo-yellow text-yupo-navy font-extrabold text-[11px] uppercase tracking-wider rounded-xl hover:bg-yellow-400 transition-all shadow-md group/btn"
              >
                Join YUP-O
                <ArrowRight
                  size={14}
                  className="transform group-hover/btn:translate-x-1 transition-transform"
                />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-transparent border border-white/30 text-white font-bold text-[11px] uppercase tracking-wider rounded-xl hover:bg-white/10 transition-all text-center"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Card 2: Partnerships (Institutions & Organizations) */}
          <div className="bg-white border border-gray-200 text-yupo-navy p-6 md:p-8 rounded-2xl relative overflow-hidden flex flex-col justify-between shadow-md hover:shadow-lg transition-shadow group">
            <div className="relative z-10">
              <span className="text-[10px] font-mono font-bold text-yupo-blue uppercase tracking-widest">
                COLLABORATE WITH US
              </span>
              <h3 className="text-2xl md:text-3xl font-black tracking-tight mt-1 mb-3 uppercase">
                Partner With YUP-O
              </h3>
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6">
                We welcome partnerships with schools, government agencies, NGOs,
                and institutions committed to youth empowerment.
              </p>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-yupo-navy text-white font-extrabold text-[11px] uppercase tracking-wider rounded-xl hover:bg-yupo-blue transition-all shadow-md group/btn"
              >
                Partner With Us
                <ArrowRight
                  size={14}
                  className="transform group-hover/btn:translate-x-1 transition-transform"
                />
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-gray-50 border border-gray-200 text-yupo-navy font-bold text-[11px] uppercase tracking-wider rounded-xl hover:bg-gray-100 transition-all text-center"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}