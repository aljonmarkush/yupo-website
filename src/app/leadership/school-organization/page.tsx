"use client";

import React from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function SchoolOrganizationPage() {
  // List of schools including the student representative names
  const schools = [
    { 
      name: "Agbannawag NHS", 
      representative: "Emrose C. Auro", 
      image: "/images/logo/Tabuk-City-Seal.png" 
    },
    { 
      name: "Bado Dangwa NHS", 
      representative: "Jessa B. Domingo", 
      image: "/images/logo/Tabuk-City-Seal.png" 
    },
    { 
      name: "Balawag NHS", 
      representative: "Elija D. Galamto", 
      image: "/images/logo/Tabuk-City-Seal.png" 
    },
    { 
      name: "Balong NHS", 
      representative: "Ashley Nicole D. Paguila ", 
      image: "/images/logo/Tabuk-City-Seal.png" 
    },
    { 
      name: "Cudal NHS", 
      representative: "Jeric G. Rivera", 
      image: "/images/logo/Tabuk-City-Seal.png" 
    },
    { 
      name: "ISAP – Kalinga", 
      representative: "John Michael A. Tuddao", 
      image: "/images/logo/YUP-O_LOGO.png" 
    },
    { 
      name: "Kalinga NHS", 
      representative: "Jiovanie L. Banasan", 
      image: "/images/logo/Tabuk-City-Seal.png" 
    },
    { 
      name: "KCST", 
      representative: "Degay, Robert T.", 
      image: "/images/logo/YUP-O_LOGO.png" 
    },
    { 
      name: "KSU (RIZAL)", 
      representative: "Manding, John Mark B.", 
      image: "/images/logo/Tabuk-City-Seal.png" 
    },
    { 
      name: "KSU (BULANAO)", 
      representative: "Jay-R M. Millado", 
      image: "/images/logo/Tabuk-City-Seal.png" 
    },
    { 
      name: "KSU (DAGUPAN)", 
      representative: "Foronda, Josiah D.", 
      image: "/images/logo/Tabuk-City-Seal.png" 
    },
    { 
      name: "Nambaran ANHS", 
      representative: "Jirah Baguiwan Palangao", 
      image: "/images/logo/Tabuk-City-Seal.png" 
    },
    { 
      name: "New Tanglag NHS", 
      representative: "James Reid", 
      image: "/images/logo/Tabuk-City-Seal.png" 
    },
    { 
      name: "STS Tabuk Inc.", 
      representative: "Nadine Lustre", 
      image: "/images/logo/Tabuk-City-Seal.png" 
    },
    { 
      name: "STCI - SHS", 
      representative: "Alden Richards", 
      image: "/images/logo/YUP-O_LOGO.png" 
    },
    { 
      name: "STCI – Tertiary", 
      representative: "Maine Mendoza", 
      image: "/images/logo/YUP-O_LOGO.png" 
    },
    { 
      name: "SWABI", 
      representative: "Joshua Garcia", 
      image: "/images/logo/YUP-O_LOGO.png" 
    },
    { 
      name: "TCNHS", 
      representative: "Daryl D. Daliyong", 
      image: "/images/logo/Tabuk-City-Seal.png" 
    },
    { 
      name: "Tabuk Institute", 
      representative: "Coco Martin", 
      image: "/images/logo/YUP-O_LOGO.png" 
    },
    { 
      name: "Tuga NHS", 
      representative: "Yassi Pressman", 
      image: "/images/logo/Tabuk-City-Seal.png" 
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
            Institutional Network
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6">
            School <span className="text-yupo-yellow">Organizations</span>
          </h1>
          <p className="max-w-3xl mx-auto text-gray-300 text-sm md:text-base leading-relaxed">
            Representing the diverse and vibrant academic communities partnering with YUPO.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        
        {/* School Cards Grid with portrait layout style including representative names */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 max-w-7xl mx-auto">
          {schools.map((school, idx) => (
            <div key={idx} className="flex flex-col items-center text-center group">
              {/* Image box matching the large portrait aspect ratio style */}
              <div className="relative w-full h-[360px] md:h-[400px] rounded-xl overflow-hidden bg-gray-50 mb-6 shadow-sm border border-gray-100 transition-all duration-300 group-hover:shadow-md">
                <Image 
                  src={school.image} 
                  alt={school.name} 
                  fill 
                  className="object-contain p-8 transition-transform duration-500 group-hover:scale-105" 
                />
              </div>
              <h3 className="text-sm md:text-base font-black tracking-tight text-yupo-navy uppercase mb-1 leading-snug">
                {school.name}
              </h3>
              <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">
                {school.representative}
              </p>
            </div>
          ))}
        </div>

      </div>

      <Footer />
    </main>
  );
}