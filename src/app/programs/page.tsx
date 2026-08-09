"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, ArrowRight, CheckCircle2, Clock } from "lucide-react";

export default function ProgramsPage() {
  const [activeTab, setActiveTab] = useState<"all" | "active" | "upcoming">("all");

  const programs = [
    {
      id: 1,
      title: "Youth Leadership Fellowship",
      category: "Leadership & Governance",
      status: "Active",
      schedule: "Year-Round 2026",
      target: "Student Council Officers & Representatives",
      description: "An intensive fellowship program designed to mentor student leaders through practical governance workshops, administrative training, and community project execution.",
      image: "/images/logo/YUP-O_LOGO.png",
    },
    {
      id: 2,
      title: "Inter-School Academic & Cultural Exchange",
      category: "Community & Culture",
      status: "Upcoming",
      schedule: "October 2026",
      target: "All Partner High Schools & Universities",
      description: "A collaborative festival bringing together student organizations across Tabuk City to showcase academic excellence, cultural arts, and leadership dialogues.",
      image: "/images/logo/Tabuk-City-Seal.png",
    },
    {
      id: 3,
      title: "Digital Literacy & Web Portal Bootcamp",
      category: "Technology & Innovation",
      status: "Active",
      schedule: "Bi-Monthly Sessions",
      target: "Campus Student Developers & IT Clubs",
      description: "Hands-on training sessions focused on modern web tools, content management systems, and transparent digital record-keeping for school organizations.",
      image: "/images/logo/YUP-O_LOGO.png",
    },
    {
      id: 4,
      title: "Eco-Youth Barangay Action Caravan",
      category: "Environmental Sustainability",
      status: "Active",
      schedule: "Quarterly Deployments",
      target: "All Allied Youth Organizations",
      description: "A synchronized community mobilization effort focusing on tree planting, river clean-up drives, and environmental awareness seminars in local barangays.",
      image: "/images/logo/Tabuk-City-Seal.png",
    },
  ];

  const filteredPrograms = activeTab === "all"
    ? programs
    : programs.filter((p) => p.status.toLowerCase() === activeTab);

  return (
    <main className="min-h-screen bg-white text-yupo-navy selection:bg-yupo-yellow selection:text-yupo-navy">
      <Navbar />

      {/* Hero Header Banner */}
      <section className="pt-36 pb-20 bg-yupo-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-yupo-blue/30 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <span className="inline-block px-4 py-2 bg-white/10 border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest text-yupo-yellow mb-6 backdrop-blur-md">
            Empowerment & Development
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6">
            Our <span className="text-yupo-yellow">Programs</span>
          </h1>
          <p className="max-w-3xl mx-auto text-gray-300 text-sm md:text-base leading-relaxed">
            Explore YUPO’s structured programs crafted to foster leadership, digital proficiency, community engagement, and civic responsibility.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        
        {/* Status Tab Filters */}
        <div className="flex items-center justify-center gap-4 mb-16">
          {(["all", "active", "upcoming"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider transition-all shadow-sm ${
                activeTab === tab
                  ? "bg-yupo-navy text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:bg-yupo-yellow/20 hover:text-yupo-navy"
              }`}
            >
              {tab} Programs
            </button>
          ))}
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPrograms.map((program) => (
            <div
              key={program.id}
              className="flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              {/* Program Header Image / Box */}
              <div className="relative w-full h-64 bg-gray-50 flex items-center justify-center p-8 border-b border-gray-100">
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  className="object-contain p-8 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-yupo-yellow text-yupo-navy font-black text-[10px] uppercase tracking-wider rounded-lg shadow-sm">
                    {program.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 font-black text-[10px] uppercase tracking-wider rounded-lg shadow-sm ${
                    program.status === "Active" 
                      ? "bg-emerald-600 text-white" 
                      : "bg-blue-600 text-white"
                  }`}>
                    {program.status}
                  </span>
                </div>
              </div>

              {/* Program Content */}
              <div className="p-6 md:p-8 flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex items-center gap-4 text-xs font-semibold text-gray-400 mb-3">
                    <span className="flex items-center gap-1 text-yupo-navy font-bold">
                      <Clock size={14} /> {program.schedule}
                    </span>
                  </div>

                  <h3 className="text-lg md:text-xl font-black tracking-tight text-yupo-navy uppercase mb-3 group-hover:text-yupo-blue transition-colors">
                    {program.title}
                  </h3>

                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed mb-6">
                    {program.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                    Target: <span className="text-yupo-navy font-black">{program.target}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      <Footer />
    </main>
  );
}