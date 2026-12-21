"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RevealOnScroll, { ScrollProgressBar } from "@/components/RevealOnScroll";
import {
  Calendar,
  ArrowUpRight,
  Target,
  Users,
  Lightbulb,
  ShieldCheck,
  X,
  CheckCircle2,
  Handshake,
} from "lucide-react";

type Category = "All" | "Leadership" | "Community" | "Technology" | "Advocacy";

interface Initiative {
  id: number;
  code: string;
  title: string;
  category: Exclude<Category, "All">;
  status: "Ongoing" | "Active";
  date: string;
  excerpt: string;
  content: string[];
  image: string;
  clipGrayBg?: boolean;
  impact: string;
  icon: React.ReactNode;
}

const categories: Category[] = [
  "All",
  "Leadership",
  "Community",
  "Technology",
  "Advocacy",
];

const initiatives: Initiative[] = [
  {
    id: 1,
    code: "01",
    title: "Youth Leadership Training & Governance Program",
    category: "Leadership",
    status: "Ongoing",
    date: "Q1 – Q4 2026",
    excerpt:
      "Equipping student council officers and organization leaders with advanced administrative skills, financial transparency frameworks, and policy-making insights.",
    content: [
      "The Youth Leadership Training & Governance Program is designed to elevate the capabilities of student leaders across Tabuk City. Through structured workshops, mentoring sessions, and administrative toolkits, this initiative ensures that student councils operate with maximum efficiency, transparency, and accountability.",
      "Participants undergo rigorous modules covering parliamentary procedures, project management, digital documentation, and grassroots community engagement. By bridging theoretical knowledge with practical application, YUP-O empowers student leaders to spearhead meaningful institutional reforms.",
    ],
    image: "/images/logo/YUP-O_LOGO.png",
    clipGrayBg: true,
    impact: "50+ School Organizations Reached",
    icon: <Target size={18} />,
  },
  {
    id: 2,
    code: "02",
    title: "Inter-School Peace & Unity Summit",
    category: "Advocacy",
    status: "Active",
    date: "Annual Event",
    excerpt:
      "Fostering solidarity and collaborative regional outreach among high schools, colleges, and universities across the Cordillera region.",
    content: [
      "The Inter-School Peace & Unity Summit serves as YUP-O's flagship gathering for fostering cross-institutional collaboration. Bringing together student representatives from diverse academic backgrounds, the summit addresses shared regional challenges, promotes cultural understanding, and builds unified youth-led advocacy campaigns.",
    ],
    image: "/images/logo/Tabuk-City-Seal.png",
    impact: "20+ Partner Institutions",
    icon: <ShieldCheck size={18} />,
  },
  {
    id: 3,
    code: "03",
    title: "Green Barangay Environmental Action Drive",
    category: "Community",
    status: "Ongoing",
    date: "Quarterly Deployments",
    excerpt:
      "Mobilizing student volunteers and youth organizations for large-scale clean-up campaigns, tree planting, and recycling initiatives.",
    content: [
      "Environmental stewardship is a core pillar of YUP-O's community agenda. The Green Barangay Action Drive mobilizes hundreds of student volunteers to execute quarterly clean-up drives, tree-planting sessions in designated municipal zones, and sustainability workshops within local communities.",
    ],
    image: "/images/logo/YUP-O_LOGO.png",
    clipGrayBg: true,
    impact: "500+ Student Volunteers",
    icon: <Users size={18} />,
  },
  {
    id: 4,
    code: "04",
    title: "Digital Systems & Portal Integration for Student Councils",
    category: "Technology",
    status: "Active",
    date: "2026 Rollout",
    excerpt:
      "Modernizing student organizational workflows through automated record systems, digital registration platforms, and transparent tracking tools.",
    content: [
      "Recognizing the shift toward digital governance, this initiative assists school councils and organizations in implementing modern web applications, digital ledger tracking systems, and centralized communication portals. The goal is to eliminate legacy bottlenecks and streamline institutional reporting.",
    ],
    image: "/images/logo/Tabuk-City-Seal.png",
    impact: "Tech Modernization Support",
    icon: <Lightbulb size={18} />,
  },
];

