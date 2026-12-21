"use client";

import React, { useEffect, useRef, useState } from "react";

type RevealVariant = "up" | "zoom" | "blur" | "pan-left" | "pan-right";

interface RevealOnScrollProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
}

const hiddenClasses: Record<RevealVariant, string> = {
  up: "opacity-0 translate-y-10",
  zoom: "opacity-0 scale-[0.95] translate-y-6",
  blur: "opacity-0 blur-sm scale-[0.98] translate-y-4",
  "pan-left": "opacity-0 translate-x-10",
  "pan-right": "opacity-0 -translate-x-10",
};

const visibleClasses =
  "opacity-100 translate-y-0 translate-x-0 scale-100 blur-0";

export default function RevealOnScroll({
  children,
  variant = "up",
  delay = 0,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Reveal immediately if reduced motion is enabled or IntersectionObserver is unavailable
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    // Reveal immediately if already inside or above the viewport on mount
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0, rootMargin: "0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
        visible
          ? visibleClasses
          : `will-change-transform ${hiddenClasses[variant]}`
      }`}
    >
      {children}
    </div>
  );
}

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] pointer-events-none bg-transparent"
    >
      <div
        className="h-full bg-gradient-to-r from-yupo-blue via-yupo-yellow to-amber-300 transition-[width] duration-75 ease-out shadow-[0_0_12px_rgba(250,204,21,0.7)]"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}