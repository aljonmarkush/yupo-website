"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Instagram,
  Mail,
  Globe,
  ArrowUpRight,
  Handshake,
  Users,
} from "lucide-react";

// Swap with your favorite YUP-O group photo & registration form URL
const GROUP_PHOTO_URL = "/images/hero/image1.jpg";
const MEMBERSHIP_LINK = "/work-in-progress";
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61580161586309";

export default function UnifiedCTA() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * -12;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    setParallax({ x, y });
  };

  return (
    <section
      id="membership"
      className="relative py-20 md:py-28 bg-white text-yupo-navy overflow-hidden border-t border-gray-200"
    >
      {/* Subtle Ambient Background Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-yupo-yellow/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 w-96 h-96 rounded-full bg-yupo-blue/10 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Consistent YUP-O Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <h2 className="font-sans text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter uppercase leading-[0.95] text-yupo-navy [-webkit-text-stroke:1px_currentColor]">
              SHAPE THE FUTURE{" "}
              <span className="text-yupo-blue">TOGETHER.</span>
            </h2>
          </div>

          <p className="text-gray-600 text-sm md:text-base font-medium leading-relaxed max-w-md lg:text-right">
            Whether you are an individual ready to lead or an institution
            looking to collaborate, there is a place for you here.
          </p>
        </div>

        {/* Glowing Gradient Frame Wrapper */}
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setParallax({ x: 0, y: 0 })}
          className="relative p-[1.5px] rounded-[2rem] bg-gradient-to-r from-yupo-blue via-yupo-yellow/70 to-yupo-blue shadow-[0_28px_80px_-24px_rgba(11,27,66,0.45)] group"
        >
          {/* Main Split Banner Card */}
          <div className="relative rounded-[calc(2rem-1.5px)] overflow-hidden bg-yupo-navy text-white grid grid-cols-1 lg:grid-cols-12 min-h-[430px]">
            {/* Left Side: Editorial Copy, CTAs & Socials */}
            <div className="relative lg:col-span-6 xl:col-span-7 p-8 sm:p-12 md:p-14 flex flex-col justify-between z-20">
              {/* Subtle Architectural Dot Grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 0)",
                  backgroundSize: "24px 24px",
                }}
              />

              {/* Diagonal Accent Streaks (Top-Left) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-5 -left-5 w-40 h-40 opacity-45"
              >
                <div className="w-28 h-1 rounded-full bg-gradient-to-r from-yupo-yellow to-transparent rotate-45 translate-y-8" />
                <div className="w-16 h-1 rounded-full bg-gradient-to-r from-yupo-blue to-transparent rotate-45 translate-y-12 translate-x-4" />
              </div>

              {/* Atmospheric Glows */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-16 bottom-0 w-72 h-72 rounded-full bg-yupo-blue/30 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 right-4 w-56 h-56 rounded-full bg-yupo-yellow/15 blur-3xl group-hover:bg-yupo-yellow/25 transition-colors duration-700"
              />

              {/* Main Content */}
              <div className="relative z-10 max-w-xl">
                <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-yellow mb-3">
                  Your Voice Matters
                </span>

                <h3 className="font-sans text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter uppercase leading-[0.98] text-white mb-4">
                  READY TO <span className="text-yupo-yellow">LEAD</span> WITH
                  US?
                </h3>

                <p className="text-gray-200/90 text-sm sm:text-base leading-relaxed mb-8 max-w-md font-medium">
                  Join Youth United for Peace Organization and start building
                  meaningful change across Tabuk City today.
                </p>

                {/* Primary & Secondary Action Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10">
                  <Link
                    href={MEMBERSHIP_LINK}
                    className="group/btn inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-yupo-yellow text-yupo-navy font-black text-xs sm:text-sm uppercase tracking-wider hover:bg-white transition-all duration-300 shadow-[0_10px_30px_-8px_rgba(250,204,21,0.45)] hover:-translate-y-0.5"
                  >
                    Become a Member
                    <ArrowUpRight
                      size={17}
                      className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    />
                  </Link>

                  <Link
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-white/20 hover:border-white/40 transition-all backdrop-blur-sm hover:-translate-y-0.5"
                  >
                    <Handshake size={16} className="text-yupo-yellow" />
                    Partner With Us
                  </Link>
                </div>
              </div>

              {/* Bottom Social Platforms Row */}
              <div className="relative z-10 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-gray-300 font-medium">
                  Stay updated with us across our online platforms.
                </p>
                <div className="flex items-center gap-2.5">
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YUP-O on Facebook"
                    className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-yupo-yellow hover:text-yupo-navy hover:border-yupo-yellow flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <Facebook size={16} />
                  </a>
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YUP-O on Instagram"
                    className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-yupo-yellow hover:text-yupo-navy hover:border-yupo-yellow flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <Instagram size={16} />
                  </a>
                  <a
                    href="#contact"
                    aria-label="Email YUP-O"
                    className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-yupo-yellow hover:text-yupo-navy hover:border-yupo-yellow flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <Mail size={16} />
                  </a>
                  <Link
                    href="/about"
                    aria-label="About YUP-O"
                    className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-yupo-yellow hover:text-yupo-navy hover:border-yupo-yellow flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <Globe size={16} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Side: Interactive Parallax Group Picture Panel */}
            <div className="relative lg:col-span-6 xl:col-span-5 min-h-[300px] sm:min-h-[360px] lg:min-h-full overflow-hidden">
              {/* Parallax Photo Layer */}
              <div
                className="absolute -inset-4 transition-transform duration-300 ease-out will-change-transform"
                style={{
                  transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
                }}
              >
                <Image
                  src={GROUP_PHOTO_URL}
                  alt="Youth United for Peace Organization Group Photo"
                  fill
                  className="object-cover object-[center_30%] transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Subtle Brand Tint (keeps faces bright & natural) */}
              <div className="absolute inset-0 bg-yupo-blue/20 mix-blend-multiply pointer-events-none" />

              {/* Seamless Gradient Blend into Left Navy Panel */}
              <div className="hidden lg:block absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-yupo-navy via-yupo-navy/70 to-transparent pointer-events-none" />
              <div className="lg:hidden absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-yupo-navy via-yupo-navy/65 to-transparent pointer-events-none" />

              {/* Bottom Vignette (frames faces cleanly & softens bottom edge) */}
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-yupo-navy via-yupo-navy/70 to-transparent pointer-events-none" />

              {/* Floating Editorial Community Pill */}
              <div className="absolute bottom-5 left-5 right-5 z-20 flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-yupo-navy/70 border border-white/15 backdrop-blur-md">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-yupo-yellow text-yupo-navy flex items-center justify-center shrink-0">
                    <Users size={16} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs font-black uppercase tracking-wide text-white truncate">
                      Tabuk City Youth Network
                    </span>
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-yupo-yellow">
                      500+ Leaders • 20+ Schools
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}