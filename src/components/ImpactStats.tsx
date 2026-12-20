"use client";

import React, { useEffect, useRef, useState } from "react";
import { Users, School, HeartHandshake, Sparkles } from "lucide-react";

interface StatItem {
  label: string;
  target: number;
  suffix: string;
  detail: string;
  barPercent: number;
  icon: React.ReactNode;
}

const statsData: StatItem[] = [
  {
    label: "Partner Schools",
    target: 21,
    suffix: "+",
    detail: "High schools, colleges & universities across Tabuk City",
    barPercent: 88,
    icon: <School size={22} />,
  },
  {
    label: "Active Youth Leaders",
    target: 500,
    suffix: "+",
    detail: "Student officers, volunteers & community advocates",
    barPercent: 94,
    icon: <Users size={22} />,
  },
  {
    label: "Community Initiatives",
    target: 35,
    suffix: "+",
    detail: "Peace dialogues, tree-planting & leadership workshops",
    barPercent: 82,
    icon: <HeartHandshake size={22} />,
  },
  {
    label: "Youth-Driven Mission",
    target: 100,
    suffix: "%",
    detail: "Built by and for the next generation of changemakers",
    barPercent: 100,
    icon: <Sparkles size={22} />,
  },
];

function AnimatedCounter({
  target,
  suffix,
  active,
  duration = 1600,
}: {
  target: number;
  suffix: string;
  active: boolean;
  duration?: number;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    let frameId: number;
    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [active, target, duration]);

  return (
    <span>
      {count.toLocaleString()}
      <span className="text-yupo-yellow">{suffix}</span>
    </span>
  );
}

export default function ImpactStats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-28 bg-yupo-navy text-white overflow-hidden"
    >
      {/* Dynamic Ambient Orbs & Subtle Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-yupo-blue/35 blur-3xl animate-pulse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-yupo-yellow/15 blur-3xl animate-pulse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <h2 className="font-sans text-3xl sm:text-5xl font-black tracking-tighter uppercase leading-[0.98] [-webkit-text-stroke:1px_currentColor]">
              IMPACT YOU CAN{" "}
              <span className="text-yupo-yellow">MEASURE.</span>
            </h2>
          </div>

          <p className="max-w-sm text-gray-300 text-sm leading-relaxed">
            From school organizations to barangay outreach, every number
            reflects real young leaders stepping up for peace and progress.
          </p>
        </div>

        {/* Animated Stat Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {statsData.map((stat, idx) => (
            <div
              key={stat.label}
              style={{ transitionDelay: inView ? `${idx * 100}ms` : "0ms" }}
              className={`transition-all duration-700 ${
                inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="group relative h-full p-7 rounded-3xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/10 hover:border-yupo-yellow/50 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 shadow-xl overflow-hidden flex flex-col justify-between">
                {/* Hover Corner Glow */}
                <div className="pointer-events-none absolute -right-10 -top-10 w-28 h-28 rounded-full bg-yupo-yellow/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div>
                  {/* Top Icon & Index */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-yupo-yellow/15 border border-yupo-yellow/30 text-yupo-yellow flex items-center justify-center group-hover:scale-110 group-hover:bg-yupo-yellow group-hover:text-yupo-navy transition-all duration-300">
                      {stat.icon}
                    </div>
                    <span className="text-[11px] font-mono font-bold text-white/35">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Counting Number */}
                  <div className="font-sans text-4xl sm:text-5xl font-black tracking-tighter text-white mb-2 tabular-nums">
                    <AnimatedCounter
                      target={stat.target}
                      suffix={stat.suffix}
                      active={inView}
                      duration={1500 + idx * 180}
                    />
                  </div>

                  {/* Label & Context */}
                  <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-yupo-yellow mb-2">
                    {stat.label}
                  </h3>
                  <p className="text-xs text-gray-300/85 leading-relaxed mb-6">
                    {stat.detail}
                  </p>
                </div>

                {/* Animated Fill Meter */}
                <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-yupo-blue via-yupo-yellow to-amber-200 rounded-full transition-all duration-[1400ms] ease-out"
                    style={{
                      width: inView ? `${stat.barPercent}%` : "0%",
                      transitionDelay: `${200 + idx * 120}ms`,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}