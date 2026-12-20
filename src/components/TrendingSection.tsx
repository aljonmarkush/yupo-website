"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Flame,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Calendar,
  Sparkles,
  TrendingUp,
} from "lucide-react";

interface TrendingItem {
  id: number;
  tag: string;
  badge: string;
  title: string;
  summary: string;
  date: string;
  metric: string;
  href: string;
  image: string;
}

const rotatingPhrases = [
  "BUILDING PEACE.",
  "LEADING CHANGE.",
  "UNITING TABUK YOUTH.",
  "INNOVATING TOGETHER.",
];

const trendingItems: TrendingItem[] = [
  {
    id: 1,
    tag: "TRENDING #01",
    badge: "Leadership",
    title: "City-Wide Youth Leadership Summit 2026",
    summary:
      "Student leaders, school organizations, and community advocates across Tabuk City gather for workshops on ethical governance and peacebuilding.",
    date: "Featured Highlight",
    metric: "20+ Partner Schools",
    href: "/programs",
    image: "/images/logo/YUP-O_LOGO.png", // Swap with event photo e.g. /images/hero/hero-2.jpg
  },
  {
    id: 2,
    tag: "TRENDING #02",
    badge: "Community Drive",
    title: "Green Tabuk: Youth Tree-Planting & Clean-Up",
    summary:
      "Mobilizing youth volunteers from barangays and campuses to protect local watersheds and champion sustainable environmental action.",
    date: "Ongoing Initiative",
    metric: "100+ Youth Volunteers",
    href: "/work-in-progress",
    image: "/images/logo/YUP-O_LOGO.png",
  },
  {
    id: 3,
    tag: "TRENDING #03",
    badge: "Innovation & Tech",
    title: "Digital Literacy & Creative Media Bootcamp",
    summary:
      "Equipping young changemakers with hands-on skills in digital storytelling, design, and responsible online advocacy.",
    date: "Upcoming Track",
    metric: "Open for Registration",
    href: "/programs",
    image: "/images/logo/YUP-O_LOGO.png",
  },
  {
    id: 4,
    tag: "TRENDING #04",
    badge: "Membership",
    title: "New Executive Board & Directorate Announced",
    summary:
      "Meet the newly inducted officers, school representatives, and directors steering YUP-O's mission across Tabuk City.",
    date: "Latest Update",
    metric: "Meet the Team",
    href: "/leadership",
    image: "/images/logo/YUP-O_LOGO.png",
  },
];

const tickerItems = [
  "PEACEBUILDING",
  "YOUTH LEADERSHIP",
  "COMMUNITY SERVICE",
  "INNOVATION & TECH",
  "TABUK CITY YOUTH",
  "VOLUNTEERISM",
  "SCHOOL NETWORKS",
];

const SLIDE_DURATION_MS = 5000;

