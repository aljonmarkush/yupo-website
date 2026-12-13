"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

// Replace these 5 paths with your own images in /public/images/
const heroImages = [
  "/images/hero/image1.jpg",
  "/images/hero/img2.jpg",
  "/images/hero/img3.jpg",
  "/images/hero/img4.jpg",
  "/images/hero/img5.jpg",
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? heroImages.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % heroImages.length);
  };

  return (
    <section className="relative h-screen w-full flex items-end overflow-hidden bg-yupo-navy">
      {/* Background Image Carousel */}
      <div className="absolute inset-0 z-0">
        {/* Top subtle gradient (keeps navbar readable) */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-yupo-navy/80 to-transparent z-10 pointer-events-none" />
        {/* Bottom-up gradient (keeps faces clear, text readable at bottom) */}
        <div className="absolute inset-0 bg-gradient-to-t from-yupo-navy via-yupo-navy/65 to-transparent z-10 pointer-events-none" />

        {heroImages.map((src, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 w-full h-full bg-cover bg-center transition-all duration-1000 ease-in-out ${
              idx === currentIndex
                ? "opacity-100 scale-105"
                : "opacity-0 scale-100"
            }`}
            style={{ backgroundImage: `url('${src}')` }}
          />
        ))}
      </div>

      {/* Hero Content (Anchored to Bottom) */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full pb-12 md:pb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          {/* Left: Compact Headline & Quote */}
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tighter leading-[0.95] mb-4 font-sans">
              YOUTH UNITED{" "}
              <span className="text-yupo-yellow">FOR PEACE.</span>
            </h1>

            <p className="max-w-xl text-sm sm:text-base text-gray-200 font-medium mb-6 leading-relaxed">
              “Empowering young people to lead, serve, connect, and create
              meaningful change in our communities.”
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href="#membership"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-yupo-yellow text-yupo-navy font-black text-xs sm:text-sm tracking-wider uppercase rounded-xl hover:bg-yellow-400 transition-all transform hover:-translate-y-0.5 shadow-xl"
              >
                JOIN YUP-O <ArrowRight size={17} />
              </Link>
              <Link
                href="/work-in-progress"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-white/10 border border-white/30 text-white font-bold text-xs sm:text-sm tracking-wider uppercase rounded-xl hover:bg-white/20 hover:border-white transition-all backdrop-blur-sm"
              >
                EXPLORE OUR INITIATIVES
              </Link>
            </div>
          </div>

          {/* Right: Carousel Controls */}
          <div className="flex items-center justify-between lg:justify-end gap-5">
            {/* Indicator Dots */}
            <div className="flex items-center gap-2">
              {heroImages.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? "w-8 bg-yupo-yellow"
                      : "w-2 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>

            {/* Prev / Next Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="p-2.5 rounded-full bg-white/10 border border-white/20 text-white hover:bg-yupo-yellow hover:text-yupo-navy hover:border-yupo-yellow transition-all backdrop-blur-sm"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="p-2.5 rounded-full bg-white/10 border border-white/20 text-white hover:bg-yupo-yellow hover:text-yupo-navy hover:border-yupo-yellow transition-all backdrop-blur-sm"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}