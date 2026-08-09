"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowDown, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-yupo-navy">
      {/* Background Image with Blue Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-yupo-blue/70 mix-blend-multiply z-10" />
        <div className="absolute inset-0 bg-black/40 z-10" />
        {/* Placeholder for high-res community image */}
        <div
          className="w-full h-full bg-cover bg-center scale-105 transition-transform duration-1000"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&q=80&w=2000')`,
          }}
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full pt-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-yupo-yellow text-yupo-navy text-xs font-black tracking-widest uppercase mb-6 rounded-md shadow-lg">
          <Sparkles size={14} /> EDITORIAL DIGITAL BRUTALISM
        </div>

        <h1 className="text-5xl sm:text-7xl md:text-8xl font-black text-white tracking-tighter leading-none mb-6 font-sans">
          YOUTH <br />
          UNITED <br />
          <span className="text-yupo-yellow">FOR PEACE.</span>
        </h1>

        <p className="max-w-xl text-base sm:text-lg text-gray-200 font-medium mb-8 leading-relaxed tracking-wide">
          &ldquo;Empowering young people to lead, serve, connect, and create meaningful change in our communities.&rdquo;
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <Link
            href="#membership"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-yupo-yellow text-yupo-navy font-black text-sm tracking-wider uppercase rounded-xl hover:bg-yellow-400 transition-all transform hover:-translate-y-1 shadow-xl"
          >
            JOIN YUP-O <ArrowRight size={18} />
          </Link>
          <Link
            href="#initiatives"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-transparent border-2 border-white/30 text-white font-bold text-sm tracking-wider uppercase rounded-xl hover:bg-white/10 hover:border-white transition-all backdrop-blur-sm"
          >
            EXPLORE OUR INITIATIVES
          </Link>
        </div>
      </div>
    </section>
  );
}