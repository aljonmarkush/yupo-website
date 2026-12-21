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
  CheckCircle2,
  Clock,
  Users,
  X,
  MapPin,
  Sparkles,
  Handshake,
} from "lucide-react";

type ProgramTab = "all" | "active" | "upcoming";

interface ProgramItem {
  id: number;
  code: string;
  title: string;
  category: string;
  status: "Active" | "Upcoming";
  schedule: string;
  location: string;
  target: string;
  description: string;
  highlights: string[];
  image: string;
  clipGrayBg?: boolean;
  isPhoto?: boolean;
}

const programs: ProgramItem[] = [
  {
    id: 1,
    code: "01",
    title: "Youth Leadership Fellowship",
    category: "Leadership & Governance",
    status: "Active",
    schedule: "Year-Round 2026",
    location: "Tabuk City Partner Campuses",
    target: "Student Council Officers & Representatives",
    description:
      "An intensive fellowship program designed to mentor student leaders through practical governance workshops, administrative training, and community project execution.",
    highlights: [
      "Parliamentary procedure & ethical student governance modules",
      "Hands-on project planning and transparent budgeting toolkits",
      "Direct mentorship with YUP-O Executive Officers and civic advisers",
    ],
    image: "/images/logo/YUP-O_LOGO.png",
    clipGrayBg: true,
  },
  {
    id: 2,
    code: "02",
    title: "Inter-School Academic & Cultural Exchange",
    category: "Community & Culture",
    status: "Upcoming",
    schedule: "October 2026",
    location: "Tabuk City, Kalinga",
    target: "All Partner High Schools & Universities",
    description:
      "A collaborative festival bringing together student organizations across Tabuk City to showcase academic excellence, cultural arts, and leadership dialogues.",
    highlights: [
      "Cross-campus cultural showcases celebrating Kalinga heritage",
      "Inter-school youth peace dialogues and open forums",
      "Collaborative networking among 20+ student organizations",
    ],
    image: "/images/logo/Tabuk-City-Seal.png",
  },
  {
    id: 3,
    code: "03",
    title: "Digital Literacy & Web Portal Bootcamp",
    category: "Technology & Innovation",
    status: "Active",
    schedule: "Bi-Monthly Sessions",
    location: "City Youth Hub & Online",
    target: "Campus Student Developers & IT Clubs",
    description:
      "Hands-on training sessions focused on modern web tools, content management systems, and transparent digital record-keeping for school organizations.",
    highlights: [
      "Modern web workflows for student council portals and sites",
      "Digital documentation, cloud tracking, and creative media tools",
      "Responsible online advocacy and digital safety practices",
    ],
    image: "/images/logo/YUP-O_LOGO.png",
    clipGrayBg: true,
  },
  {
    id: 4,
    code: "04",
    title: "Eco-Youth Barangay Action Caravan",
    category: "Environmental Sustainability",
    status: "Active",
    schedule: "Quarterly Deployments",
    location: "Selected Barangays, Tabuk City",
    target: "All Allied Youth Organizations",
    description:
      "A synchronized community mobilization effort focusing on tree planting, river clean-up drives, and environmental awareness seminars in local barangays.",
    highlights: [
      "Native seedling planting and local waterway clean-up drives",
      "Barangay youth eco-literacy and waste-reduction campaigns",
      "Joint deployments with schools, SK councils, and civic partners",
    ],
    image: "/images/logo/Tabuk-City-Seal.png",
  },
];

const tabs: { id: ProgramTab; label: string }[] = [
  { id: "all", label: "All Programs" },
  { id: "active", label: "Active" },
  { id: "upcoming", label: "Upcoming" },
];

