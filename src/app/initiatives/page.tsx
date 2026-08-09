"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, ArrowRight, Target, Users, Lightbulb, ShieldCheck } from "lucide-react";

export default function InitiativesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Leadership", "Community", "Technology", "Advocacy"];

  const initiatives = [
    {
      id: 1,
      title: "Youth Leadership Training & Governance Program",
      category: "Leadership",
      status: "Ongoing",
      date: "Q1 - Q4 2026",
      excerpt: "Equipping student council officers and organization leaders with advanced administrative skills, financial transparency frameworks, and policy-making insights.",
      content: `The Youth Leadership Training & Governance Program is designed to elevate the capabilities of student leaders across Tabuk City. Through structured workshops, mentoring sessions, and administrative toolkits, this initiative ensures that student councils operate with maximum efficiency, transparency, and accountability.

      Participants undergo rigorous modules covering parliamentary procedures, project management, digital documentation, and grassroots community engagement. By bridging theoretical knowledge with practical application, YUPO empowers student leaders to spearhead meaningful institutional reforms.`,
      image: "/images/logo/YUP-O_LOGO.png",
      impact: "50+ School Organizations Reached",
    },
    {
      id: 2,
      title: "Inter-School Peace & Unity Summit",
      category: "Advocacy",
      status: "Active",
      date: "Annual Event",
      excerpt: "Fostering solidarity and collaborative regional outreach among high schools, colleges, and universities across the Cordillera region.",
      content: `The Inter-School Peace & Unity Summit serves as YUPO's flagship gathering for fostering cross-institutional collaboration. Bringing together student representatives from diverse academic backgrounds, the summit addresses shared regional challenges, promotes cultural understanding, and builds unified youth-led advocacy campaigns.`,
      image: "/images/logo/Tabuk-City-Seal.png",
      impact: "20+ Partner Institutions",
    },
    {
      id: 3,
      title: "Green Barangay Environmental Action Drive",
      category: "Community",
      status: "Ongoing",
      date: "Quarterly Deployments",
      excerpt: "Mobilizing student volunteers and youth organizations for large-scale clean-up campaigns, tree planting, and recycling initiatives.",
      content: `Environmental stewardship is a core pillar of YUPO's community agenda. The Green Barangay Action Drive mobilizes hundreds of student volunteers to execute quarterly clean-up drives, tree-planting sessions in designated municipal zones, and sustainability workshops within local communities.`,
      image: "/images/logo/YUP-O_LOGO.png",
      impact: "500+ Student Volunteers",
    },
    {
      id: 4,
      title: "Digital Systems & Portal Integration for Student Councils",
      category: "Technology",
      status: "Active",
      date: "2026 Rollout",
      excerpt: "Modernizing student organizational workflows through automated record systems, digital registration platforms, and transparent tracking tools.",
      content: `Recognizing the shift toward digital governance, this initiative assists school councils and organizations in implementing modern web applications, digital ledger tracking systems, and centralized communication portals. The goal is to eliminate legacy bottlenecks and streamline institutional reporting.`,
      image: "/images/logo/Tabuk-City-Seal.png",
      impact: "Tech Modernization Support",
    },
  ];

  const filteredInitiatives = selectedCategory === "All"
    ? initiatives
    : initiatives.filter((item) => item.category === selectedCategory);

  return (
    <main className="min-h-screen bg-white text-yupo-navy selection:bg-yupo-yellow selection:text-yupo-navy">
      <Navbar />

      {/* Hero Header Banner */}
      <section className="pt-36 pb-20 bg-yupo-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-yupo-blue/30 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <span className="inline-block px-4 py-2 bg-white/10 border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest text-yupo-yellow mb-6 backdrop-blur-md">
            Strategic Programs
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6">
            Our Core <span className="text-yupo-yellow">Initiatives</span>
          </h1>
          <p className="max-w-3xl mx-auto text-gray-300 text-sm md:text-base leading-relaxed">
            Discover the dynamic programs, community drives, and developmental frameworks spearheaded by YUPO to empower youth leaders.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all shadow-sm ${
                selectedCategory === category
                  ? "bg-yupo-navy text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:bg-yupo-yellow/20 hover:text-yupo-navy"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Initiatives Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredInitiatives.map((item) => (
            <div
              key={item.id}
              className="flex flex-col md:flex-row bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              {/* Image Box */}
              <div className="relative w-full md:w-1/3 h-60 md:h-auto bg-gray-50 flex items-center justify-center p-6 border-b md:border-b-0 md:border-r border-gray-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-contain p-8 transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content Box */}
              <div className="p-6 md:p-8 flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="px-3 py-1 bg-yupo-yellow text-yupo-navy font-black text-[10px] uppercase tracking-wider rounded-lg">
                      {item.category}
                    </span>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">
                      {item.date}
                    </span>
                  </div>

                  <h3 className="text-lg font-black tracking-tight text-yupo-navy uppercase mb-3 group-hover:text-yupo-blue transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed mb-6">
                    {item.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-extrabold text-yupo-blue bg-yupo-blue/10 px-3 py-1.5 rounded-xl">
                    {item.impact}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-black uppercase tracking-wider text-yupo-navy group-hover:text-yupo-yellow transition-colors">
                    {item.status}
                  </span>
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