"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Play,
  Pause,
  ArrowUpRight,
  Sparkles,
  Flame,
  Radio,
  Film,
  Zap,
  ChevronRight,
} from "lucide-react";

type CameraMove = "dolly-in" | "whip-pan" | "crane-drift" | "pull-back";
type TransitionType = "diagonal-wipe" | "curtain-split" | "iris-expand" | "slide-cut";

interface ReelScene {
  id: string;
  sceneCode: string;
  cameraLabel: string;
  cameraMove: CameraMove;
  transition: TransitionType;
  category: string;
  headlineTop: string;
  headlineAccent: string;
  subcopy: string;
  statLabel: string;
  statValue: string;
  dateTag: string;
  href: string;
  image: string;
  accentGradient: string;
}

const SLIDE_DURATION = 5500;

// Swap image paths with your real YUP-O event photos in /public/images/hero/
const reelScenes: ReelScene[] = [
  {
    id: "summit",
    sceneCode: "SCN 01",
    cameraLabel: "DOLLY ZOOM • 24MM",
    cameraMove: "dolly-in",
    transition: "diagonal-wipe",
    category: "Flagship Leadership",
    headlineTop: "YOUTH SUMMIT",
    headlineAccent: "TABUK 2026.",
    subcopy:
      "Student councils, campus leaders, and youth advocates uniting for ethical governance, dialogue, and action across Kalinga.",
    statLabel: "CAMPUS NETWORK",
    statValue: "20+ SCHOOLS",
    dateTag: "FEATURED REEL",
    href: "/programs",
    image: "/images/hero/hero-2.jpg",
    accentGradient: "from-yupo-blue/65 via-yupo-navy/45 to-[#050914]",
  },
  {
    id: "eco",
    sceneCode: "SCN 02",
    cameraLabel: "WHIP PAN • 35MM",
    cameraMove: "whip-pan",
    transition: "curtain-split",
    category: "Community Action",
    headlineTop: "GREEN TABUK",
    headlineAccent: "IN MOTION.",
    subcopy:
      "Youth-led watershed protection, tree-planting drives, and barangay clean-ups turning climate concern into real ground impact.",
    statLabel: "ACTIVE VOLUNTEERS",
    statValue: "150+ YOUTH",
    dateTag: "TRENDING NOW",
    href: "/work-in-progress",
    image: "/images/hero/hero-3.jpg",
    accentGradient: "from-emerald-900/55 via-yupo-navy/50 to-[#050914]",
  },
  {
    id: "tech",
    sceneCode: "SCN 03",
    cameraLabel: "CRANE DRIFT • 50MM",
    cameraMove: "crane-drift",
    transition: "iris-expand",
    category: "Innovation & Media",
    headlineTop: "CREATIVE TECH",
    headlineAccent: "BOOTCAMP.",
    subcopy:
      "Equipping young storytellers with digital literacy, visual design workflows, and modern tools to amplify peace advocacy online.",
    statLabel: "SKILL TRACKS",
    statValue: "04 LABS",
    dateTag: "OPEN TRACK",
    href: "/programs",
    image: "/images/hero/hero-4.jpg",
    accentGradient: "from-indigo-900/60 via-yupo-navy/50 to-[#050914]",
  },
  {
    id: "board",
    sceneCode: "SCN 04",
    cameraLabel: "PULL BACK • WIDE",
    cameraMove: "pull-back",
    transition: "slide-cut",
    category: "New Executive Board",
    headlineTop: "NEXT-GEN",
    headlineAccent: "LEADERSHIP.",
    subcopy:
      "Meet the newly appointed executive officers, directorates, and school representatives steering YUP-O's city-wide mission.",
    statLabel: "EXECUTIVE & DIRECTORS",
    statValue: "20 LEADERS",
    dateTag: "JUST UPDATED",
    href: "/leadership",
    image: "/images/hero/hero-5.jpg",
    accentGradient: "from-yupo-blue/60 via-[#0b132b]/55 to-[#050914]",
  },
];

const kineticRibbon = [
  "AUTO-EDIT STUDIO",
  "YOUTH UNITED FOR PEACE",
  "TABUK CITY MOVEMENTS",
  "LEADERSHIP • SERVICE • TECH",
  "PEACEBUILDING IN ACTION",
];