export default function ProgramsPage() {
  const [activeTab, setActiveTab] = useState<ProgramTab>("all");
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(
    null
  );

  // Close modal on Escape key & lock background scroll while open
  useEffect(() => {
    if (!selectedProgram) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProgram(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProgram]);

  const filteredPrograms =
    activeTab === "all"
      ? programs
      : programs.filter((p) => p.status.toLowerCase() === activeTab);

  const getTabCount = (tab: ProgramTab) =>
    tab === "all"
      ? programs.length
      : programs.filter((p) => p.status.toLowerCase() === tab).length;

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
            Empowerment &amp; Development
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.95] mb-6 [-webkit-text-stroke:1px_currentColor]">
            Our <span className="text-yupo-yellow">Programs.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-300 text-sm md:text-base leading-relaxed">
            Explore YUP-O&apos;s structured programs crafted to foster
            leadership, digital proficiency, community engagement, and civic
            responsibility across Tabuk City.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 space-y-16 md:space-y-20">
        {/* Status Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-gray-200">
          <div>
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-blue block mb-1">
              2026 Program Slate
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl font-black tracking-tighter uppercase text-yupo-navy">
              Browse by Status
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all ${
                    isActive
                      ? "bg-yupo-navy text-yupo-yellow shadow-md"
                      : "bg-gray-100 text-gray-600 hover:bg-yupo-blue/10 hover:text-yupo-navy"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono ${
                      isActive
                        ? "bg-white/15 text-white"
                        : "bg-white text-gray-500"
                    }`}
                  >
                    {getTabCount(tab.id)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Programs Grid */}
        <RevealOnScroll variant="up">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filteredPrograms.map((program) => (
              <article
                key={program.id}
                onClick={() => setSelectedProgram(program)}
                className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-200/90 hover:border-yupo-blue/40 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer"
              >
                {/* Dark Navy Studio Header */}
                <div className="relative w-full h-56 sm:h-60 bg-gradient-to-br from-[#070f26] via-yupo-navy to-[#0c235c] flex items-center justify-center overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.07]"
                    style={{
                      backgroundImage:
                        "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 0)",
                      backgroundSize: "20px 20px",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute w-44 h-44 rounded-full bg-yupo-yellow/15 blur-3xl group-hover:bg-yupo-yellow/25 transition-colors duration-500"
                  />

                  {program.isPhoto ? (
                    <Image
                      src={program.image}
                      alt={program.title}
                      fill
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="relative w-32 h-32 rounded-full overflow-hidden shadow-2xl ring-2 ring-white/15 group-hover:ring-yupo-yellow/60 transition-all duration-500 group-hover:scale-105 bg-white/5">
                      <Image
                        src={program.image}
                        alt={program.title}
                        fill
                        className={
                          program.clipGrayBg
                            ? "object-cover scale-[1.05]"
                            : "object-contain p-1.5"
                        }
                      />
                    </div>
                  )}

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 bg-yupo-yellow text-yupo-navy font-black text-[10px] uppercase tracking-wider rounded-lg shadow-md">
                      {program.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono font-bold text-[10px] uppercase tracking-widest rounded-full border backdrop-blur-md ${
                        program.status === "Active"
                          ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/30"
                          : "bg-sky-500/20 text-sky-200 border-sky-400/30"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          program.status === "Active"
                            ? "bg-emerald-400 animate-pulse"
                            : "bg-sky-300"
                        }`}
                      />
                      {program.status}
                    </span>
                  </div>

                  {/* Subtle Index Stamp */}
                  <span className="absolute bottom-3.5 right-4 text-[11px] font-mono font-bold text-white/35">
                    {program.code}
                  </span>
                </div>

                {/* Program Content */}
                <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono font-bold text-gray-500 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-yupo-blue">
                        <Clock size={13} />
                        {program.schedule}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={13} className="text-gray-400" />
                        {program.location}
                      </span>
                    </div>

                    <h3 className="font-sans text-xl sm:text-2xl font-black tracking-tight text-yupo-navy uppercase leading-snug mb-3 group-hover:text-yupo-blue transition-colors">
                      {program.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {program.description}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 text-xs text-gray-600 min-w-0">
                      <Users size={14} className="text-yupo-blue shrink-0" />
                      <span className="font-bold text-yupo-navy truncate">
                        {program.target}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-black uppercase tracking-wider text-yupo-blue group-hover:text-yupo-navy transition-colors shrink-0">
                      View Details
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

        {/* Closing Collaboration / Enrollment Banner */}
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
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-yellow mb-2">
                  <Sparkles size={13} />
                  Open to Tabuk City Youth &amp; Schools
                </span>
                <h3 className="font-sans text-2xl sm:text-4xl font-black uppercase tracking-tighter leading-[1.02] mb-3">
                  WANT TO JOIN OR CO-HOST{" "}
                  <span className="text-yupo-yellow">A PROGRAM?</span>
                </h3>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  Register as a YUP-O member to participate in upcoming sessions
                  or connect your student council with our Executive Board.
                </p>
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full lg:w-auto">
                <Link
                  href="/#membership"
                  className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-yupo-yellow text-yupo-navy font-black text-xs sm:text-sm uppercase tracking-wider hover:bg-white transition-all shadow-lg hover:-translate-y-0.5"
                >
                  Become a Member
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
                <Link
                  href="/#events"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-white/20 transition-all backdrop-blur-sm"
                >
                  <Calendar size={15} className="text-yupo-yellow" />
                  View Schedule
                </Link>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>

      {/* Program Detail Modal */}
      {selectedProgram && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="program-modal-title"
          onClick={() => setSelectedProgram(null)}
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
                onClick={() => setSelectedProgram(null)}
                aria-label="Close program details"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-yupo-yellow text-white hover:text-yupo-navy border border-white/15 flex items-center justify-center transition-all"
              >
                <X size={18} />
              </button>

              <div className="relative w-20 h-20 rounded-full overflow-hidden shrink-0 ring-2 ring-yupo-yellow/50 bg-white/5">
                <Image
                  src={selectedProgram.image}
                  alt={selectedProgram.title}
                  fill
                  className={
                    selectedProgram.clipGrayBg
                      ? "object-cover scale-[1.05]"
                      : "object-contain p-1"
                  }
                />
              </div>

              <div className="relative z-10 pr-8">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-yupo-yellow text-yupo-navy text-[10px] font-black uppercase tracking-widest">
                    {selectedProgram.category}
                  </span>
                  <span className="text-[11px] font-mono text-gray-300 uppercase">
                    {selectedProgram.status}
                  </span>
                </div>
                <h3
                  id="program-modal-title"
                  className="font-sans text-xl sm:text-2xl font-black uppercase tracking-tight leading-tight"
                >
                  {selectedProgram.title}
                </h3>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Metadata Pills */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-gray-50 border border-gray-200/80 text-xs">
                <div className="flex items-center gap-2.5">
                  <Clock size={15} className="text-yupo-blue shrink-0" />
                  <div>
                    <span className="block text-[10px] font-mono uppercase text-gray-400">
                      Schedule
                    </span>
                    <span className="font-bold text-yupo-navy">
                      {selectedProgram.schedule}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin size={15} className="text-yupo-blue shrink-0" />
                  <div>
                    <span className="block text-[10px] font-mono uppercase text-gray-400">
                      Location
                    </span>
                    <span className="font-bold text-yupo-navy">
                      {selectedProgram.location}
                    </span>
                  </div>
                </div>
                <div className="sm:col-span-2 flex items-center gap-2.5 pt-2 border-t border-gray-200/70">
                  <Users size={15} className="text-yupo-blue shrink-0" />
                  <div>
                    <span className="block text-[10px] font-mono uppercase text-gray-400">
                      Target Participants
                    </span>
                    <span className="font-bold text-yupo-navy">
                      {selectedProgram.target}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                {selectedProgram.description}
              </p>

              {/* Key Highlights */}
              <div className="space-y-3">
                <span className="block text-[11px] font-mono font-bold uppercase tracking-widest text-yupo-blue">
                  Program Highlights
                </span>
                <ul className="space-y-2.5">
                  {selectedProgram.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-gray-700"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-yupo-blue shrink-0 mt-0.5"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <Link
                    href="/#membership"
                    onClick={() => setSelectedProgram(null)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-yupo-navy text-white text-xs font-black uppercase tracking-wider hover:bg-yupo-blue transition-colors"
                  >
                    Join This Program
                    <ArrowUpRight size={15} />
                  </Link>
                  <Link
                    href="#contact"
                    onClick={() => setSelectedProgram(null)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gray-100 text-yupo-navy text-xs font-bold uppercase tracking-wider hover:bg-yupo-yellow/30 transition-colors"
                  >
                    <Handshake size={14} />
                    Inquire
                  </Link>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  className="px-5 py-3 rounded-xl border border-gray-200 text-gray-600 text-xs font-bold uppercase tracking-wider hover:bg-gray-100 transition-colors"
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