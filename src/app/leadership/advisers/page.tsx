"use client";

import React, { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AdvisersPage() {
  const [selectedAdviser, setSelectedAdviser] = useState<{
    name: string;
    title: string;
    image: string;
    bio: string;
    department: string;
    email: string;
  } | null>(null);

  // 3 Advisers with detailed executive-style profiles
  const advisers = [
    {
      name: "DR. ROWENA B. LUYABEN",
      title: "Over-all Adviser",
      department: "Office of the Youth Development Coordinator",
      email: "rowena.luyaben@yupo.gov.ph",
      bio: "Dr. Rowena B. Luyaben serves as the Over-all Adviser, bringing extensive experience in youth leadership development, educational management, and community advocacy. She provides strategic guidance for YUPO programs and ensures organizational alignment with regional and municipal development goals.",
      image: "/images/logo/Tabuk-City-Seal.png",
    },
    {
      name: "ENGR. MARK ANTHONY D. WACLIN",
      title: "Co-Adviser / Technical Consultant",
      department: "Technical & Project Operations",
      email: "markanthony.waclin@yupo.gov.ph",
      bio: "Engr. Mark Anthony D. Waclin acts as the Co-Adviser and Technical Consultant, providing critical insights into project implementation, technological integration, and structural execution of student-led initiatives across Tabuk City.",
      image: "/images/logo/YUP-O_LOGO.png",
    },
    {
      name: "HON. KEVIN DAVE T. ALNGAG",
      title: "Youth Development Coordinator / Adviser",
      department: "Municipal Youth Development Office",
      email: "kevindave.alngag@yupo.gov.ph",
      bio: "Hon. Kevin Dave T. Alngag brings dedicated public service and administrative expertise to the organization. As a key adviser, he bridges local government units with youth councils to foster sustainable development and active civic engagement.",
      image: "/images/logo/Tabuk-City-Seal.png",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-yupo-navy selection:bg-yupo-yellow selection:text-yupo-navy">
      <Navbar />

      {/* Hero Header Banner */}
      <section className="pt-36 pb-20 bg-yupo-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-yupo-blue/30 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <span className="inline-block px-4 py-2 bg-white/10 border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest text-yupo-yellow mb-6 backdrop-blur-md">
            Guidance & Mentorship
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6">
            Board of <span className="text-yupo-yellow">Advisers</span>
          </h1>
          <p className="max-w-3xl mx-auto text-gray-300 text-sm md:text-base leading-relaxed">
            Meet our executive advisers providing strategic direction, oversight, and continuous mentorship for YUPO.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        
        {/* Advisers Grid Layout matching executive profile cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 max-w-5xl mx-auto">
          {advisers.map((adviser, idx) => (
            <div 
              key={idx} 
              onClick={() => setSelectedAdviser(adviser)}
              className="flex flex-col items-center text-center group cursor-pointer"
            >
              <div className="relative w-full h-[360px] md:h-[400px] rounded-xl overflow-hidden bg-gray-50 mb-6 shadow-sm border border-gray-100 transition-all duration-300 group-hover:shadow-md group-hover:border-yupo-yellow/50">
                <Image 
                  src={adviser.image} 
                  alt={adviser.name} 
                  fill 
                  className="object-contain p-8 transition-transform duration-500 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-yupo-navy/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-4 py-2 bg-yupo-yellow text-yupo-navy font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                    View Profile
                  </span>
                </div>
              </div>
              <h3 className="text-sm md:text-base font-black tracking-tight text-yupo-navy uppercase mb-1.5 leading-snug group-hover:text-yupo-blue transition-colors">
                {adviser.name}
              </h3>
              <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">
                {adviser.title}
              </p>
            </div>
          ))}
        </div>

      </div>

      {/* Executive Profile Modal Details */}
      {selectedAdviser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-8 md:p-10 shadow-2xl relative border border-gray-100">
            <button
              onClick={() => setSelectedAdviser(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-gray-100 text-yupo-navy hover:bg-yupo-yellow transition-colors font-bold"
            >
              ✕
            </button>
            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
              <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-2xl overflow-hidden bg-gray-50 border border-gray-200 flex-shrink-0 shadow-inner">
                <Image
                  src={selectedAdviser.image}
                  alt={selectedAdviser.name}
                  fill
                  className="object-contain p-4"
                />
              </div>
              <div className="flex flex-col text-center md:text-left">
                <span className="text-xs font-bold uppercase tracking-widest text-yupo-blue mb-1">
                  {selectedAdviser.department}
                </span>
                <h2 className="text-xl md:text-2xl font-black text-yupo-navy uppercase mb-2">
                  {selectedAdviser.name}
                </h2>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-4">
                  {selectedAdviser.title}
                </p>
                <p className="text-xs md:text-sm text-gray-600 leading-relaxed mb-6">
                  {selectedAdviser.bio}
                </p>
                <div className="text-xs font-bold text-yupo-navy bg-yupo-yellow/20 px-4 py-2 rounded-xl inline-block self-center md:self-start">
                  Contact: {selectedAdviser.email}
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