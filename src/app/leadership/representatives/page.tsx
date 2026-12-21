"use client";

import React from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RevealOnScroll, { ScrollProgressBar } from "@/components/RevealOnScroll";

interface OrganizationRep {
  name: string;
  representative: string;
  image: string;
}

const PLACEHOLDER_LOGO = "/images/logo/YUP-O_LOGO.png";

const representatives: OrganizationRep[] = [
  {
    name: "Red Cross Youth Community",
    representative: "",
    image: PLACEHOLDER_LOGO,
  },
  {
    name: "4-H Club",
    representative: "John D. Bulawit",
    image: PLACEHOLDER_LOGO,
  },
  {
    name: "Pag-asa Youth Organization",
    representative: "Dobie Naganag Colangan",
    image: PLACEHOLDER_LOGO,
  },
  {
    name: "Mathematics Student Organization",
    representative: "Sunshine Grace G. Apolinario",
    image: PLACEHOLDER_LOGO,
  },
];

export default function RepresentativesPage() {
  return (
    <main className="min-h-screen bg-white text-yupo-navy selection:bg-yupo-yellow selection:text-yupo-navy overflow-x-clip">
      <ScrollProgressBar />
      <Navbar />

      {/* Hero Header Banner */}
      <section className="pt-36 pb-24 bg-[#050914] text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-yupo-blue/25 via-yupo-navy/40 to-[#050914]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-yupo-blue/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-yupo-yellow/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-yupo-yellow mb-4">
            Collaborative Partners
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.95] mb-6 [-webkit-text-stroke:1px_currentColor]">
            Organization{" "}
            <span className="text-yupo-yellow">Representatives</span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-300 text-sm md:text-base leading-relaxed">
            Meet the dedicated student leaders representing our allied community
            partner organizations.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24">
        <RevealOnScroll variant="up">
          {/* Representative Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 max-w-7xl mx-auto">
            {representatives.map((org) => {
              const isPlaceholder = org.image === PLACEHOLDER_LOGO;

              return (
                <div
                  key={org.name}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="relative w-full h-[360px] md:h-[400px] rounded-2xl overflow-hidden bg-gray-100 mb-6 shadow-md border border-gray-200/80 transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">
                    {isPlaceholder ? (
                      <div className="relative w-full h-full bg-gradient-to-br from-[#070f26] via-yupo-navy to-[#0c235c] flex items-center justify-center p-6">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-[0.07]"
                          style={{
                            backgroundImage:
                              "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 0)",
                            backgroundSize: "18px 18px",
                          }}
                        />
                        <div className="relative w-36 h-36 rounded-full overflow-hidden shadow-2xl ring-2 ring-white/15 group-hover:ring-yupo-yellow/60 transition-all duration-500 group-hover:scale-105">
                          <Image
                            src={org.image}
                            alt={org.name}
                            fill
                            sizes="144px"
                            className="object-cover scale-[1.05]"
                          />
                        </div>
                      </div>
                    ) : (
                      <Image
                        src={org.image}
                        alt={org.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                  </div>

                  <h3 className="font-sans text-sm md:text-base font-black tracking-tight text-yupo-navy uppercase mb-1 leading-snug group-hover:text-yupo-blue transition-colors">
                    {org.name}
                  </h3>
                  {org.representative && (
                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">
                      {org.representative}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </RevealOnScroll>
      </div>

      <Footer />
    </main>
  );
}