export default function InitiativesPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [activeInitiative, setActiveInitiative] = useState<Initiative | null>(
    null
  );

  // Close modal on Escape key & lock background scroll while open
  useEffect(() => {
    if (!activeInitiative) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveInitiative(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeInitiative]);

  const filteredInitiatives =
    selectedCategory === "All"
      ? initiatives
      : initiatives.filter((item) => item.category === selectedCategory);

  const getCategoryCount = (cat: Category) =>
    cat === "All"
      ? initiatives.length
      : initiatives.filter((item) => item.category === cat).length;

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
            Strategic Programs
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.95] mb-6 [-webkit-text-stroke:1px_currentColor]">
            Our Core <span className="text-yupo-yellow">Initiatives.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-300 text-sm md:text-base leading-relaxed">
            Discover the dynamic programs, community drives, and developmental
            frameworks spearheaded by YUP-O to empower youth leaders across
            Tabuk City.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 space-y-16 md:space-y-20">
        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-gray-200">
          <div>
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-blue block mb-1">
              Action Tracks
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl font-black tracking-tighter uppercase text-yupo-navy">
              Filter by Focus Area
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all ${
                    isActive
                      ? "bg-yupo-navy text-yupo-yellow shadow-md"
                      : "bg-gray-100 text-gray-600 hover:bg-yupo-blue/10 hover:text-yupo-navy"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono ${
                      isActive
                        ? "bg-white/15 text-white"
                        : "bg-white text-gray-500"
                    }`}
                  >
                    {getCategoryCount(category)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Initiatives Grid */}
        <RevealOnScroll variant="up">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {filteredInitiatives.map((item) => (
              <article
                key={item.id}
                onClick={() => setActiveInitiative(item)}
                className="group relative flex flex-col sm:flex-row bg-white rounded-3xl overflow-hidden border border-gray-200/90 hover:border-yupo-blue/40 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
                {/* Left Visual Emblem Panel */}
                <div className="relative w-full sm:w-48 md:w-52 shrink-0 min-h-[200px] sm:min-h-full bg-gradient-to-br from-[#070f26] via-yupo-navy to-[#0c235c] flex flex-col items-center justify-center p-6 overflow-hidden">
                  {/* Subtle Dot Grid & Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.08]"
                    style={{
                      backgroundImage:
                        "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 0)",
                      backgroundSize: "18px 18px",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute w-32 h-32 rounded-full bg-yupo-yellow/15 blur-2xl group-hover:bg-yupo-yellow/25 transition-colors duration-500"
                  />

                  {/* Index Number */}
                  <span className="absolute top-4 left-4 text-[11px] font-mono font-bold text-white/40">
                    {item.code}
                  </span>

                  {/* Clean Circular Emblem (clips baked-in gray BG on YUP-O logo) */}
                  <div className="relative w-28 h-28 rounded-full overflow-hidden shadow-xl ring-2 ring-white/15 group-hover:ring-yupo-yellow/60 transition-all duration-500 group-hover:scale-105 bg-white/5">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className={
                        item.clipGrayBg
                          ? "object-cover scale-[1.05]"
                          : "object-contain p-1.5"
                      }
                    />
                  </div>

                  {/* Status Tag */}
                  <span className="mt-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono font-bold uppercase tracking-widest text-yupo-yellow backdrop-blur-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    {item.status}
                  </span>
                </div>

                {/* Right Content Box */}
                <div className="p-6 sm:p-7 flex flex-col flex-grow justify-between gap-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-yupo-blue/10 text-yupo-blue font-extrabold text-[10px] uppercase tracking-wider rounded-lg">
                        {item.icon}
                        {item.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-gray-400 uppercase tracking-wide">
                        <Calendar size={12} />
                        {item.date}
                      </span>
                    </div>

                    <h3 className="font-sans text-lg sm:text-xl font-black tracking-tight text-yupo-navy uppercase leading-snug mb-3 group-hover:text-yupo-blue transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {item.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-yupo-navy bg-yupo-yellow/25 px-3 py-1.5 rounded-xl">
                      <CheckCircle2 size={13} className="text-yupo-navy" />
                      {item.impact}
                    </span>

                    <span className="inline-flex items-center gap-1 text-xs font-black uppercase tracking-wider text-yupo-blue group-hover:text-yupo-navy transition-colors">
                      Read Brief
                      <ArrowUpRight
                        size={15}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </RevealOnScroll>

        {/* Closing Collaboration CTA Banner */}
        <RevealOnScroll variant="zoom">
          <div className="relative p-[1.5px] rounded-[2rem] bg-gradient-to-r from-yupo-blue via-yupo-yellow/70 to-yupo-blue shadow-2xl">
            <div className="relative p-8 sm:p-12 md:p-14 bg-yupo-navy text-white rounded-[calc(2rem-1.5px)] overflow-hidden flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full bg-yupo-blue/30 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-yupo-yellow/15 blur-3xl"
              />

              <div className="relative z-10 max-w-2xl">
                <span className="block text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-yellow mb-2">
                  Bring YUP-O to Your Campus or Barangay
                </span>
                <h3 className="font-sans text-2xl sm:text-4xl font-black uppercase tracking-tighter leading-[1.02] mb-3">
                  HAVE AN IDEA FOR A{" "}
                  <span className="text-yupo-yellow">COMMUNITY DRIVE?</span>
                </h3>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  Partner with our Directorates and volunteer network to launch
                  a seminar, clean-up drive, or student leadership workshop.
                </p>
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full lg:w-auto">
                <Link
                  href="/#membership"
                  className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-yupo-yellow text-yupo-navy font-black text-xs sm:text-sm uppercase tracking-wider hover:bg-white transition-all shadow-lg hover:-translate-y-0.5"
                >
                  Join an Initiative
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-white/20 transition-all backdrop-blur-sm"
                >
                  <Handshake size={16} className="text-yupo-yellow" />
                  Partner With Us
                </Link>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>

      {/* Initiative Detail Modal */}
      {activeInitiative && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="initiative-modal-title"
          onClick={() => setActiveInitiative(null)}
          className="fixed inset-0 z-[70] bg-[#050914]/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white text-yupo-navy rounded-3xl shadow-2xl border border-gray-200"
          >
            {/* Dark Navy Modal Header */}
            <div className="relative bg-gradient-to-br from-[#070f26] via-yupo-navy to-[#0c235c] text-white p-6 sm:p-8 flex items-center gap-5 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-yupo-yellow/15 blur-2xl"
              />

              <button
                type="button"
                onClick={() => setActiveInitiative(null)}
                aria-label="Close initiative brief"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-yupo-yellow text-white hover:text-yupo-navy border border-white/15 flex items-center justify-center transition-all"
              >
                <X size={18} />
              </button>

              <div className="relative w-20 h-20 rounded-full overflow-hidden shrink-0 ring-2 ring-yupo-yellow/50 bg-white/5">
                <Image
                  src={activeInitiative.image}
                  alt={activeInitiative.title}
                  fill
                  className={
                    activeInitiative.clipGrayBg
                      ? "object-cover scale-[1.05]"
                      : "object-contain p-1"
                  }
                />
              </div>

              <div className="relative z-10 pr-8">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-yupo-yellow text-yupo-navy text-[10px] font-black uppercase tracking-widest">
                    {activeInitiative.category}
                  </span>
                  <span className="text-[11px] font-mono text-gray-300 uppercase">
                    {activeInitiative.date}
                  </span>
                </div>
                <h3
                  id="initiative-modal-title"
                  className="font-sans text-xl sm:text-2xl font-black uppercase tracking-tight leading-tight"
                >
                  {activeInitiative.title}
                </h3>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-200">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-yupo-navy bg-yupo-yellow/25 px-3.5 py-1.5 rounded-xl">
                  <CheckCircle2 size={14} />
                  {activeInitiative.impact}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-emerald-700">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Status: {activeInitiative.status}
                </span>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                {activeInitiative.content.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <Link
                  href="/#membership"
                  onClick={() => setActiveInitiative(null)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-yupo-navy text-white text-xs font-black uppercase tracking-wider hover:bg-yupo-blue transition-colors"
                >
                  Volunteer for This Initiative
                  <ArrowUpRight size={15} />
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveInitiative(null)}
                  className="px-5 py-3 rounded-xl bg-gray-100 text-yupo-navy text-xs font-bold uppercase tracking-wider hover:bg-gray-200 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}