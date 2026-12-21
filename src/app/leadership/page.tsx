"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ScrollProgressBar } from "@/components/RevealOnScroll";
import {
  Facebook,
  Twitter,
  Instagram,
  Globe,
  X,
  ExternalLink,
  GraduationCap,
  Building2,
  Mail,
  Sparkles,
} from "lucide-react";

interface Leader {
  position: string;
  name: string;
  program: string;
  affiliation: string;
  image: string;
  email: string;
  bio: string;
  website: string;
  socials: {
    facebook: string;
    twitter: string;
    instagram: string;
    website: string;
  };
}

const PLACEHOLDER_LOGO = "/images/logo/YUP-O_LOGO.png";

const executiveOfficers: Leader[] = [
  {
    position: "President",
    name: "John L. Palangeo",
    program: "BS Information Technology",
    affiliation: "STI College Legazpi",
    image: "/images/Executive Officers/JOHHHNN.png",
    email: "johnpalangeo96@gmail.com",
    bio: "Leading YUP-O with a vision for tech-driven community engagement, digital transformation, and holistic youth empowerment across Tabuk City.",
    website: "https://yupo-tabuk.org/",
    socials: {
      facebook: "https://www.facebook.com/whateveryen005",
      twitter: "",
      instagram: "",
      website: "https://yen005.vercel.app/",
    },
  },
  {
    position: "Vice President for Internal Affairs",
    name: "Mart Jacob T. Baybayan",
    program: "Science, Technology, Engineering, and Math",
    affiliation: "Tabuk City National High School",
    image: PLACEHOLDER_LOGO,
    email: "martbaybayan@gmail.com",
    bio: "Coordinates internal programs, bridging high school student councils and city-wide initiatives to foster grassroots leadership.",
    website: "https://yupo-tabuk.org/",
    socials: {
      facebook: "https://www.facebook.com/share/1F21mKKFag/",
      twitter: "",
      instagram: "",
      website: "",
    },
  },
  {
    position: "Vice President for External Affairs",
    name: "Kwadro Uno B. Saclag",
    program: "Science, Technology, Engineering, and Math",
    affiliation: "Tabuk City National High School",
    image: "/images/Executive Officers/SACLAG.jpeg",
    email: "",
    bio: "Builds strategic partnerships with external organizations, government agencies, and stakeholders to expand youth opportunities.",
    website: "",
    socials: { facebook: "", twitter: "", instagram: "", website: "" },
  },
  {
    position: "Secretary-General",
    name: "Sarah Mae R. Martinez",
    program: "BS Secondary Education",
    affiliation: "Kalinga State University - Bulanao Campus",
    image: PLACEHOLDER_LOGO,
    email: "sarahmaemartinez7@gmail.com",
    bio: "Manages organizational documentation, official records, communications, and administrative workflows for executive meetings.",
    website: "",
    socials: {
      facebook: "https://www.facebook.com/share/1CNhA6SvHh/",
      twitter: "",
      instagram: "",
      website: "",
    },
  },
  {
    position: "Assistant Secretary",
    name: "Hadji Rayver B. Wanason",
    program: "Political Science",
    affiliation: "Kalinga State University - Dagupan Campus",
    image: "/images/Executive Officers/WANASON.jpg",
    email: "hadjiwanason@gmail.com",
    bio: "Supports secretarial operations and ensures streamlined correspondence between committees and institutional heads.",
    website: "",
    socials: {
      facebook: "https://www.facebook.com/hadji.wanason.9/directory_links",
      twitter: "",
      instagram: "",
      website: "",
    },
  },
  {
    position: "Treasurer",
    name: "Francis Paul C. Jokico",
    program: "BS Social Work",
    affiliation:
      "International School of Asia and the Pacific - Kalinga Campus",
    image: "/images/Executive Officers/JOJIKO.jpg",
    email: "jokicofrancispaul@gmail.com",
    bio: "Oversees financial planning, budget allocations, transparency reports, and fund management for city-wide youth events.",
    website: "",
    socials: {
      facebook: "https://www.facebook.com/share/1EzfNiP4BA/",
      twitter: "",
      instagram: "",
      website: "",
    },
  },
  {
    position: "Auditor",
    name: "Princess S. Odiem",
    program: "Science, Technology, Engineering, and Math",
    affiliation:
      "International School of Asia and the Pacific - Kalinga Campus",
    image: "/images/Executive Officers/ODIEM.jpg",
    email: "princessodiem@gmail.com",
    bio: "Ensures fiscal accountability and reviews financial transactions to maintain complete transparency across all operations.",
    website: "",
    socials: {
      facebook: "https://www.facebook.com/share/18pt7EGkqY/",
      twitter: "",
      instagram: "",
      website: "",
    },
  },
  {
    position: "Business Manager",
    name: "Sally Ann A. Uganiza",
    program: "BS Tourism",
    affiliation: "Kalinga State University - Bulanao Campus",
    image: PLACEHOLDER_LOGO,
    email: "uganizamarisol@gmail.com",
    bio: "Manages organizational logistics, resource mobilization, and sponsorship coordination for youth programs.",
    website: "",
    socials: { facebook: "", twitter: "", instagram: "", website: "" },
  },
  {
    position: "Business Manager",
    name: "Gabriel Gonzales",
    program: "BS Computer Engineering",
    affiliation: "Kalinga State University - Bulanao Campus",
    image: "/images/Executive Officers/GABRIEL.png",
    email: "gabrielnicksongonzales@gmail.com",
    bio: "Manages organizational logistics, resource mobilization, and sponsorship coordination for youth programs.",
    website: "",
    socials: { facebook: "", twitter: "", instagram: "", website: "" },
  },
  {
    position: "Business Manager",
    name: "Caddawan, Kieth Lancer G.",
    program: "Science, Technology, Engineering, and Math",
    affiliation: "Saint Tonis College, Inc.",
    image: "/images/Executive Officers/CADDAWAN.jpg",
    email: "caddawanbradsky@gmail.com",
    bio: "Coordinates event resources, procurement, and partnership logistics to support YUP-O's community initiatives.",
    website: "",
    socials: {
      facebook: "https://www.facebook.com/profile.php?id=61587949058303",
      twitter: "",
      instagram: "",
      website: "",
    },
  },
  {
    position: "Public Information Officer",
    name: "",
    program: "",
    affiliation: "",
    image: PLACEHOLDER_LOGO,
    email: "",
    bio: "Speaks on behalf of the organization and manages public relations campaigns, press releases, and community announcements.",
    website: "",
    socials: { facebook: "", twitter: "", instagram: "", website: "" },
  },
  {
    position: "Public Information Officer",
    name: "",
    program: "",
    affiliation: "",
    image: PLACEHOLDER_LOGO,
    email: "",
    bio: "Speaks on behalf of the organization and manages public relations campaigns, press releases, and community announcements.",
    website: "",
    socials: { facebook: "", twitter: "", instagram: "", website: "" },
  },
  {
    position: "Media Content Manager",
    name: "Maryanne C. Blanco",
    program: "Science, Technology, Engineering, and Math",
    affiliation: "Saint Tonis College, Inc.",
    image: "/images/Executive Officers/MARYANNE.png",
    email: "mcubitb@gmail.com",
    bio: "Directs digital media production, web content strategy, graphic design workflows, and online community engagement.",
    website: "https://yupo-tabuk.org/",
    socials: {
      facebook: "https://www.facebook.com/share/1ENzaSAegU/",
      twitter: "",
      instagram: "",
      website: "",
    },
  },
  {
    position: "Assistant Media Content Manager",
    name: "",
    program: "",
    affiliation: "",
    image: PLACEHOLDER_LOGO,
    email: "",
    bio: "Supports digital media production, visual storytelling, and online engagement across YUP-O's platforms.",
    website: "",
    socials: { facebook: "", twitter: "", instagram: "", website: "" },
  },
  {
    position: "Sergeant-at-arms",
    name: "Wxyz Brent B. Wagawag",
    program: "Science, Technology, Engineering, and Math",
    affiliation: "Saint Tonis College, Inc.",
    image: PLACEHOLDER_LOGO,
    email: "wxyzwagawag123@gmail.com",
    bio: "Maintains order, discipline, and smooth coordination during assemblies, meetings, and city-wide youth events.",
    website: "",
    socials: { facebook: "", twitter: "", instagram: "", website: "" },
  },
  {
    position: "Sergeant-at-arms",
    name: "Denver Lhan C. Pinated",
    program: "Arts, Social Science, & Humanities",
    affiliation: "Kalinga National High School",
    image: "/images/Executive Officers/PINATED.png",
    email: "dendenclem421@gmail.com",
    bio: "Ensures safety, order, and active participant coordination across YUP-O's community activities and forums.",
    website: "",
    socials: {
      facebook: "https://www.facebook.com/denver.lhan.clemente.pinated",
      twitter: "",
      instagram: "",
      website: "",
    },
  },
];

