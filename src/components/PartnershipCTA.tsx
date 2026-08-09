"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PartnershipCTA() {
  return (
    <section className="py-24 bg-white text-yupo-navy border-t border-gray-100">
      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tighter mb-6">
          LET&apos;S BUILD SOMETHING <br />
          MEANINGFUL TOGETHER.
        </h2>
        <p className="max-w-2xl mx-auto text-gray-600 text-base md:text-lg mb-10 leading-relaxed">
          YUPO welcomes partnerships with schools, government agencies, youth organizations, NGOs, communities, and institutions that share our commitment to youth empowerment and peacebuilding.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-yupo-navy text-white font-bold text-base rounded-sm hover:bg-yupo-blue transition-all"
          >
            PARTNER WITH YUPO <ArrowRight size={18} />
          </Link>
          <Link
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-yupo-light text-yupo-navy font-semibold text-base rounded-sm hover:bg-gray-200 transition-all"
          >
            CONTACT US
          </Link>
        </div>
      </div>
    </section>
  );
}