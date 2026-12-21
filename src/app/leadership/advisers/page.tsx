"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RevealOnScroll, { ScrollProgressBar } from "@/components/RevealOnScroll";
import { X, ExternalLink, Building2, Mail } from "lucide-react";

interface Adviser {
  name: string;
  title: string;
  department: string;
  email: string;
  bio: string;
  image: string;
}

const PLACEHOLDER_LOGO = "/images/logo/YUP-O_LOGO.png";

const advisers: Adviser[] = [
  {
    name: "Ms. Evangeline Suma-al",
    title: "General Adviser",
    department: "City Special Concerns & Coordinating Office",
    email: "evangeline.suma-al@yupo.gov.ph",
    bio: "Ms. Evangeline Suma-al serves as the CLGU Focal Person and Adviser, guiding local government coordination and supporting youth development programs across Tabuk City.",
    image: "/images/Executive Officers/ADV1.png",
  },
  {
    name: "Mr. Rayster Ramos",
    title: "Assistant Adviser",
    department: "Operations & Youth Coordination",
    email: "rayster.ramos@yupo.gov.ph",
    bio: "Mr. Rayster Ramos provides operational support and active field mentorship, assisting the board in managing city-wide youth initiatives and grassroots peacebuilding campaigns.",
    image: PLACEHOLDER_LOGO,
  },
  {
    name: "Ms. Clark Gallema",
    title: "KKDAT Focal Person / Adviser",
    department: "Community Engagement & Advocacy",
    email: "clark.gallema@yupo.gov.ph",
    bio: "Ms. Clark Gallema contributes strategic advice on community development projects, empowering young volunteers to execute impactful outreach programs effectively.",
    image: PLACEHOLDER_LOGO,
  },
];

export default function AdvisersPage() {
  const [selectedAdviser, setSelectedAdviser] = useState<Adviser | null>(null);

  useEffect(() => {
    if (!selectedAdviser) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedAdviser(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedAdviser]);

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
            Guidance &amp; Mentorship
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.95] mb-6 [-webkit-text-stroke:1px_currentColor]">
            Board of <span className="text-yupo-yellow">Advisers</span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-300 text-sm md:text-base leading-relaxed">
            Meet our executive advisers providing strategic direction,
            oversight, and continuous mentorship for YUP-O.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24">
        <RevealOnScroll variant="up">
          {/* Advisers Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 max-w-5xl mx-auto">
            {advisers.map((adviser) => {
              const isPlaceholder = adviser.image === PLACEHOLDER_LOGO;

              return (
                <div
                  key={adviser.name}
                  onClick={() => setSelectedAdviser(adviser)}
                  className="flex flex-col items-center text-center group cursor-pointer"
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
                            src={adviser.image}
                            alt={adviser.name}
                            fill
                            sizes="144px"
                            className="object-cover scale-[1.05]"
                          />
                        </div>
                      </div>
                    ) : (
                      <Image
                        src={adviser.image}
                        alt={adviser.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    )}

                    {/* Quick View Overlay */}
                    <div className="absolute inset-0 bg-yupo-navy/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedAdviser(adviser);
                        }}
                        className="w-full py-3 bg-yupo-yellow text-yupo-navy font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-2 hover:bg-white"
                      >
                        View Profile <ExternalLink size={14} />
                      </button>
                    </div>
                  </div>

                  <h3 className="font-sans text-base md:text-lg font-black tracking-tight text-yupo-navy uppercase mb-1 leading-snug group-hover:text-yupo-blue transition-colors">
                    {adviser.name}
                  </h3>
                  <p className="text-xs text-yupo-blue font-bold uppercase tracking-wider">
                    {adviser.title}
                  </p>
                </div>
              );
            })}
          </div>
        </RevealOnScroll>
      </div>

      {/* Adviser Profile Modal */}
      {selectedAdviser && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="adviser-modal-title"
          onClick={() => setSelectedAdviser(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#050914]/75 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative border border-gray-100 flex flex-col md:flex-row"
          >
            {/* Modal Image Section */}
            <div className="relative w-full md:w-1/2 h-72 md:h-auto min-h-[300px] bg-gray-100">
              {selectedAdviser.image === PLACEHOLDER_LOGO ? (
                <div className="relative w-full h-full bg-gradient-to-br from-[#070f26] via-yupo-navy to-[#0c235c] flex items-center justify-center p-8">
                  <div className="relative w-36 h-36 rounded-full overflow-hidden shadow-2xl ring-2 ring-yupo-yellow/50">
                    <Image
                      src={selectedAdviser.image}
                      alt={selectedAdviser.name}
                      fill
                      sizes="144px"
                      className="object-cover scale-[1.05]"
                    />
                  </div>
                </div>
              ) : (
                <Image
                  src={selectedAdviser.image}
                  alt={selectedAdviser.name}
                  fill
                  className="object-cover object-top"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent md:hidden" />
              <div className="absolute bottom-4 left-4 right-4 text-white md:hidden">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest bg-yupo-yellow text-yupo-navy px-2 py-0.5 rounded">
                  {selectedAdviser.title}
                </span>
                <h3 className="text-xl font-black uppercase mt-1">
                  {selectedAdviser.name}
                </h3>
              </div>
            </div>

            {/* Modal Content Section */}
            <div className="p-6 md:p-8 flex flex-col justify-between w-full md:w-1/2 max-h-[80vh] overflow-y-auto">
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span className="hidden md:inline-block text-[10px] font-mono font-bold uppercase tracking-widest bg-yupo-yellow/25 text-yupo-navy px-2.5 py-1 rounded-md">
                    {selectedAdviser.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedAdviser(null)}
                    aria-label="Close adviser profile"
                    className="p-2 rounded-full bg-gray-100 hover:bg-yupo-navy hover:text-yupo-yellow text-yupo-navy transition-colors ml-auto shrink-0"
                  >
                    <X size={18} />
                  </button>
                </div>

                <h2
                  id="adviser-modal-title"
                  className="hidden md:block text-2xl font-black text-yupo-navy uppercase tracking-tight mb-2"
                >
                  {selectedAdviser.name}
                </h2>

                <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6">
                  {selectedAdviser.bio}
                </p>

                <div className="space-y-3 border-t border-gray-100 pt-4">
                  {selectedAdviser.department && (
                    <div className="flex items-start gap-3 text-xs text-gray-700">
                      <Building2
                        size={16}
                        className="text-yupo-blue shrink-0 mt-0.5"
                      />
                      <div>
                        <span className="font-bold block text-yupo-navy">
                          Office / Department
                        </span>
                        {selectedAdviser.department}
                      </div>
                    </div>
                  )}

                  {selectedAdviser.email && (
                    <div className="flex items-start gap-3 text-xs text-gray-700">
                      <Mail
                        size={16}
                        className="text-yupo-blue shrink-0 mt-0.5"
                      />
                      <div className="min-w-0">
                        <span className="font-bold block text-yupo-navy">
                          Email Address
                        </span>
                        <a
                          href={`mailto:${selectedAdviser.email}`}
                          className="text-yupo-blue hover:underline break-all"
                        >
                          {selectedAdviser.email}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}