const directorateOfficers: Leader[] = [
  {
    position: "Director for Membership and Organizational Relations",
    name: "Karl Jade B. Wanason",
    program: "Doctor of Dental Medicine",
    affiliation: "Centro Escolar University - Manila",
    image: PLACEHOLDER_LOGO,
    email: "karljadewanason@gmail.com",
    bio: "Oversees member recruitment, retention, and strong organizational relations across youth groups and partner institutions.",
    website: "",
    socials: { facebook: "", twitter: "", instagram: "", website: "" },
  },
  {
    position: "Director for Youth Leadership and Development",
    name: "Marcelo Mappala Anog Jr.",
    program: "BSBA - Financial Management",
    affiliation: "Kalinga State University - Dagupan Campus",
    image: PLACEHOLDER_LOGO,
    email: "mjanog17@gmail.com",
    bio: "Designs and leads leadership trainings, capacity-building seminars, and personal growth programs for Tabuk City youth.",
    website: "",
    socials: {
      facebook: "https://www.facebook.com/share/1DsCps69Sa/?mibextid=wwXIfr",
      twitter: "",
      instagram: "",
      website: "",
    },
  },
  {
    position: "Director for Programs and Initiatives",
    name: "Dick Lugao Nalog",
    program: "",
    affiliation: "",
    image: PLACEHOLDER_LOGO,
    email: "",
    bio: "Spearheads the planning, execution, and evaluation of YUP-O's core community programs and strategic initiatives.",
    website: "",
    socials: { facebook: "", twitter: "", instagram: "", website: "" },
  },
  {
    position: "Director for Peace and Community Engagement",
    name: "Simon L. Olatic",
    program: "STEM Engineering",
    affiliation: "Kalinga National High School",
    image: PLACEHOLDER_LOGO,
    email: "simonliban8@gmail.com",
    bio: "Promotes peacebuilding, civic participation, and grassroots community outreach across Tabuk City.",
    website: "",
    socials: {
      facebook: "https://www.facebook.com/share/1LpFXjLTuk/",
      twitter: "",
      instagram: "",
      website: "",
    },
  },
  {
    position: "Director for Youth Leadership and Development",
    name: "Jhame Carlo Toquero Ambatcan",
    program: "STEM",
    affiliation: "Saint Tonis College, Inc.",
    image: PLACEHOLDER_LOGO,
    email: "ambatcanjc@gmail.com",
    bio: "Co-leads youth leadership workshops, student networking, and developmental initiatives empowering young changemakers.",
    website: "",
    socials: {
      facebook: "https://www.facebook.com/share/1TKtEs9Fgf/",
      twitter: "",
      instagram: "",
      website: "",
    },
  },
];

