"use client";

import React from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RepresentativesPage() {
  // List of organizational representative partners with placeholder student names and images
  const representatives = [
    { 
      name: "Red Cross Youth Community", 
      representative: "Alexandria Cruz", 
      image: "/images/logo/Tabuk-City-Seal.png" 
    },
    { 
      name: "4-H Club", 
      representative: "Michael Angelo Tabije", 
      image: "/images/logo/YUP-O_LOGO.png" 
    },
    { 
      name: "Pag-asa Youth Organization", 
      representative: "Princess Joy Dimalanta", 
      image: "/images/logo/Tabuk-City-Seal.png" 
    },
    { 
      name: "Mathematics Student Organization", 
      representative: "Sunshine Grace G. Apolinario", 
      image: "/images/logo/YUP-O_LOGO.png" 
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
            Collaborative Partners
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6">
            Organization <span className="text-yupo-yellow">Representatives</span>
          </h1>
          <p className="max-w-3xl mx-auto text-gray-300 text-sm md:text-base leading-relaxed">
            Meet the dedicated student leaders representing our allied community partner organizations.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        
        {/* Representative Cards Grid matching the portrait style layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 max-w-7xl mx-auto">
          {representatives.map((org, idx) => (
            <div key={idx} className="flex flex-col items-center text-center group">
              {/* Image container matching the portrait photo aspect ratio style */}
              <div className="relative w-full h-[360px] md:h-[400px] rounded-xl overflow-hidden bg-gray-50 mb-6 shadow-sm border border-gray-100 transition-all duration-300 group-hover:shadow-md">
                <Image 
                  src={org.image} 
                  alt={org.name} 
                  fill 
                  className="object-contain p-8 transition-transform duration-500 group-hover:scale-105" 
                />
              </div>
              <h3 className="text-sm md:text-base font-black tracking-tight text-yupo-navy uppercase mb-1 leading-snug">
                {org.name}
              </h3>
              <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">
                {org.representative}
              </p>
            </div>
          ))}
        </div>

      </div>

      <Footer />
    </main>
  );
}