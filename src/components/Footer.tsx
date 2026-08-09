"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer id="contact" className="bg-yupo-navy text-white pt-12 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          {/* Brand info */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <div className="flex items-center gap-4">
              <div className="relative w-20 h-20 flex items-center justify-center">
                <Image
                  src="/images/logo/YUP-O_LOGO.png"
                  alt="YUPO Logo"
                  fill
                  className="object-contain drop-shadow-md rounded-full bg-transparent"
                />
              </div>
              <span className="font-black tracking-tight text-2xl text-white">YUP-O</span>
            </div>
            <p className="text-sm font-bold text-gray-200 tracking-wide">
              YOUTH UNITED FOR PEACE ORGANIZATION
            </p>
            <p className="text-xs text-gray-400 italic max-w-md">
              &ldquo;United Youth. Shared Purpose. Lasting Peace.&rdquo;
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-black uppercase tracking-widest text-yupo-yellow mb-1">
              NAVIGATION
            </span>
            {["About", "Initiatives", "Programs", "Leadership", "Team", "News", "Membership"].map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-xs text-gray-300 hover:text-yupo-yellow transition-colors font-medium"
              >
                {item}
              </Link>
            ))}
          </div>

          {/* Socials */}
          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-black uppercase tracking-widest text-yupo-yellow mb-1">
              CONNECT
            </span>
            {["Facebook", "Instagram", "TikTok", "Email"].map((social) => (
              <a
                key={social}
                href={social === "Email" ? "mailto:contact@yupo-tabuk.org" : "#"}
                className="text-xs text-gray-300 hover:text-yupo-yellow transition-colors font-medium"
              >
                {social}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p>© 2026 Youth United for Peace Organization. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}