const hasLink = (url?: string) => Boolean(url && url !== "#");

export default function LeadershipPage() {
  const [selectedLeader, setSelectedLeader] = useState<Leader | null>(null);

  useEffect(() => {
    if (!selectedLeader) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedLeader(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedLeader]);

  const renderLeaderCard = (leader: Leader, key: string) => {
    const isPlaceholder = leader.image === PLACEHOLDER_LOGO;
    const isVacant = !leader.name;
    const subtitle = [leader.affiliation, leader.email]
      .filter(Boolean)
      .join(" • ");

    return (
      <div key={key} className="flex flex-col items-center text-center group">
        {/* Portrait / Studio Emblem Frame — directly tappable on mobile */}
        <div
          onClick={() => !isVacant && setSelectedLeader(leader)}
          className={`relative w-full h-[380px] sm:h-[400px] md:h-[440px] rounded-2xl overflow-hidden bg-gray-100 mb-6 shadow-md transition-all duration-300 group-hover:shadow-xl ${
            !isVacant ? "cursor-pointer" : ""
          }`}
        >
          {isPlaceholder ? (
            <div className="relative w-full h-full bg-gradient-to-br from-[#070f26] via-yupo-navy to-[#0c235c] flex flex-col items-center justify-center p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 0)",
                  backgroundSize: "20px 20px",
                }}
              />
              <div className="relative w-40 h-40 rounded-full overflow-hidden shadow-2xl ring-2 ring-white/15 group-hover:ring-yupo-yellow/60 transition-all duration-500 group-hover:scale-105">
                <Image
                  src={leader.image}
                  alt={leader.name || leader.position}
                  fill
                  sizes="160px"
                  className="object-cover scale-[1.05]"
                />
              </div>
              {isVacant && (
                <span className="mt-5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-yupo-yellow/15 border border-yupo-yellow/40 text-yupo-yellow text-[10px] font-mono font-bold uppercase tracking-widest">
                  <Sparkles size={12} />
                  Position Open
                </span>
              )}
            </div>
          ) : (
            <Image
              src={leader.image}
              alt={leader.name || leader.position}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          )}

          {/* Quick View Overlay Button */}
          {!isVacant && (
            <div className="absolute inset-0 bg-yupo-navy/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedLeader(leader);
                }}
                className="w-full py-3 bg-yupo-yellow text-yupo-navy font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-2 hover:bg-white"
              >
                View Profile <ExternalLink size={14} />
              </button>
            </div>
          )}
        </div>

        <h3 className="text-lg md:text-xl font-black tracking-tight text-yupo-navy uppercase mb-1">
          {leader.name || "Open Position"}
        </h3>

        <p className="text-xs md:text-sm font-bold text-yupo-blue uppercase tracking-wider mb-3">
          {leader.position}
        </p>

        {subtitle && (
          <p className="text-xs text-gray-500 max-w-xs leading-relaxed mb-4 break-words">
            {subtitle}
          </p>
        )}

        {!isVacant && (
          <div className="flex items-center justify-center gap-2.5">
            {hasLink(leader.socials.facebook) && (
              <a
                href={leader.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${leader.name} on Facebook`}
                className="w-8 h-8 rounded-full bg-yupo-navy text-white hover:bg-yupo-blue flex items-center justify-center transition-all"
              >
                <Facebook size={14} />
              </a>
            )}
            {hasLink(leader.socials.twitter) && (
              <a
                href={leader.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${leader.name} on Twitter`}
                className="w-8 h-8 rounded-full bg-yupo-navy text-white hover:bg-yupo-blue flex items-center justify-center transition-all"
              >
                <Twitter size={14} />
              </a>
            )}
            {hasLink(leader.socials.instagram) && (
              <a
                href={leader.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${leader.name} on Instagram`}
                className="w-8 h-8 rounded-full bg-yupo-navy text-white hover:bg-yupo-blue flex items-center justify-center transition-all"
              >
                <Instagram size={14} />
              </a>
            )}
            {hasLink(leader.socials.website) && (
              <a
                href={leader.socials.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${leader.name}'s Website`}
                className="w-8 h-8 rounded-full bg-yupo-navy text-white hover:bg-yupo-blue flex items-center justify-center transition-all"
              >
                <Globe size={14} />
              </a>
            )}
            {leader.email && (
              <a
                href={`mailto:${leader.email}`}
                aria-label={`Email ${leader.name}`}
                className="w-8 h-8 rounded-full bg-yupo-navy text-white hover:bg-yupo-blue flex items-center justify-center transition-all"
              >
                <Mail size={14} />
              </a>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <main className="min-h-screen bg-white text-yupo-navy selection:bg-yupo-yellow selection:text-yupo-navy overflow-x-clip">
      <ScrollProgressBar />
      <Navbar />

      {/* Hero Header Banner */}
      <section className="pt-36 pb-24 bg-[#050914] text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-yupo-blue/25 via-yupo-navy/40 to-[#050914]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-yupo-blue/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-yupo-yellow/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-yupo-yellow mb-4">
            Organizational Hierarchy
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.95] mb-6 [-webkit-text-stroke:1px_currentColor]">
            Our <span className="text-yupo-yellow">Leadership.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-300 text-sm md:text-base leading-relaxed">
            Meet the dedicated Executive Officers and Directorate leads driving
            Youth United for Peace Organization (YUP-O) forward across Tabuk
            City.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28 space-y-24">
        {/* --- EXECUTIVE OFFICERS SECTION --- */}
        <section>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-blue block mb-2">
              Executive Committee
            </span>
            <h2 className="font-sans text-3xl md:text-5xl font-black tracking-tighter uppercase text-yupo-navy [-webkit-text-stroke:1px_currentColor]">
              Executive <span className="text-yupo-blue">Officers</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
            {executiveOfficers.map((leader, idx) =>
              renderLeaderCard(leader, `exec-${idx}`)
            )}
          </div>
        </section>

        {/* --- DIRECTORATE SECTION --- */}
        <section className="pt-20 border-t border-gray-200">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-blue block mb-2">
              Committee Heads
            </span>
            <h2 className="font-sans text-3xl md:text-5xl font-black tracking-tighter uppercase text-yupo-navy [-webkit-text-stroke:1px_currentColor]">
              The <span className="text-yupo-blue">Directorate</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
            {directorateOfficers.map((leader, idx) =>
              renderLeaderCard(leader, `dir-${idx}`)
            )}
          </div>
        </section>
      </div>

      {/* Leader Profile Modal */}
      {selectedLeader && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="leader-modal-title"
          onClick={() => setSelectedLeader(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#050914]/75 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative border border-gray-100 flex flex-col md:flex-row"
          >
            {/* Modal Image Section */}
            <div className="relative w-full md:w-1/2 h-72 md:h-auto min-h-[300px] bg-gray-100">
              {selectedLeader.image === PLACEHOLDER_LOGO ? (
                <div className="relative w-full h-full bg-gradient-to-br from-[#070f26] via-yupo-navy to-[#0c235c] flex items-center justify-center p-8">
                  <div className="relative w-36 h-36 rounded-full overflow-hidden shadow-2xl ring-2 ring-yupo-yellow/50">
                    <Image
                      src={selectedLeader.image}
                      alt={selectedLeader.name || selectedLeader.position}
                      fill
                      sizes="144px"
                      className="object-cover scale-[1.05]"
                    />
                  </div>
                </div>
              ) : (
                <Image
                  src={selectedLeader.image}
                  alt={selectedLeader.name || selectedLeader.position}
                  fill
                  className="object-cover object-top"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent md:hidden" />
              <div className="absolute bottom-4 left-4 right-4 text-white md:hidden">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest bg-yupo-yellow text-yupo-navy px-2 py-0.5 rounded">
                  {selectedLeader.position}
                </span>
                <h3 className="text-xl font-black uppercase mt-1">
                  {selectedLeader.name}
                </h3>
              </div>
            </div>

            {/* Modal Content Section */}
            <div className="p-6 md:p-8 flex flex-col justify-between w-full md:w-1/2 max-h-[80vh] overflow-y-auto">
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span className="hidden md:inline-block text-[10px] font-mono font-bold uppercase tracking-widest bg-yupo-yellow/25 text-yupo-navy px-2.5 py-1 rounded-md">
                    {selectedLeader.position}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedLeader(null)}
                    className="p-2 rounded-full bg-gray-100 hover:bg-yupo-navy hover:text-yupo-yellow text-yupo-navy transition-colors ml-auto shrink-0"
                    aria-label="Close profile modal"
                  >
                    <X size={18} />
                  </button>
                </div>

                <h3
                  id="leader-modal-title"
                  className="hidden md:block text-2xl font-black text-yupo-navy uppercase tracking-tight mb-2"
                >
                  {selectedLeader.name}
                </h3>

                <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6">
                  {selectedLeader.bio}
                </p>

                <div className="space-y-3 border-t border-gray-100 pt-4 mb-6">
                  {selectedLeader.program && (
                    <div className="flex items-start gap-3 text-xs text-gray-700">
                      <GraduationCap
                        size={16}
                        className="text-yupo-blue shrink-0 mt-0.5"
                      />
                      <div>
                        <span className="font-bold block text-yupo-navy">
                          Program / Track
                        </span>
                        {selectedLeader.program}
                      </div>
                    </div>
                  )}
                  {selectedLeader.affiliation && (
                    <div className="flex items-start gap-3 text-xs text-gray-700">
                      <Building2
                        size={16}
                        className="text-yupo-blue shrink-0 mt-0.5"
                      />
                      <div>
                        <span className="font-bold block text-yupo-navy">
                          Affiliation / School
                        </span>
                        {selectedLeader.affiliation}
                      </div>
                    </div>
                  )}
                  {selectedLeader.email && (
                    <div className="flex items-start gap-3 text-xs text-gray-700">
                      <Mail
                        size={16}
                        className="text-yupo-blue shrink-0 mt-0.5"
                      />
                      <div className="min-w-0">
                        <span className="font-bold block text-yupo-navy">
                          Email Address
                        </span>
                        <a
                          href={`mailto:${selectedLeader.email}`}
                          className="text-yupo-blue hover:underline break-all"
                        >
                          {selectedLeader.email}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-4 border-t border-gray-100">
                {hasLink(selectedLeader.socials.facebook) && (
                  <a
                    href={selectedLeader.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-9 h-9 rounded-xl bg-yupo-navy text-white hover:bg-yupo-blue flex items-center justify-center transition-all shadow-sm"
                  >
                    <Facebook size={16} />
                  </a>
                )}
                {hasLink(selectedLeader.socials.twitter) && (
                  <a
                    href={selectedLeader.socials.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter"
                    className="w-9 h-9 rounded-xl bg-yupo-navy text-white hover:bg-yupo-blue flex items-center justify-center transition-all shadow-sm"
                  >
                    <Twitter size={16} />
                  </a>
                )}
                {hasLink(selectedLeader.socials.instagram) && (
                  <a
                    href={selectedLeader.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-9 h-9 rounded-xl bg-yupo-navy text-white hover:bg-yupo-blue flex items-center justify-center transition-all shadow-sm"
                  >
                    <Instagram size={16} />
                  </a>
                )}
                {hasLink(selectedLeader.socials.website) && (
                  <a
                    href={selectedLeader.socials.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Website"
                    className="w-9 h-9 rounded-xl bg-yupo-navy text-white hover:bg-yupo-blue flex items-center justify-center transition-all shadow-sm ml-auto"
                  >
                    <Globe size={16} />
                  </a>
                )}
                {selectedLeader.email && (
                  <a
                    href={`mailto:${selectedLeader.email}`}
                    aria-label="Send Email"
                    className="w-9 h-9 rounded-xl bg-yupo-yellow text-yupo-navy hover:bg-yupo-navy hover:text-yupo-yellow flex items-center justify-center transition-all shadow-sm"
                  >
                    <Mail size={16} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}