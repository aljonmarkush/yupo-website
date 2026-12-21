"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";

const SESSION_KEY = "yupo_site_loader_seen_v1";
// Set to false if you want the loader to play on every full page refresh
const SHOW_ONCE_PER_SESSION = true;

export default function SiteLoader() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(true);
  const [fading, setFading] = useState(false);
  const [progress, setProgress] = useState(14);

  useEffect(() => {
    // Skip preloader on the admin portal
    if (pathname?.startsWith("/admin")) {
      setMounted(false);
      return;
    }

    if (SHOW_ONCE_PER_SESSION) {
      try {
        if (sessionStorage.getItem(SESSION_KEY)) {
          setMounted(false);
          return;
        }
        sessionStorage.setItem(SESSION_KEY, "true");
      } catch {
        // Ignore restricted storage environments
      }
    }

    document.body.style.overflow = "hidden";

    const step1 = setTimeout(() => setProgress(52), 180);
    const step2 = setTimeout(() => setProgress(86), 560);
    const step3 = setTimeout(() => setProgress(100), 920);
    const fadeTimer = setTimeout(() => setFading(true), 1150);
    const removeTimer = setTimeout(() => {
      setMounted(false);
      document.body.style.overflow = "";
    }, 1650);

    return () => {
      clearTimeout(step1);
      clearTimeout(step2);
      clearTimeout(step3);
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
      document.body.style.overflow = "";
    };
  }, [pathname]);

  if (!mounted) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Youth United for Peace Organization"
      className={`fixed inset-0 z-[100] bg-[#050914] text-white flex flex-col items-center justify-center px-6 overflow-hidden transition-opacity duration-500 ease-out ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Background Dot Grid & Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-yupo-blue/20 via-[#050914] to-[#050914]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[440px] h-[440px] rounded-full bg-yupo-blue/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-64 h-64 rounded-full bg-yupo-yellow/10 blur-3xl translate-y-16"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.85) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Center Graphic Emblem */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center mb-8">
          {/* Outer Dashed Orbital Ring */}
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            className="absolute inset-0 w-full h-full animate-spin"
            style={{ animationDuration: "14s" }}
          >
            <circle
              cx="100"
              cy="100"
              r="92"
              fill="none"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1.5"
              strokeDasharray="6 10"
            />
            <circle
              cx="100"
              cy="8"
              r="3.5"
              fill="#FACC15"
            />
          </svg>

          {/* Inner Counter-Rotating Arc Ring */}
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            className="absolute inset-3 w-[calc(100%-1.5rem)] h-[calc(100%-1.5rem)] animate-spin"
            style={{
              animationDuration: "3.2s",
              animationDirection: "reverse",
            }}
          >
            <defs>
              <linearGradient id="yupoLoaderArc" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FACC15" />
                <stop offset="55%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="rgba(37,99,235,0)" />
              </linearGradient>
            </defs>
            <circle
              cx="100"
              cy="100"
              r="86"
              fill="none"
              stroke="url(#yupoLoaderArc)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="240 300"
            />
          </svg>

          {/* Circularly Clipped YUP-O Emblem */}
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden ring-2 ring-white/15 shadow-[0_0_50px_-10px_rgba(250,204,21,0.35)]">
            <Image
              src="/images/logo/YUP-O_LOGO.png"
              alt="YUP-O Official Logo"
              fill
              priority
              sizes="128px"
              className="object-cover scale-[1.05]"
            />
          </div>
        </div>

        {/* Wordmark */}
        <h1 className="font-sans text-2xl sm:text-3xl font-black tracking-tighter uppercase text-white mb-1.5">
          YUP-<span className="text-yupo-yellow">O</span>
        </h1>
        <p className="text-[11px] font-mono uppercase tracking-[0.26em] text-gray-400 text-center mb-7">
          Tabuk City, Kalinga
        </p>

        {/* Progress Bar */}
        <div className="w-52 sm:w-60 space-y-2">
          <div className="h-[3px] w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-yupo-blue via-yupo-yellow to-yupo-yellow transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">
            <span>Loading</span>
            <span className="text-yupo-yellow font-bold">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}