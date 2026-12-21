"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  X,
  Megaphone,
  Clapperboard,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Users,
  Sparkles,
} from "lucide-react";

// Replace with your official Google Form / application link
const APPLICATION_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSd1vj5Bq4aoIwjwnALBknaccWTCFQv7VxVAintDsGp-7jofQQ/viewform?usp=header";
const STORAGE_KEY = "yupo_recruitment_popup_dismissed_v2";
const PILL_STORAGE_KEY = "yupo_recruitment_pill_dismissed_v2";

// Uses your existing photos in /public/images/hero/ — add or reorder anytime
const groupPhotos = [
  {
    src: "/images/hero/image1.jpg",
    caption: "Tabuk City Youth Leaders Assembly",
    tag: "Leadership",
  },
  {
    src: "/images/hero/img3.jpg",
    caption: "Community Mobilization & Service",
    tag: "Community",
  },
  {
    src: "/images/hero/img4.jpg",
    caption: "Youth Collaboration & Peace Dialogues",
    tag: "Unity",
  },
  {
    src: "/images/hero/img5.jpg",
    caption: "Empowering Young Changemakers",
    tag: "Impact",
  },
];

interface RoleOption {
  id: string;
  title: string;
  shortTitle: string;
  slots: number;
  summary: string;
  responsibilities: string[];
  icon: React.ReactNode;
}

const openRoles: RoleOption[] = [
  {
    id: "pio",
    title: "Public Information Officer",
    shortTitle: "Public Info Officer",
    slots: 2,
    summary:
      "Serve as the voice of YUP-O—crafting clear advisories, press updates, and campus coordination across Tabuk City.",
    responsibilities: [
      "Draft official announcements, press releases, and event recaps",
      "Coordinate updates with partner schools and youth organizations",
      "Keep community channels accurate, timely, and engaging",
    ],
    icon: <Megaphone size={17} />,
  },
  {
    id: "media-assistant",
    title: "Assistant Media Content Manager",
    shortTitle: "Asst. Media Manager",
    slots: 1,
    summary:
      "Bring YUP-O's events and advocacies to life through visual storytelling, graphics, and social media coverage.",
    responsibilities: [
      "Create publication materials, event posters, and highlight reels",
      "Assist in photo and video documentation during youth drives",
      "Maintain consistent YUP-O visual branding across platforms",
    ],
    icon: <Clapperboard size={17} />,
  },
];

