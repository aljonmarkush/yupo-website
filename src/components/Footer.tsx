"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  ArrowUpRight,
  ArrowUp,
} from "lucide-react";

const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61580161586309";
const CONTACT_EMAIL = "youthunited4peaceorganization@gmail.com";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Initiatives", href: "/work-in-progress" },
  { label: "Programs", href: "/work-in-progress" },
  { label: "Leadership", href: "/leadership" },
  { label: "Events", href: "/#events" },
  { label: "News", href: "/#facebook" },
  { label: "Membership", href: "/#membership" },
];

const socialLinks = [
  {
    label: "Facebook",
    href: FACEBOOK_URL,
    external: true,
    icon: <Facebook size={16} />,
  },
  {
    label: "Instagram",
    href: FACEBOOK_URL,
    external: true,
    icon: <Instagram size={16} />,
  },
  {
    label: "Email Us",
    href: `mailto:${CONTACT_EMAIL}`,
    external: false,
    icon: <Mail size={16} />,
  },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="relative bg-[#050914] text-white pt-16 pb-10 overflow-hidden"
    >
      {/* Top Signature Gradient Accent Line */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-yupo-yellow/70 to-transparent"
      />

      {/* Subtle Ambient Glows & Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-yupo-blue/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-yupo-yellow/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          {/* Column 1: Brand Identity & Contact Details */}
          <div className="md:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <Link href="/" className="inline-flex items-center gap-4 group">
                <div className="relative w-16 h-16 rounded-full p-1 bg-white/5 border border-white/15 group-hover:border-yupo-yellow/60 transition-colors shrink-0">
                  <Image
                    src="/images/logo/YUP-O_LOGO.png"
                    alt="YUP-O Logo"
                    fill
                    className="object-contain p-1 drop-shadow-md rounded-full"
                  />
                </div>
                <div>
                  <span className="block font-sans font-black tracking-tighter text-2xl text-white leading-none">
                    YUP-O
                  </span>
                  <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-yupo-yellow mt-1">
                    Youth United for Peace
                  </span>
                </div>
              </Link>

              <p className="text-sm text-gray-300 leading-relaxed max-w-sm">
                Empowering young leaders across Tabuk City to serve, collaborate,
                and build lasting peace in our communities.
              </p>

              <p className="text-xs font-mono text-gray-400 italic">
                &ldquo;For the Youth, With the youth, By the youth.&rdquo;  
              </p>
            </div>

            {/* Direct Location & Email Info */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2.5 text-xs text-gray-300">
                <MapPin size={14} className="text-yupo-yellow shrink-0" />
                <span>Tabuk City, Kalinga, Philippines</span>
              </div>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2.5 text-xs text-gray-300 hover:text-yupo-yellow transition-colors"
              >
                <Mail size={14} className="text-yupo-yellow shrink-0" />
                <span>{CONTACT_EMAIL}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-yellow mb-1">
              Navigation
            </span>
            <nav className="flex flex-col gap-2.5">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group inline-flex items-center gap-1.5 text-sm text-gray-300 hover:text-white transition-colors font-medium w-fit"
                >
                  <span className="w-0 group-hover:w-2.5 h-[2px] bg-yupo-yellow transition-all duration-300 rounded-full" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3: Connect & Quick Action */}
          <div className="md:col-span-4 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <span className="block text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-yellow">
                Connect With Us
              </span>

              <div className="flex flex-col gap-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.external ? "_blank" : undefined}
                    rel={social.external ? "noopener noreferrer" : undefined}
                    className="group flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-yupo-yellow/40 transition-all"
                  >
                    <span className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-gray-200 group-hover:text-white">
                      <span className="text-yupo-yellow">{social.icon}</span>
                      {social.label}
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="text-gray-400 group-hover:text-yupo-yellow transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back-to-Top Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()} Youth United for Peace
            Organization. All Rights Reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-use"
              className="hover:text-white transition-colors"
            >
              Terms of Use
            </Link>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-yupo-yellow hover:text-yupo-navy hover:border-yupo-yellow flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}