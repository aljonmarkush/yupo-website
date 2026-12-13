"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";

const navLinks = [
  { name: "About", href: "/about" },
  { name: "Initiatives", href: "/work-in-progress" }, // Change back to "/initiatives" when ready
  { name: "Programs", href: "/work-in-progress" },
];

const leadershipSubLinks = [
  { name: "Executive Officers", href: "/leadership" },
  { name: "School Organization", href: "/leadership/school-organization" },
  { name: "Organization Representatives", href: "/leadership/representatives" },
  { name: "Advisers", href: "/leadership/advisers" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [leadershipDropdownOpen, setLeadershipDropdownOpen] = useState(false);
  const [mobileLeadershipOpen, setMobileLeadershipOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 32);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isLeadershipActive = pathname?.startsWith("/leadership");

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md py-3 shadow-sm border-b border-gray-200/70"
          : "bg-gradient-to-b from-yupo-navy/70 via-yupo-navy/30 to-transparent py-5 text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
        {/* Left: YUPO Logo + Brand Lockup */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-11 h-11 md:w-12 md:h-12 rounded-full overflow-hidden ring-2 ring-white/25 group-hover:ring-yupo-yellow transition-all shadow-md bg-yupo-blue flex-shrink-0">
            <Image
              src="/images/logo/YUP-O_LOGO.png"
              alt="YUPO Logo"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span
              className={`font-display font-extrabold text-base tracking-tight transition-colors ${
                scrolled ? "text-yupo-navy" : "text-white"
              }`}
            >
              YUP-O
            </span>
            <span
              className={`hidden sm:block text-[10px] font-semibold uppercase tracking-widest transition-colors ${
                scrolled ? "text-yupo-navy/60" : "text-white/70"
              }`}
            >
              Youth United for Peace
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-9 text-xs font-bold uppercase tracking-wider">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative py-1 transition-colors hover:text-yupo-yellow ${
                  active
                    ? "text-yupo-yellow"
                    : scrolled
                    ? "text-yupo-navy"
                    : "text-white/90"
                }`}
              >
                {link.name}
              </Link>
            );
          })}

          {/* Leadership Dropdown */}
          <div
            className="relative py-2"
            onMouseEnter={() => setLeadershipDropdownOpen(true)}
            onMouseLeave={() => setLeadershipDropdownOpen(false)}
          >
            <button
              type="button"
              className={`flex items-center gap-1 uppercase tracking-wider font-bold transition-colors hover:text-yupo-yellow focus:outline-none ${
                isLeadershipActive
                  ? "text-yupo-yellow"
                  : scrolled
                  ? "text-yupo-navy"
                  : "text-white/90"
              }`}
            >
              Leadership
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${
                  leadershipDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {leadershipDropdownOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-64 z-50">
                <div className="bg-white text-yupo-navy shadow-xl shadow-yupo-navy/10 rounded-2xl p-2 border border-gray-100 flex flex-col gap-0.5">
                  {leadershipSubLinks.map((sub) => (
                    <Link
                      key={sub.name}
                      href={sub.href}
                      className={`px-4 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors ${
                        pathname === sub.href
                          ? "bg-yupo-yellow/20 text-yupo-navy"
                          : "hover:bg-gray-50 hover:text-yupo-blue"
                      }`}
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/work-in-progress"
            className={`relative py-1 transition-colors hover:text-yupo-yellow ${
              pathname === "/work-in-progress"
                ? "text-yupo-yellow"
                : scrolled
                ? "text-yupo-navy"
                : "text-white/90"
            }`}
          >
            News
          </Link>
        </nav>

        {/* Right: Join CTA & Mobile Menu Button */}
        <div className="flex items-center gap-3">
          <Link
            href="/#membership"
            className="group hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 bg-yupo-yellow text-yupo-navy font-extrabold text-xs uppercase tracking-wider rounded-full hover:brightness-105 transition-all hover:-translate-y-0.5 shadow-md shadow-yupo-yellow/20"
          >
            Join YUP-O
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2.5 rounded-full transition-colors ${
              scrolled
                ? "text-yupo-navy bg-gray-100 hover:bg-gray-200"
                : "text-white bg-white/10 hover:bg-white/20 backdrop-blur-md"
            }`}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-yupo-navy/95 text-white border-t border-white/10 px-6 py-7 flex flex-col gap-5 lg:hidden shadow-2xl backdrop-blur-xl max-h-[82vh] overflow-y-auto">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-bold uppercase tracking-wider hover:text-yupo-yellow transition-colors"
            >
              {link.name}
            </Link>
          ))}

          {/* Mobile Leadership Accordion */}
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => setMobileLeadershipOpen(!mobileLeadershipOpen)}
              className="flex items-center justify-between text-sm font-bold uppercase tracking-wider hover:text-yupo-yellow transition-colors w-full text-left"
            >
              Leadership
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  mobileLeadershipOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileLeadershipOpen && (
              <div className="pl-4 flex flex-col gap-3 border-l border-white/20 my-1.5">
                {leadershipSubLinks.map((sub) => (
                  <Link
                    key={sub.name}
                    href={sub.href}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setMobileLeadershipOpen(false);
                    }}
                    className="text-xs font-semibold uppercase tracking-wider text-white/75 hover:text-yupo-yellow transition-colors"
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
            className="text-sm font-bold uppercase tracking-wider hover:text-yupo-yellow transition-colors"
          >
            News
          </Link>

          <Link
            href="/#membership"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full py-3.5 bg-yupo-yellow text-yupo-navy text-center font-extrabold text-xs uppercase tracking-wider rounded-full shadow-lg mt-2"
          >
            Join YUP-O
          </Link>
        </div>
      )}
    </header>
  );
}