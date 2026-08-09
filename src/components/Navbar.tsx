"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [leadershipDropdownOpen, setLeadershipDropdownOpen] = useState(false);
  const [mobileLeadershipOpen, setMobileLeadershipOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const leadershipSubLinks = [
    { name: "Executive Officers", href: "/leadership" },
    { name: "School Organization", href: "/leadership/school-organization" },
    { name: "Organization Representatives", href: "/leadership/representatives" },
    { name: "Advisers", href: "/leadership/advisers" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md py-4 shadow-sm border-b border-gray-100"
          : "bg-transparent py-6 text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Left: Dual Logos (YUPO & City of Tabuk) */}
        <Link href="/" className="flex items-center gap-3.5 group">
          <div className="flex items-center gap-2.5">
            {/* YUPO Logo Container */}
            <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-white/20 shadow-md bg-yupo-blue flex items-center justify-center flex-shrink-0">
              <Image 
                src="/images/logo/YUP-O_LOGO.png" 
                alt="YUPO Logo" 
                fill 
                className="object-cover"
              />
            </div>
            {/* City of Tabuk Logo Container */}
            <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-white/20 shadow-md bg-white flex items-center justify-center flex-shrink-0">
              <Image 
                src="/images/logo/Tabuk-City-Seal.png" 
                alt="City of Tabuk Logo" 
                fill 
                className="object-cover"
              />
            </div>
          </div>
        </Link>

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-xs font-bold uppercase tracking-wider">
          <Link
            href="/about"
            className={`transition-colors hover:text-yupo-yellow ${
              scrolled ? "text-yupo-navy" : "text-white/90"
            }`}
          >
            About
          </Link>
          <Link
            href="/initiatives"
            className={`transition-colors hover:text-yupo-yellow ${
              scrolled ? "text-yupo-navy" : "text-white/90"
            }`}
          >
            Initiatives
          </Link>
          <Link
            href="/programs"
            className={`transition-colors hover:text-yupo-yellow ${
              scrolled ? "text-yupo-navy" : "text-white/90"
            }`}
          >
            Programs
          </Link>

          {/* Leadership Dropdown (Desktop) */}
          <div 
            className="relative py-2"
            onMouseEnter={() => setLeadershipDropdownOpen(true)}
            onMouseLeave={() => setLeadershipDropdownOpen(false)}
          >
            <button
              className={`flex items-center gap-1 transition-colors hover:text-yupo-yellow focus:outline-none ${
                scrolled ? "text-yupo-navy" : "text-white/90"
              }`}
            >
              Leadership <ChevronDown size={14} className={`transition-transform duration-200 ${leadershipDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {leadershipDropdownOpen && (
              <div className="absolute top-full left-0 w-64 bg-white text-yupo-navy shadow-xl rounded-2xl py-3 border border-gray-100 flex flex-col gap-1 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                {leadershipSubLinks.map((sub) => (
                  <Link
                    key={sub.name}
                    href={sub.href}
                    className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-yupo-yellow/10 hover:text-yupo-blue transition-colors"
                  >
                    {sub.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/news"
            className={`transition-colors hover:text-yupo-yellow ${
              scrolled ? "text-yupo-navy" : "text-white/90"
            }`}
          >
            News
          </Link>
        </nav>

        {/* Right: Join CTA & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <Link
            href="#membership"
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 bg-yupo-yellow text-yupo-navy font-extrabold text-xs uppercase tracking-wider rounded-2xl hover:bg-yellow-400 transition-all transform hover:-translate-y-0.5 shadow-lg"
          >
            Join YUPO
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2.5 rounded-2xl bg-white/10 backdrop-blur-md ${scrolled ? "text-yupo-navy bg-gray-100" : "text-white"}`}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-yupo-navy text-white border-t border-white/10 px-6 py-8 flex flex-col gap-5 lg:hidden shadow-2xl backdrop-blur-xl max-h-[80vh] overflow-y-auto">
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-bold uppercase tracking-wider hover:text-yupo-yellow transition-colors"
          >
            About
          </Link>
          <Link
            href="/initiatives"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-bold uppercase tracking-wider hover:text-yupo-yellow transition-colors"
          >
            Initiatives
          </Link>
          <Link
            href="/programs"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-bold uppercase tracking-wider hover:text-yupo-yellow transition-colors"
          >
            Programs
          </Link>

          {/* Mobile Leadership Accordion */}
          <div className="flex flex-col gap-2">
            <button
              onClick={() => setMobileLeadershipOpen(!mobileLeadershipOpen)}
              className="flex items-center justify-between text-base font-bold uppercase tracking-wider hover:text-yupo-yellow transition-colors w-full text-left"
            >
              Leadership <ChevronDown size={16} className={`transition-transform duration-200 ${mobileLeadershipOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileLeadershipOpen && (
              <div className="pl-4 flex flex-col gap-3 border-l border-white/20 my-2">
                {leadershipSubLinks.map((sub) => (
                  <Link
                    key={sub.name}
                    href={sub.href}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setMobileLeadershipOpen(false);
                    }}
                    className="text-xs font-semibold uppercase tracking-wider text-gray-300 hover:text-yupo-yellow transition-colors"
                  >
                    {sub.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/news"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-bold uppercase tracking-wider hover:text-yupo-yellow transition-colors"
          >
            News
          </Link>

          <Link
            href="#membership"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full py-3.5 bg-yupo-yellow text-yupo-navy text-center font-black text-xs uppercase tracking-wider rounded-2xl shadow-lg mt-2"
          >
            Join YUPO
          </Link>
        </div>
      )}
    </header>
  );
}