export default function CinematicShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [cutFlash, setCutFlash] = useState(false);
  const [timecode, setTimecode] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement>(null);

  const activeScene = reelScenes[activeIdx];
  const prevScene = prevIdx !== null ? reelScenes[prevIdx] : null;

  const triggerCut = (nextIndex: number) => {
    if (nextIndex === activeIdx) return;
    setPrevIdx(activeIdx);
    setActiveIdx(nextIndex);
    setCutFlash(true);
    setTimeout(() => setCutFlash(false), 260);
  };

  // Auto-editing scene director loop
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIdx((current) => {
        const next = (current + 1) % reelScenes.length;
        setPrevIdx(current);
        setCutFlash(true);
        setTimeout(() => setCutFlash(false), 260);
        return next;
      });
    }, SLIDE_DURATION);

    return () => clearInterval(timer);
  }, [isPaused]);

  // Live HUD timecode ticker (24fps feel)
  useEffect(() => {
    if (isPaused) return;
    const tick = setInterval(() => {
      setTimecode((t) => (t + 1) % 2400);
    }, 80);
    return () => clearInterval(tick);
  }, [isPaused]);

  // Subtle interactive mouse parallax on the cinema canvas
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: normX * -18, y: normY * -12 });
  };

  const handleMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
    setIsPaused(false);
  };

  const formattedTimecode = () => {
    const mins = String(Math.floor(timecode / 600)).padStart(2, "0");
    const secs = String(Math.floor((timecode % 600) / 10)).padStart(2, "0");
    const frames = String((timecode % 10) * 2).padStart(2, "0");
    return `00:${mins}:${secs}:${frames}`;
  };

  return (
    <section className="relative bg-[#050914] text-white overflow-hidden">
      {/* Kinetic Editorial Ticker */}
      <div className="border-y border-white/10 bg-[#070d1f] py-3 overflow-hidden select-none">
        <div className="flex w-max animate-cinemaMarquee hover:[animation-play-state:paused]">
          {[...kineticRibbon, ...kineticRibbon, ...kineticRibbon].map(
            (text, idx) => (
              <div
                key={idx}
                className="flex items-center gap-6 px-6 text-[11px] font-mono font-bold tracking-[0.26em] uppercase text-white/75"
              >
                <Zap size={12} className="text-yupo-yellow fill-yupo-yellow" />
                <span>{text}</span>
              </div>
            )
          )}
        </div>
      </div>

      {/* Main Studio Wrapper */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 py-16 md:py-24">
        {/* Section Director Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 backdrop-blur-md mb-4">
              <span className="w-2 h-2 rounded-full bg-yupo-yellow animate-ping" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-yellow">
                Live Auto-Edit Reel • Trending Pulse
              </span>
            </div>
            <h2 className="font-sans text-3xl sm:text-5xl md:text-6xl font-black tracking-tighter uppercase leading-[0.95]">
              STORIES IN{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yupo-yellow via-amber-200 to-white">
                MOTION.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 font-mono text-[11px] text-gray-300">
              <Film size={13} className="text-yupo-yellow" />
              <span>{formattedTimecode()}</span>
            </div>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Play auto-edit reel" : "Pause auto-edit reel"}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-yupo-yellow hover:text-yupo-navy border border-white/15 text-xs font-bold uppercase tracking-wider transition-all"
            >
              {isPaused ? <Play size={14} /> : <Pause size={14} />}
              {isPaused ? "Resume Reel" : "Auto-Editing"}
            </button>
          </div>
        </div>

        {/* ============================================================
            CINEMATIC AUTO-EDITING STAGE (Higgsfield-Inspired Viewport)
           ============================================================ */}
        <div
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={handleMouseLeave}
          className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-[2rem] overflow-hidden border border-white/15 bg-[#070d1f] shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85)] group"
        >
          {/* Previous Scene Backing Layer (prevents blank flash during wipes) */}
          {prevScene && (
            <div className="absolute inset-0 z-0">
              <div
                className="w-full h-full bg-cover bg-center scale-110 opacity-70"
                style={{
                  backgroundImage: `url('${prevScene.image}'), url('/images/logo/YUP-O_LOGO.png')`,
                }}
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t ${prevScene.accentGradient}`}
              />
            </div>
          )}

          {/* Active Scene Layer with Dynamic Camera Rig + Clip-Path Transition */}
          <div
            key={activeScene.id}
            className={`absolute inset-0 z-10 trans-${activeScene.transition}`}
          >
            {/* Interactive Mouse Parallax Wrapper */}
            <div
              className="absolute -inset-6 transition-transform duration-300 ease-out will-change-transform"
              style={{
                transform: `translate3d(${mouseOffset.x}px, ${mouseOffset.y}px, 0)`,
              }}
            >
              {/* Camera Movement Layer */}
              <div
                className={`w-full h-full bg-cover bg-center cam-${activeScene.cameraMove}`}
                style={{
                  backgroundImage: `url('${activeScene.image}'), url('/images/logo/YUP-O_LOGO.png')`,
                }}
              />
            </div>

            {/* Atmospheric Color Grade & Vignette */}
            <div
              className={`absolute inset-0 bg-gradient-to-t ${activeScene.accentGradient}`}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050914]/90 via-[#050914]/35 to-transparent" />
          </div>

          {/* Subtle Film Grain + Kinetic Grid Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 opacity-[0.07] mix-blend-overlay"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.6) 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Shutter Cut Flash Effect on Scene Switch */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-30 bg-white transition-opacity duration-200 ${
              cutFlash ? "opacity-25" : "opacity-0"
            }`}
          />

          {/* Oversized Kinetic Watermark Typography (Background Depth) */}
          <div
            aria-hidden="true"
            key={`bg-${activeScene.id}`}
            className="pointer-events-none absolute -right-8 top-1/2 -translate-y-1/2 z-20 hidden lg:block select-none animate-watermarkDrift"
          >
            <span className="font-sans text-[11rem] font-black uppercase tracking-tighter text-white/[0.045] leading-none">
              {activeScene.sceneCode}
            </span>
          </div>

          {/* Top Director HUD Bar */}
          <div className="absolute top-5 left-5 right-5 sm:top-7 sm:left-8 sm:right-8 z-30 flex items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yupo-yellow text-yupo-navy text-[10px] font-black uppercase tracking-widest shadow-md">
                <Radio size={11} className="animate-pulse" />
                {activeScene.sceneCode}
              </span>
              <span className="px-3 py-1 rounded-full bg-black/45 border border-white/15 backdrop-blur-md text-[10px] font-mono font-bold uppercase tracking-widest text-white/90">
                {activeScene.cameraLabel}
              </span>
            </div>

            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/45 border border-white/15 backdrop-blur-md text-[10px] font-mono uppercase tracking-widest text-yupo-yellow">
              <Sparkles size={11} />
              {activeScene.dateTag}
            </span>
          </div>

          {/* Center-Bottom Kinetic Editorial Overlay */}
          <div className="absolute inset-x-0 bottom-0 z-30 p-6 sm:p-10 lg:p-12 flex flex-col justify-end">
            <div
              key={`copy-${activeScene.id}`}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8"
            >
              {/* Masked Kinetic Title & Story */}
              <div className="lg:col-span-8 space-y-3">
                <div className="overflow-hidden">
                  <span className="inline-block text-xs font-mono font-bold uppercase tracking-[0.22em] text-yupo-yellow animate-maskUp">
                    {activeScene.category}
                  </span>
                </div>

                <h3 className="font-sans text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter uppercase leading-[0.92]">
                  <span className="block overflow-hidden">
                    <span className="block animate-maskUp">
                      {activeScene.headlineTop}
                    </span>
                  </span>
                  <span className="block overflow-hidden">
                    <span className="block text-yupo-yellow animate-maskUpDelay">
                      {activeScene.headlineAccent}
                    </span>
                  </span>
                </h3>

                <p className="max-w-xl text-gray-200/90 text-sm sm:text-base leading-relaxed animate-fadeUpDelay">
                  {activeScene.subcopy}
                </p>
              </div>

              {/* Right Floating Metric & Magnetic Action */}
              <div className="lg:col-span-4 flex flex-row lg:flex-col items-center lg:items-end justify-between gap-4 animate-fadeUpDelay">
                <div className="px-4 py-3 rounded-2xl bg-white/[0.08] border border-white/15 backdrop-blur-md text-left lg:text-right">
                  <span className="block text-[10px] font-mono uppercase tracking-widest text-gray-300">
                    {activeScene.statLabel}
                  </span>
                  <span className="text-xl sm:text-2xl font-black tracking-tight text-white">
                    {activeScene.statValue}
                  </span>
                </div>

                <Link
                  href={activeScene.href}
                  className="group/btn inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-yupo-yellow text-yupo-navy font-black text-xs uppercase tracking-wider hover:bg-white transition-all shadow-xl hover:-translate-y-0.5"
                >
                  Explore Story
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>

            {/* AI Timeline Scrubber Bar */}
            <div className="grid grid-cols-4 gap-2.5 sm:gap-4 pt-4 border-t border-white/15">
              {reelScenes.map((scene, idx) => {
                const isCurrent = idx === activeIdx;
                const isPast = idx < activeIdx;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => triggerCut(idx)}
                    className="group/tab text-left focus:outline-none"
                  >
                    <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden mb-2">
                      {isCurrent ? (
                        <div
                          key={`bar-${activeIdx}-${isPaused}`}
                          className="h-full bg-gradient-to-r from-yupo-yellow via-amber-300 to-white rounded-full animate-timelineFill"
                          style={{
                            animationDuration: `${SLIDE_DURATION}ms`,
                            animationPlayState: isPaused ? "paused" : "running",
                          }}
                        />
                      ) : (
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            isPast
                              ? "w-full bg-yupo-yellow/60"
                              : "w-0 group-hover/tab:w-1/3 bg-white/40"
                          }`}
                        />
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`text-[10px] sm:text-xs font-bold uppercase tracking-wider truncate transition-colors ${
                          isCurrent
                            ? "text-white"
                            : "text-white/45 group-hover/tab:text-white/80"
                        }`}
                      >
                        {scene.headlineTop}
                      </span>
                      <span className="hidden md:inline text-[9px] font-mono text-white/40">
                        0{idx + 1}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ============================================================
            ASYMMETRIC EDITORIAL TRENDING BENTO GRID
           ============================================================ */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Editorial Feature Tile (Left 7 cols) */}
          <div className="md:col-span-7 relative rounded-3xl p-7 sm:p-8 bg-gradient-to-br from-[#0e1a3a] via-[#091229] to-[#060b18] border border-white/10 overflow-hidden flex flex-col justify-between group hover:border-yupo-yellow/40 transition-all duration-500">
            <div className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-yupo-blue/25 blur-3xl group-hover:bg-yupo-yellow/15 transition-colors duration-700" />

            <div className="relative z-10 flex items-center justify-between mb-6">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-yupo-yellow">
                <Flame size={13} />
                Editorial Spotlight
              </span>
              <span className="text-[10px] font-mono text-white/50 uppercase tracking-widest">
                SYNCED WITH REEL
              </span>
            </div>

            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight leading-tight mb-3">
                Turning Tabuk City Youth Energy Into{" "}
                <span className="text-yupo-yellow">Measurable Impact.</span>
              </h3>
              <p className="text-gray-300/85 text-sm leading-relaxed max-w-xl mb-6">
                Every frame in our reel comes from real student collaborations—
                from leadership summits and tree-planting drives to digital
                storytelling labs across 20+ partner schools.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
              {reelScenes.map((scene, idx) => (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => triggerCut(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all ${
                    idx === activeIdx
                      ? "bg-yupo-yellow text-yupo-navy shadow-md"
                      : "bg-white/[0.06] text-white/75 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  {scene.category}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Queue & Quick Jump Cards (Right 5 cols) */}
          <div className="md:col-span-5 grid grid-cols-1 gap-4">
            {reelScenes
              .filter((_, idx) => idx !== activeIdx)
              .slice(0, 2)
              .map((scene) => {
                const realIdx = reelScenes.findIndex((s) => s.id === scene.id);
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => triggerCut(realIdx)}
                    className="relative text-left p-5 rounded-3xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-yupo-yellow/40 transition-all duration-300 overflow-hidden group/card flex items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 relative z-10">
                      <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-yupo-yellow">
                        <span>UP NEXT • {scene.sceneCode}</span>
                        <span className="text-white/40">•</span>
                        <span className="text-white/60">{scene.cameraLabel.split("•")[0]}</span>
                      </div>
                      <h4 className="text-base sm:text-lg font-black uppercase tracking-tight text-white group-hover/card:text-yupo-yellow transition-colors">
                        {scene.headlineTop} {scene.headlineAccent}
                      </h4>
                      <p className="text-xs text-gray-400 line-clamp-1">
                        {scene.subcopy}
                      </p>
                    </div>

                    <div className="w-10 h-10 rounded-full bg-white/10 group-hover/card:bg-yupo-yellow group-hover/card:text-yupo-navy flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover/card:translate-x-1">
                      <ChevronRight size={18} />
                    </div>
                  </button>
                );
              })}

            {/* Micro CTA Strip */}
            <Link
              href="/#membership"
              className="p-5 rounded-3xl bg-yupo-yellow text-yupo-navy flex items-center justify-between gap-4 hover:brightness-105 transition-all group/join shadow-lg"
            >
              <div>
                <span className="block text-[10px] font-mono font-bold uppercase tracking-widest opacity-75">
                  Be Part of the Next Cut
                </span>
                <span className="text-base sm:text-lg font-black uppercase tracking-tight">
                  Join the YUP-O Movement
                </span>
              </div>
              <div className="w-10 h-10 rounded-full bg-yupo-navy text-yupo-yellow flex items-center justify-center flex-shrink-0 transition-transform group-hover/join:rotate-45">
                <ArrowUpRight size={18} />
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* ============================================================
          CINEMATIC CAMERA, WIPE & KINETIC TEXT KEYFRAMES
         ============================================================ */}
      <style jsx>{`
        /* Camera Movements */
        @keyframes camDollyIn {
          0% {
            transform: scale(1.02) translate3d(0, 0, 0);
          }
          100% {
            transform: scale(1.16) translate3d(-1.5%, -1%, 0);
          }
        }
        @keyframes camWhipPan {
          0% {
            transform: scale(1.18) translate3d(-4%, 0, 0);
          }
          15% {
            transform: scale(1.13) translate3d(1%, -0.5%, 0);
          }
          100% {
            transform: scale(1.1) translate3d(3%, 0.5%, 0);
          }
        }
        @keyframes camCraneDrift {
          0% {
            transform: scale(1.15) translate3d(0, 3%, 0);
          }
          100% {
            transform: scale(1.06) translate3d(0, -2.5%, 0);
          }
        }
        @keyframes camPullBack {
          0% {
            transform: scale(1.2) translate3d(1%, -1%, 0);
          }
          100% {
            transform: scale(1.03) translate3d(-1%, 1%, 0);
          }
        }

        .cam-dolly-in {
          animation: camDollyIn 6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .cam-whip-pan {
          animation: camWhipPan 6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .cam-crane-drift {
          animation: camCraneDrift 6s ease-out forwards;
        }
        .cam-pull-back {
          animation: camPullBack 6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        /* Creative Clip-Path Scene Cuts */
        @keyframes diagonalWipe {
          0% {
            clip-path: polygon(0 0, 0 0, 0 100%, 0 100%);
          }
          100% {
            clip-path: polygon(0 0, 130% 0, 100% 100%, 0 100%);
          }
        }
        @keyframes curtainSplit {
          0% {
            clip-path: inset(0 50% 0 50%);
          }
          100% {
            clip-path: inset(0 0% 0 0%);
          }
        }
        @keyframes irisExpand {
          0% {
            clip-path: circle(8% at 50% 50%);
          }
          100% {
            clip-path: circle(120% at 50% 50%);
          }
        }
        @keyframes slideCut {
          0% {
            clip-path: inset(100% 0 0 0);
          }
          100% {
            clip-path: inset(0 0 0 0);
          }
        }

        .trans-diagonal-wipe {
          animation: diagonalWipe 0.85s cubic-bezier(0.76, 0, 0.24, 1) forwards;
        }
        .trans-curtain-split {
          animation: curtainSplit 0.75s cubic-bezier(0.76, 0, 0.24, 1) forwards;
        }
        .trans-iris-expand {
          animation: irisExpand 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .trans-slide-cut {
          animation: slideCut 0.75s cubic-bezier(0.76, 0, 0.24, 1) forwards;
        }

        /* Kinetic Typography & UI Motion */
        @keyframes maskUp {
          0% {
            transform: translateY(110%);
            opacity: 0;
          }
          100% {
            transform: translateY(0%);
            opacity: 1;
          }
        }
        @keyframes fadeUp {
          0% {
            transform: translateY(18px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }
        @keyframes watermarkDrift {
          0% {
            transform: translateY(-45%) translateX(30px);
            opacity: 0;
          }
          100% {
            transform: translateY(-50%) translateX(0);
            opacity: 1;
          }
        }
        @keyframes timelineFill {
          0% {
            width: 0%;
          }
          100% {
            width: 100%;
          }
        }
        @keyframes cinemaMarquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }

        .animate-maskUp {
          animation: maskUp 0.65s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-maskUpDelay {
          animation: maskUp 0.75s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both;
        }
        .animate-fadeUpDelay {
          animation: fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.18s both;
        }
        .animate-watermarkDrift {
          animation: watermarkDrift 1.1s ease-out forwards;
        }
        .animate-timelineFill {
          animation-name: timelineFill;
          animation-timing-function: linear;
          animation-fill-mode: forwards;
        }
        .animate-cinemaMarquee {
          animation: cinemaMarquee 26s linear infinite;
        }
      `}</style>
    </section>
  );
}