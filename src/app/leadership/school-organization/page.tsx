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
      image: "/images/logo/YUP-O_LOGO.png",
    },
    {
      name: "Bado Dangwa NHS",
      representative: "Jessa B. Domingo",
      image: "/images/Executive Officers/DOMINGO.jpg",
    },
    {
      name: "Balawag NHS",
      representative: "Elija D. Galamto",
      image: "/images/logo/YUP-O_LOGO.png",
    },
    {
      name: "Balong NHS",
      representative: "Ashley Nicole D. Paguila",
      image: "/images/logo/YUP-O_LOGO.png",
    },
    {
      name: "Bulo NHS",
      representative: "TBD",
      image: "/images/logo/YUP-O_LOGO.png",
    },
    {
      name: "Cudal NHS",
      representative: "Jeric G. Rivera",
      image: "/images/logo/YUP-O_LOGO.png",
    },
    {
      name: "ISAP – Kalinga",
      representative: "John Michael A. Tuddao",
      image: "/images/Executive Officers/TUDDAO.jpg",
    },
    {
      name: "Kalinga NHS",
      representative: "Jiovanie L. Banasan",
      image: "/images/Executive Officers/BANASAN.png",
    },
    {
      name: "KCST",
      representative: "Degay, Robert T.",
      image: "/images/Executive Officers/DEGAY.png",
    },
    {
      name: "KSU (RIZAL)",
      representative: "Manding, John Mark B.",
      image: "/images/logo/YUP-O_LOGO.png",
    },
    {
      name: "KSU (BULANAO)",
      representative: "Jay-R M. Millado",
      image: "/images/logo/YUP-O_LOGO.png",
    },
    {
      name: "KSU (DAGUPAN)",
      representative: "Foronda, Josiah D.",
      image: "/images/logo/YUP-O_LOGO.png",
    },
    {
      name: "Nambaran ANHS",
      representative: "Jirah Baguiwan Palangao",
      image: "/images/logo/YUP-O_LOGO.png",
    },
    {
      name: "New Tanglag NHS",
      representative: "Tuadan, Dashiel Lanze E.",
      image: "/images/logo/YUP-O_LOGO.png",
    },
    {
      name: "Saint Theresita's School of Tabuk Inc.",
      representative: "Adrian G. Rosales",
      image: "/images/logo/YUP-O_LOGO.png",
    },
    {
      name: "Saint Tonis College Inc. - SHS",
      representative: "Caddawan, Kieth Lancer G.",
      image: "/images/Executive Officers/CADDAWAN.jpg",
    },
    {
      name: "Saint Tonis College Inc. – Tertiary",
      representative: "Mary Claire B. Wandagan",
      image: "/images/logo/YUP-O_LOGO.png",
    },
    {
      name: "Saint Williams Academy Bulanao, Inc.",
      representative: "Kelly Agyao",
      image: "/images/Executive Officers/AGYAO.jpg",
    },
    {
      name: "Tabuk City National High School",
      representative: "Daryl D. Daliyong",
      image: "/images/logo/YUP-O_LOGO.png",
    },
    {
      name: "Tabuk Institute",
      representative: "TBD",
      image: "/images/logo/YUP-O_LOGO.png",
    },
    {
      name: "Tuga NHS",
      representative: "Abdul, Rafay",
      image: "/images/logo/YUP-O_LOGO.png",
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
          <h1 className="font-sans text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6 [-webkit-text-stroke:1px_currentColor]">
            School <span className="text-yupo-yellow">Organizations</span>
          </h1>
          <p className="max-w-3xl mx-auto text-gray-300 text-sm md:text-base leading-relaxed">
            Representing the diverse and vibrant academic communities partnering
            with YUP-O.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        {/* School Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 max-w-7xl mx-auto">
          {schools.map((school, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center group"
            >
              {/* Image box with a uniform background and balanced object fitting */}
              <div className="relative w-full h-[360px] md:h-[400px] rounded-2xl overflow-hidden bg-gray-100 mb-6 shadow-md border border-gray-200 transition-all duration-300 group-hover:shadow-xl">
                <Image
                  src={school.image}
                  alt={school.name}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="text-sm md:text-base font-black tracking-tight text-yupo-navy uppercase mb-1 leading-snug">
                {school.name}
              </h3>
              <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">
                {school.representative || "Representative TBA"}
              </p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}