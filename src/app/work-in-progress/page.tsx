"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, Cog, Compass } from "lucide-react";

export default function WorkInProgressPage() {
  return (
    <main className="min-h-screen flex flex-col bg-yupo-navy text-white selection:bg-yupo-yellow selection:text-yupo-navy">
      <Navbar />

      {/* Main Animated Section */}
      <section className="relative flex-grow flex items-center justify-center pt-36 pb-24 px-6 md:px-12 overflow-hidden">
        {/* Ambient Animated Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 -left-24 w-72 h-72 rounded-full bg-yupo-blue/30 blur-3xl animate-pulse"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1/4 -right-24 w-72 h-72 rounded-full bg-yupo-yellow/15 blur-3xl animate-pulse"
        />

        <div className="relative z-10 max-w-2xl w-full bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-14 text-center shadow-2xl">
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 mb-8">
            <span className="w-2 h-2 rounded-full bg-yupo-yellow animate-ping" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-yupo-yellow">
              Work In Progress
            </span>
          </div>

          {/* Animated Interlocking Gears */}
          <div className="relative w-28 h-28 mx-auto mb-8 flex items-center justify-center">
            {/* Outer Orbit Ring */}
            <div className="absolute inset-0 rounded-full border border-dashed border-yupo-yellow/35 animate-[spin_18s_linear_infinite]" />
            {/* Inner Glow */}
            <div className="absolute inset-3 rounded-full bg-yupo-blue/25 blur-md animate-pulse" />

            {/* Large Gear */}
            <Cog
              size={48}
              className="text-yupo-yellow animate-[spin_7s_linear_infinite] -mr-2 -mt-2 relative z-10"
            />
            {/* Small Counter-Rotating Gear */}
            <Cog
              size={30}
              className="text-white/90 animate-[spin_5s_linear_infinite_reverse] mt-6 -ml-1 relative z-10"
            />
          </div>

          {/* Heading */}
          <h1 className="font-sans text-3xl sm:text-5xl font-black tracking-tighter uppercase mb-4 [-webkit-text-stroke:1px_currentColor]">
            We're Building{" "}
            <span className="text-yupo-yellow">Something Great.</span>
          </h1>

          {/* Description */}
          <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-lg mx-auto mb-8">
            This section of the YUP-O website is currently under construction.
            We're putting the final touches on it—check back soon for
            updates.
          </p>

          {/* Animated Progress Bar */}
          <div className="max-w-xs mx-auto mb-10">
            <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-2">
              <span>Status: Updating</span>
              <span className="text-yupo-yellow">In Progress</span>
            </div>
            <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
              <div className="h-full w-1/2 bg-gradient-to-r from-yupo-blue via-yupo-yellow to-yupo-yellow rounded-full animate-progress" />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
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
              <Compass size={15} />
              Explore About Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      {/* Custom Keyframes for the Progress Bar */}
      <style jsx>{`
        @keyframes progressSlide {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(250%);
          }
        }
        .animate-progress {
          animation: progressSlide 2.2s ease-in-out infinite;
        }
      `}</style>
    </main>
  );
}