export default function TrendingSection() {
  // Auto-rotating spotlight state
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-editing (typewriter) headline state
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Auto-cycle trending cards
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % trendingItems.length);
    }, SLIDE_DURATION_MS);

    return () => clearInterval(interval);
  }, [isPaused]);

  // Smooth typewriter / auto-editing loop
  useEffect(() => {
    const currentPhrase = rotatingPhrases[phraseIndex];
    const typingSpeed = isDeleting ? 45 : 85;

    const timeout = setTimeout(() => {
      if (!isDeleting && typedText.length < currentPhrase.length) {
        setTypedText(currentPhrase.slice(0, typedText.length + 1));
      } else if (!isDeleting && typedText.length === currentPhrase.length) {
        setTimeout(() => setIsDeleting(true), 1600);
      } else if (isDeleting && typedText.length > 0) {
        setTypedText(currentPhrase.slice(0, typedText.length - 1));
      } else if (isDeleting && typedText.length === 0) {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % rotatingPhrases.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, phraseIndex]);

  const activeItem = trendingItems[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? trendingItems.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % trendingItems.length);
  };

  return (
    <section className="relative bg-gray-50 text-yupo-navy overflow-hidden border-y border-gray-200/80">
      {/* Youthful Animated Marquee Strip */}
      <div className="bg-yupo-navy text-white py-3 overflow-hidden border-b border-white/10">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[...tickerItems, ...tickerItems, ...tickerItems].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-6 px-6 text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-white/85"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-yupo-yellow" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Trending Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        {/* Header with Auto-Editing Tagline */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-yupo-yellow/20 border border-yupo-yellow/40 text-yupo-navy mb-4">
              <Flame size={14} className="text-yupo-blue animate-pulse" />
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest">
                Trending Now at YUP-O
              </span>
            </div>

            <h2 className="font-sans text-3xl sm:text-5xl font-black tracking-tighter uppercase text-yupo-navy leading-[1.05] [-webkit-text-stroke:1px_currentColor]">
              WHAT&apos;S MOVING:{" "}
              <span className="text-yupo-blue block sm:inline-block min-h-[1.15em]">
                {typedText}
                <span className="inline-block w-[3px] h-[0.85em] bg-yupo-yellow ml-1 align-middle animate-blink" />
              </span>
            </h2>
          </div>

          {/* Playback Controls */}
          <div className="flex items-center gap-2.5 self-start lg:self-end">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Resume auto-rotation" : "Pause auto-rotation"}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-gray-200 text-xs font-bold uppercase tracking-wider text-yupo-navy hover:border-yupo-blue hover:text-yupo-blue transition-all shadow-sm"
            >
              {isPaused ? <Play size={14} /> : <Pause size={14} />}
              <span className="hidden sm:inline">
                {isPaused ? "Resume" : "Auto"}
              </span>
            </button>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous trending story"
              className="p-2.5 rounded-xl bg-white border border-gray-200 text-yupo-navy hover:bg-yupo-navy hover:text-white transition-all shadow-sm"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next trending story"
              className="p-2.5 rounded-xl bg-white border border-gray-200 text-yupo-navy hover:bg-yupo-navy hover:text-white transition-all shadow-sm"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Interactive Split Grid: Active Spotlight (Left) + Auto-Rotating Queue (Right) */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Left: Featured Trending Card */}
          <div
            key={activeItem.id}
            className="lg:col-span-7 relative bg-yupo-navy text-white rounded-3xl p-7 sm:p-10 overflow-hidden shadow-xl flex flex-col justify-between min-h-[380px] animate-cardEnter"
          >
            {/* Dynamic Ambient Glows */}
            <div className="pointer-events-none absolute -right-20 -top-20 w-72 h-72 rounded-full bg-yupo-blue/35 blur-3xl" />
            <div className="pointer-events-none absolute -left-16 -bottom-16 w-56 h-56 rounded-full bg-yupo-yellow/15 blur-3xl" />

            {/* Top Meta Row */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-yupo-yellow text-yupo-navy text-[10px] font-black uppercase tracking-widest">
                  {activeItem.tag}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm">
                  {activeItem.badge}
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-300">
                <Calendar size={13} className="text-yupo-yellow" />
                {activeItem.date}
              </span>
            </div>

            {/* Center Content + Visual Preview */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center my-auto">
              <div className="sm:col-span-8">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight uppercase leading-tight mb-4">
                  {activeItem.title}
                </h3>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
                  {activeItem.summary}
                </p>
              </div>

              <div className="sm:col-span-4 flex justify-start sm:justify-end">
                <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-white/10 border border-white/15 shadow-lg flex-shrink-0">
                  <Image
                    src={activeItem.image}
                    alt={activeItem.title}
                    fill
                    className="object-cover p-3"
                  />
                </div>
              </div>
            </div>

            {/* Bottom CTA & Metric */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-6 mt-6 border-t border-white/10">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-yupo-yellow">
                <TrendingUp size={15} />
                {activeItem.metric}
              </div>

              <Link
                href={activeItem.href}
                className="group inline-flex items-center gap-2 px-6 py-3 bg-yupo-yellow text-yupo-navy font-extrabold text-xs uppercase tracking-wider rounded-xl hover:bg-yellow-400 transition-all shadow-md"
              >
                Read More
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          {/* Right: Interactive Rotating Feed List */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {trendingItems.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative text-left p-5 rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isActive
                      ? "bg-white border-yupo-blue shadow-lg -translate-y-0.5"
                      : "bg-white/70 border-gray-200 hover:bg-white hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-mono font-bold uppercase tracking-widest ${
                            isActive ? "text-yupo-blue" : "text-gray-400"
                          }`}
                        >
                          0{idx + 1} • {item.badge}
                        </span>
                        {isActive && (
                          <Sparkles
                            size={12}
                            className="text-yupo-yellow animate-pulse"
                          />
                        )}
                      </div>
                      <h4
                        className={`text-sm sm:text-base font-black uppercase tracking-tight leading-snug ${
                          isActive ? "text-yupo-navy" : "text-gray-700"
                        }`}
                      >
                        {item.title}
                      </h4>
                    </div>

                    <ArrowRight
                      size={16}
                      className={`flex-shrink-0 mt-1 transition-all ${
                        isActive
                          ? "text-yupo-blue translate-x-0.5"
                          : "text-gray-300"
                      }`}
                    />
                  </div>

                  {/* Animated Auto-Progress Bar on Active Card */}
                  <div className="mt-3.5 h-1 w-full bg-gray-100 rounded-full overflow-hidden">
                    {isActive && (
                      <div
                        key={`${activeIndex}-${isPaused ? "paused" : "play"}`}
                        className="h-full bg-gradient-to-r from-yupo-blue to-yupo-yellow rounded-full animate-fillBar"
                        style={{
                          animationDuration: `${SLIDE_DURATION_MS}ms`,
                          animationPlayState: isPaused ? "paused" : "running",
                        }}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Component Scoped Keyframes */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        @keyframes blink {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0;
          }
        }
        @keyframes fillBar {
          0% {
            width: 0%;
          }
          100% {
            width: 100%;
          }
        }
        @keyframes cardEnter {
          0% {
            opacity: 0;
            transform: translateY(10px) scale(0.99);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-marquee {
          animation: marquee 24s linear infinite;
        }
        .animate-blink {
          animation: blink 0.9s step-end infinite;
        }
        .animate-fillBar {
          animation-name: fillBar;
          animation-timing-function: linear;
          animation-fill-mode: forwards;
        }
        .animate-cardEnter {
          animation: cardEnter 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </section>
  );
}