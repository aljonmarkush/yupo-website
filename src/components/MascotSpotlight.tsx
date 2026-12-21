"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  ArrowUpRight,
  MessageCircle,
  Users,
  Calendar,
  Shield,
  Compass,
} from "lucide-react";

const MASCOT_IMAGE = "/images/mascot/yupo-mascot.png";

interface PromptOption {
  id: string;
  label: string;
  icon: React.ReactNode;
  reply: string;
  ctaLabel: string;
  ctaHref: string;
}

const mascotPrompts: PromptOption[] = [
  {
    id: "join",
    label: "How do I join?",
    icon: <Users size={14} />,
    reply:
      "Peace! Any passionate student or youth leader in Tabuk City can join YUP-O. Head to our Membership section to get started and connect with your campus chapter.",
    ctaLabel: "Become a Member",
    ctaHref: "/#membership",
  },
  {
    id: "pillars",
    label: "Our 4 Pillars",
    icon: <Shield size={14} />,
    reply:
      "Everything we do stands on four pillars: Peace, Leadership, Service, and Innovation & Technology—built by and for young changemakers across Kalinga.",
    ctaLabel: "About YUP-O",
    ctaHref: "/about",
  },
  {
    id: "events",
    label: "Upcoming Events",
    icon: <Calendar size={14} />,
    reply:
      "We run leadership assemblies, eco-drives, creative tech bootcamps, and peace dialogues all year. Check our live activity calendar so you never miss a session!",
    ctaLabel: "View Calendar",
    ctaHref: "/#events",
  },
  {
    id: "initiatives",
    label: "Our Initiatives",
    icon: <Compass size={14} />,
    reply:
      "From inter-school peace summits to digital governance portals for student councils, explore how our 20+ partner schools turn ideas into community action.",
    ctaLabel: "Explore Initiatives",
    ctaHref: "/initiatives",
  },
];

export default function MascotSpotlight() {
  const [activePrompt, setActivePrompt] = useState<PromptOption>(
    mascotPrompts[0]
  );
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * -14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    setTilt({ x, y });
  };

  return (
    <section
      id="mascot"
      className="relative py-20 md:py-28 bg-white text-yupo-navy overflow-hidden border-t border-gray-200"
    >
      {/* Subtle Ambient Page Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-yupo-blue/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-yupo-yellow/15 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Glowing Gradient Frame */}
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          className="relative p-[1.5px] rounded-[2rem] bg-gradient-to-r from-yupo-blue via-yupo-yellow/75 to-yupo-blue shadow-[0_28px_80px_-24px_rgba(11,27,66,0.45)] group"
        >
          <div className="relative rounded-[calc(2rem-1.5px)] overflow-hidden bg-gradient-to-br from-[#050914] via-yupo-navy to-[#0c235c] text-white grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Architectural Dot Grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.85) 1px, transparent 0)",
                backgroundSize: "24px 24px",
              }}
            />

            {/* Left Column: Mascot Visual Stage */}
            <div className="relative lg:col-span-5 flex flex-col items-center justify-end pt-10 pb-6 lg:py-10 px-6 min-h-[360px] sm:min-h-[420px]">
              {/* Spotlight Glow Behind Mascot */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-72 h-72 rounded-full bg-yupo-blue/40 blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-52 h-52 rounded-full bg-yupo-yellow/25 blur-3xl bottom-10 left-1/2 -translate-x-1/2 group-hover:bg-yupo-yellow/35 transition-colors duration-700"
              />

              {/* Subtle Ring Pedestal */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-8 w-56 h-8 rounded-full bg-yupo-yellow/20 blur-md"
              />

              {/* Interactive Parallax Mascot */}
              <div
                className="relative w-64 h-80 sm:w-72 sm:h-96 transition-transform duration-300 ease-out will-change-transform"
                style={{
                  transform: `translate3d(${tilt.x}px, ${tilt.y}px, 0)`,
                }}
              >
                <Image
                  src={MASCOT_IMAGE}
                  alt="Official YUP-O Youth Mascot"
                  fill
                  priority
                  className="object-contain drop-shadow-[0_22px_35px_rgba(0,0,0,0.55)] transition-transform duration-500 group-hover:-translate-y-2"
                />
              </div>

              {/* Mascot Badge */}
              <div className="relative z-10 mt-2 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-yupo-yellow">
                <Sparkles size={12} />
                Official YUP-O Mascot
              </div>
            </div>

            {/* Right Column: Editorial Intro + Interactive Quick Guide */}
            <div className="relative lg:col-span-7 p-8 sm:p-10 md:p-14 z-20 space-y-6">
              <div>
                <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-yupo-yellow mb-2.5">
                  Meet the Spirit of Tabuk Youth
                </span>
                <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter uppercase leading-[0.98] text-white [-webkit-text-stroke:1px_currentColor]">
                  PEACE STARTS{" "}
                  <span className="text-yupo-yellow">WITH US.</span>
                </h2>
              </div>

              {/* Interactive Speech Bubble */}
              <div className="relative p-5 sm:p-6 rounded-2xl bg-white/[0.07] border border-white/15 backdrop-blur-md shadow-inner">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-yupo-yellow text-yupo-navy flex items-center justify-center shrink-0 mt-0.5">
                    <MessageCircle size={16} />
                  </div>
                  <div className="space-y-3">
                    <p className="text-sm sm:text-base text-gray-100 leading-relaxed font-medium">
                      &ldquo;{activePrompt.reply}&rdquo;
                    </p>
                    <Link
                      href={activePrompt.ctaHref}
                      className="group/cta inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-yupo-yellow hover:text-white transition-colors"
                    >
                      {activePrompt.ctaLabel}
                      <ArrowUpRight
                        size={15}
                        className="transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Topic Selector Pills */}
              <div className="space-y-2.5">
                <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gray-400">
                  Ask Our Mascot Anything:
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {mascotPrompts.map((prompt) => {
                    const isSelected = activePrompt.id === prompt.id;
                    return (
                      <button
                        key={prompt.id}
                        type="button"
                        onClick={() => setActivePrompt(prompt)}
                        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all ${
                          isSelected
                            ? "bg-yupo-yellow text-yupo-navy shadow-[0_8px_24px_-6px_rgba(250,204,21,0.5)]"
                            : "bg-white/10 text-gray-200 border border-white/15 hover:bg-white/20 hover:text-white"
                        }`}
                      >
                        {prompt.icon}
                        <span>{prompt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}