export default function RecruitmentPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [showReopenPill, setShowReopenPill] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [selectedRoleId, setSelectedRoleId] = useState<string>(openRoles[0].id);

  const selectedRole =
    openRoles.find((role) => role.id === selectedRoleId) ?? openRoles[0];
  const totalSlots = openRoles.reduce((sum, role) => sum + role.slots, 0);

  // Open automatically once per session, or show subtle reopen pill if previously dismissed
  useEffect(() => {
    let dismissed = false;
    let pillDismissed = false;

    try {
      dismissed = Boolean(sessionStorage.getItem(STORAGE_KEY));
      pillDismissed = Boolean(sessionStorage.getItem(PILL_STORAGE_KEY));
    } catch {
      // Ignore storage access errors
    }

    if (dismissed) {
      if (!pillDismissed) setShowReopenPill(true);
      return;
    }

    const timer = setTimeout(() => {
      setIsOpen(true);
      requestAnimationFrame(() => setIsVisible(true));
    }, 900);

    return () => clearTimeout(timer);
  }, []);

  // Auto-advance group photos while modal is open
  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setActivePhotoIndex((prev) => (prev + 1) % groupPhotos.length);
    }, 4200);
    return () => clearInterval(interval);
  }, [isOpen]);

  // Lock background scroll & support Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleOpen = () => {
    setIsOpen(true);
    setShowReopenPill(false);
    requestAnimationFrame(() => setIsVisible(true));
  };

  const handleClose = () => {
    setIsVisible(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Ignore storage access errors
    }
    setTimeout(() => {
      setIsOpen(false);
      try {
        if (!sessionStorage.getItem(PILL_STORAGE_KEY)) {
          setShowReopenPill(true);
        }
      } catch {
        setShowReopenPill(true);
      }
    }, 200);
  };

  const handleDismissPill = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowReopenPill(false);
    try {
      sessionStorage.setItem(PILL_STORAGE_KEY, "true");
    } catch {
      // Ignore storage access errors
    }
  };

  const prevPhoto = () =>
    setActivePhotoIndex(
      (prev) => (prev - 1 + groupPhotos.length) % groupPhotos.length
    );

  const nextPhoto = () =>
    setActivePhotoIndex((prev) => (prev + 1) % groupPhotos.length);

  return (
    <>
      {/* Unobtrusive Floating Pill to Reopen Anytime After Closing */}
      {showReopenPill && !isOpen && (
        <div className="fixed bottom-5 right-5 z-[65] flex items-center gap-1.5 pl-3.5 pr-2 py-2 rounded-full bg-yupo-navy text-white border border-yupo-yellow/40 shadow-[0_14px_40px_-10px_rgba(5,9,20,0.65)] hover:border-yupo-yellow transition-all">
          <button
            type="button"
            onClick={handleOpen}
            className="inline-flex items-center gap-2.5 text-left group"
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yupo-yellow opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-yupo-yellow" />
            </span>
            <span className="text-[11px] font-black uppercase tracking-wider group-hover:text-yupo-yellow transition-colors">
              Now Recruiting
            </span>
            <span className="px-2 py-0.5 rounded-full bg-yupo-yellow text-yupo-navy text-[10px] font-mono font-black">
              {totalSlots} Slots
            </span>
          </button>

          <button
            type="button"
            onClick={handleDismissPill}
            aria-label="Hide recruitment notice"
            className="w-6 h-6 rounded-full hover:bg-white/15 flex items-center justify-center text-gray-300 hover:text-white transition-colors"
          >
            <X size={13} />
          </button>
        </div>
      )}

      {/* Main Recruitment Modal */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="recruitment-popup-title"
          onClick={handleClose}
          className={`fixed inset-0 z-[80] bg-[#050914]/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 transition-opacity duration-200 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[1.75rem] bg-white text-yupo-navy shadow-[0_32px_90px_-18px_rgba(0,0,0,0.75)] ring-1 ring-white/20 grid grid-cols-1 lg:grid-cols-12 transition-all duration-300 ${
              isVisible
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-95 translate-y-3"
            }`}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close recruitment modal"
              className="absolute top-3.5 right-3.5 z-30 w-9 h-9 rounded-full bg-black/50 lg:bg-gray-100 hover:bg-yupo-navy text-white lg:text-gray-600 hover:text-yupo-yellow flex items-center justify-center backdrop-blur-md transition-all shadow-sm"
            >
              <X size={18} />
            </button>

            {/* LEFT PANEL: Full-Bleed Group Photos Carousel */}
            <div className="relative lg:col-span-5 min-h-[250px] sm:min-h-[300px] lg:min-h-[540px] bg-[#050914] overflow-hidden flex flex-col justify-between p-5 sm:p-6">
              {/* Stacked Crossfading Group Photos */}
              {groupPhotos.map((photo, index) => {
                const active = index === activePhotoIndex;
                return (
                  <div
                    key={photo.src}
                    className={`absolute inset-0 transition-all duration-700 ease-out ${
                      active
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-105 pointer-events-none"
                    }`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.caption}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-center"
                    />
                  </div>
                );
              })}

              {/* Rich Editorial Vignette for Crisp Overlays */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050914] via-[#050914]/35 to-[#050914]/55"
              />

              {/* Top Brand + Recruiting Badge */}
              <div className="relative z-10 flex items-center justify-between gap-3 pr-10 lg:pr-0">
                <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-black/45 border border-white/15 backdrop-blur-md">
                  <div className="relative w-6 h-6 rounded-full overflow-hidden shrink-0 ring-1 ring-yupo-yellow/60">
                    <Image
                      src="/images/logo/YUP-O_LOGO.png"
                      alt="YUP-O Logo"
                      fill
                      className="object-cover scale-[1.06]"
                    />
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-white">
                    YUP-O Tabuk City
                  </span>
                </div>

                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yupo-yellow text-yupo-navy text-[10px] font-black uppercase tracking-widest shadow-md">
                  <Sparkles size={11} />
                  {totalSlots} Open Slots
                </span>
              </div>

              {/* Bottom Photo Caption + Controls */}
              <div className="relative z-10 space-y-3 mt-auto">
                <div className="space-y-1">
                  <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-yellow">
                    {groupPhotos[activePhotoIndex].tag} &bull; 2026 Team
                  </span>
                  <p className="text-sm sm:text-base font-black uppercase tracking-tight text-white leading-snug">
                    {groupPhotos[activePhotoIndex].caption}
                  </p>
                </div>

                {/* Carousel Controls */}
                <div className="flex items-center justify-between pt-2 border-t border-white/15">
                  <div className="flex items-center gap-1.5">
                    {groupPhotos.map((photo, idx) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => setActivePhotoIndex(idx)}
                        aria-label={`View photo ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          idx === activePhotoIndex
                            ? "w-6 bg-yupo-yellow"
                            : "w-1.5 bg-white/40 hover:bg-white/75"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={prevPhoto}
                      aria-label="Previous group photo"
                      className="w-7 h-7 rounded-full bg-white/10 hover:bg-yupo-yellow text-white hover:text-yupo-navy border border-white/15 flex items-center justify-center backdrop-blur-md transition-all"
                    >
                      <ChevronLeft size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={nextPhoto}
                      aria-label="Next group photo"
                      className="w-7 h-7 rounded-full bg-white/10 hover:bg-yupo-yellow text-white hover:text-yupo-navy border border-white/15 flex items-center justify-center backdrop-blur-md transition-all"
                    >
                      <ChevronRight size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT PANEL: Clean Editorial Content & Role Switcher */}
            <div className="lg:col-span-7 p-6 sm:p-8 md:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                {/* Headline */}
                <div className="space-y-2 pr-6">
                  <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-yupo-blue">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Call for Youth Officers
                  </div>
                  <h2
                    id="recruitment-popup-title"
                    className="font-sans text-2xl sm:text-3xl font-black uppercase tracking-tighter leading-[1.02] text-yupo-navy"
                  >
                    WE&apos;RE GROWING OUR{" "}
                    <span className="text-yupo-blue">MEDIA &amp; COMMS</span>{" "}
                    TEAM.
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    Youth United for Peace Organization (YUP-O) is looking for
                    passionate youth leaders and creatives to fill{" "}
                    <strong className="text-yupo-navy">
                      {totalSlots} key officer positions
                    </strong>
                    .
                  </p>
                </div>

                {/* Role Selector Cards (2 Columns) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {openRoles.map((role) => {
                    const active = role.id === selectedRole.id;
                    return (
                      <button
                        key={role.id}
                        type="button"
                        onClick={() => setSelectedRoleId(role.id)}
                        className={`text-left p-3.5 rounded-2xl border-2 transition-all flex items-start gap-3 ${
                          active
                            ? "border-yupo-navy bg-yupo-navy text-white shadow-lg"
                            : "border-gray-200 bg-gray-50 hover:border-yupo-blue/50 text-yupo-navy"
                        }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            active
                              ? "bg-yupo-yellow text-yupo-navy"
                              : "bg-white text-yupo-blue border border-gray-200"
                          }`}
                        >
                          {role.icon}
                        </div>

                        <div className="min-w-0 flex-1">
                          <span
                            className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider mb-1 ${
                              active
                                ? "bg-yupo-yellow/20 text-yupo-yellow"
                                : "bg-yupo-blue/10 text-yupo-blue"
                            }`}
                          >
                            {role.slots}{" "}
                            {role.slots === 1 ? "Slot Open" : "Slots Open"}
                          </span>
                          <h3 className="text-xs sm:text-sm font-black uppercase tracking-tight leading-snug">
                            {role.title}
                          </h3>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active Role Detail Card */}
                <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200/90 space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-yupo-blue">
                      Role Overview &bull; {selectedRole.shortTitle}
                    </span>
                    <span className="text-[11px] font-mono font-bold text-gray-500">
                      Tabuk City
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                    {selectedRole.summary}
                  </p>

                  <ul className="space-y-2 pt-1">
                    {selectedRole.responsibilities.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs text-gray-700 leading-snug"
                      >
                        <CheckCircle2
                          size={14}
                          className="text-yupo-blue shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer Eligibility + Primary Action */}
              <div className="space-y-3 pt-4 border-t border-gray-200">
                <div className="flex items-center gap-2 text-[11px] font-mono text-gray-500">
                  <Users size={13} className="text-yupo-blue shrink-0" />
                  <span>
                    Open to dedicated student &amp; youth leaders across Tabuk
                    City
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <a
                    href={APPLICATION_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleClose}
                    className="group flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-yupo-navy hover:bg-yupo-blue text-yupo-yellow hover:text-white font-black text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg hover:-translate-y-0.5"
                  >
                    Apply via Official Form
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="px-5 py-3.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs uppercase tracking-wider transition-colors"
                  >
                    Browse Site First
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}