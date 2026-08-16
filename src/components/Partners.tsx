"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const partnersList = [
  { name: "4H Club", logo: "/images/partners/4H.jpg", url: "https://www.facebook.com/4Htabukcity" },
  { name: "Local Government Units", logo: "/images/logo/Tabuk-City-Seal.png", url: "https://www.facebook.com/TabukCityOfficialPage2022" },
  { name: "103rd Mabalasik Battalion", logo: "/images/partners/103rd_Logo.jpg", url: "https://www.facebook.com/Mabalasik103" },
  { name: "CDRRMO", logo: "/images/partners/CDRRMO.png", url: "https://www.facebook.com/cdrrmc.tabukcity" },
  { name: "DICT", logo: "/images/partners/DICT.jpg", url: "https://www.facebook.com/DICTKalinga" },
  { name: "Good Governance Advocates", logo: "/images/partners/YUP-O_LOGO.png", url: "https://example.com" },
  { name: "Sustainable Development Goals", logo: "/images/partners/YUP-O_LOGO.png", url: "https://example.com" },
  { name: "CityNet", logo: "/images/partners/YUP-O_LOGO.png", url: "https://example.com" },
  { name: "WeGO", logo: "/images/partners/YUP-O_LOGO.png", url: "https://example.com" },
  { name: "City of Baguio", logo: "/images/partners/Tabuk-City-Seal.png", url: "https://example.com" },
  { name: "Safe & Sound Cities", logo: "/images/partners/YUP-O_LOGO.png", url: "https://example.com" },
  { name: "ICLEI", logo: "/images/partners/Tabuk-City-Seal.png", url: "https://example.com" },
];

export default function Partners() {
  return (
    <section className="py-14 bg-yupo-light/60 overflow-hidden border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-8 text-center">
        <h2 className="text-2xl md:text-4xl font-black tracking-tighter uppercase text-yupo-navy">
          Our Partners
        </h2>
      </div>

      {/* Infinite Smooth Logo Marquee */}
      <div className="relative w-full overflow-hidden flex whitespace-nowrap py-2">
        <div className="flex animate-marquee gap-8 items-center">
          {partnersList.concat(partnersList).map((partner, idx) => (
            <Link
              key={idx}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-40 h-28 flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:scale-110 cursor-pointer"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                fill
                className="object-contain"
              />
            </Link>
          ))}
        </div>
      </div>

      {/* Seamless Marquee Animation Styling */}
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 30s linear infinite;
          will-change: transform;
        }
      `}</style>
    </section>
  );
}