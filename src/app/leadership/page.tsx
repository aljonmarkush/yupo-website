"use client";

import React, { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
} from "lucide-react";

export default function LeadershipPage() {
  const [selectedLeader, setSelectedLeader] = useState<any | null>(null);

  const allExecutives = [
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
        twitter: "#",
        instagram: "#",
        website: "https://yen005.vercel.app/",
      },
    },
    {
      position: "Vice President for Internal Affairs",
      name: "Mart Jacob T. Baybayan",
      program: "Science, Technology, Engineering, and Math",
      affiliation: "Tabuk City National High School",
      image: "/images/logo/YUP-O_LOGO.png",
      email: "martbaybayan@gmail.com",
      bio: "Coordinates internal programs, bridging high school student councils and city-wide initiatives to foster grassroots leadership.",
      website: "https://yupo-tabuk.org/",
      socials: {
        facebook: "https://www.facebook.com/share/1F21mKKFag/",
        twitter: "#",
        instagram: "#",
        website: "#",
      },
    },
    {
      position: "Vice President for External Affairs",
      name: "Kwadro Uno Saclag",
      program: "Science, Technology, Engineering, and Math",
      affiliation: "Tabuk City National High School",
      image: "/images/logo/YUP-O_LOGO.png",
      email: "",
      bio: "Builds strategic partnerships with external organizations, government agencies, and stakeholders to expand youth opportunities.",
      website: "",
      socials: { facebook: "#", twitter: "#", instagram: "#", website: "#" },
    },
    {
      position: "Secretary-General",
      name: "Sarah Mae R. Martinez",
      program: "BS Secondary Education",
      affiliation: "Kalinga State University - Bulanao Campus",
      image: "/images/logo/YUP-O_LOGO.png",
      email: "sarahmaemartinez7@gmail.com",
      bio: "Manages organizational documentation, official records, communications, and administrative workflows for executive meetings.",
      website: "",
      socials: {
        facebook: "https://www.facebook.com/share/1CNhA6SvHh/",
        twitter: "#",
        instagram: "#",
        website: "#",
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
        twitter: "#",
        instagram: "#",
        website: "#",
      },
    },
    {
      position: "Treasurer",
      name: "Francis Paul C. Jokico",
      program: "BS Social Work",
      affiliation: "International School of Asia and the Pacific - Kalinga Campus",
      image: "/images/Executive Officers/JOJIKO.jpg",
      email: "jokicofrancispaul@gmail.com",
      bio: "Oversees financial planning, budget allocations, transparency reports, and fund management for city-wide youth events.",
      website: "",
      socials: {
        facebook: "https://www.facebook.com/share/1EzfNiP4BA/",
        twitter: "#",
        instagram: "#",
        website: "#",
      },
    },
    {
      position: "Auditor",
      name: "Gabriel Gonzales",
      program: "BS Computer Engineering",
      affiliation: "Kalinga State University - Bulanao Campus",
      image: "/images/Executive Officers/GABRIEL.png",
      email: "gabrielnicksongonzales@gmail.com",
      bio: "Ensures fiscal accountability and reviews financial transactions to maintain complete transparency across all operations.",
      website: "",
      socials: { facebook: "#", twitter: "#", instagram: "#", website: "#" },
    },
    {
      position: "Business Manager",
      name: "Sally Ann A. Uganiza",
      program: "BS Tourism",
      affiliation: "Kalinga State University - Bulanao Campus",
      image: "/images/logo/YUP-O_LOGO.png",
      email: "uganizamarisol@gmail.com",
      bio: "Manages organizational logistics, resource mobilization, and sponsorship coordination for youth programs.",
      website: "",
      socials: { facebook: "#", twitter: "#", instagram: "#", website: "#" },
    },
    {
      position: "Business Manager",
      name: "Mark L. Tallongon",
      program: "BS Nursing",
      affiliation: "Saint Tonis College, Inc.",
      image: "/images/logo/YUP-O_LOGO.png",
      email: "markloguna3@gmail.com",
      bio: "Coordinates event resources, procurement, and partnership logistics to support YUP-O's community initiatives.",
      website: "",
      socials: { facebook: "#", twitter: "#", instagram: "#", website: "#" },
    },
    {
      position: "Public Information Officer",
      name: "",
      program: "",
      affiliation: "",
      image: "/images/logo/YUP-O_LOGO.png",
      email: "",
      bio: "Speaks on behalf of the organization and manages public relations campaigns, press releases, and community announcements.",
      website: "",
      socials: { facebook: "#", twitter: "#", instagram: "#", website: "#" },
    },
    {
      position: "Public Information Officer",
      name: "",
      program: "",
      affiliation: "",
      image: "/images/logo/YUP-O_LOGO.png",
      email: "",
      bio: "Speaks on behalf of the organization and manages public relations campaigns, press releases, and community announcements.",
      website: "",
      socials: { facebook: "#", twitter: "#", instagram: "#", website: "#" },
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
        twitter: "#",
        instagram: "#",
        website: "#",
      },
    },
    {
      position: "Assistant Media Content Manager",
      name: "Princess S. Odiem",
      program: "Science, Technology, Engineering, and Math",
      affiliation: "International School of Asia and the Pacific - Kalinga Campus",
      image: "/images/Executive Officers/PRINCESS.png",
      email: "princessodiem@gmail.com",
      bio: "Supports digital media production, visual storytelling, and online engagement across YUP-O's platforms.",
      website: "https://yupo-tabuk.org/",
      socials: {
        facebook: "https://www.facebook.com/share/18pt7EGkqY/",
        twitter: "#",
        instagram: "#",
        website: "#",
      },
    },
    {
      position: "Sergeant-at-arms",
      name: "Wxyz Brent B. Wagawag",
      program: "Science, Technology, Engineering, and Math",
      affiliation: "Saint Tonis College, Inc.",
      image: "/images/logo/YUP-O_LOGO.png",
      email: "wxyzwagawag123@gmail.com",
      bio: "Maintains order, discipline, and smooth coordination during assemblies, meetings, and city-wide youth events.",
      website: "",
      socials: { facebook: "#", twitter: "#", instagram: "#", website: "#" },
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
        twitter: "#",
        instagram: "#",
        website: "#",
      },
    },
    {
      position: "Director for Membership and Organizational Relations",
      name: "Karl Jade B. Wanason",
      program: "Doctor of Dental Medicine",
      affiliation: "Centro Escolar University - Manila",
      image: "/images/logo/YUP-O_LOGO.png",
      email: "karljadewanason@gmail.com",
      bio: "Oversees member recruitment, retention, and strong organizational relations across youth groups and partner institutions.",
      website: "",
      socials: { facebook: "#", twitter: "#", instagram: "#", website: "#" },
    },
    {
      position: "Director for Youth Leadership and Development",
      name: "Marcelo Mappala Anog Jr.",
      program: "BSBA - Financial Management",
      affiliation: "Kalinga State University - Dagupan Campus",
      image: "/images/logo/YUP-O_LOGO.png",
      email: "mjanog17@gmail.com",
      bio: "Designs and leads leadership trainings, capacity-building seminars, and personal growth programs for Tabuk City youth.",
      website: "",
      socials: {
        facebook: "https://www.facebook.com/share/1DsCps69Sa/?mibextid=wwXIfr",
        twitter: "#",
        instagram: "#",
        website: "#",
      },
    },
    {
      position: "Director for Programs and Initiatives",
      name: "Dick Nalog",
      program: "",
      affiliation: "",
      image: "/images/logo/YUP-O_LOGO.png",
      email: "",
      bio: "Spearheads the planning, execution, and evaluation of YUP-O's core community programs and strategic initiatives.",
      website: "",
      socials: { facebook: "#", twitter: "#", instagram: "#", website: "#" },
    },
    {
      position: "Director for Peace and Community Engagement",
      name: "Simon L. Olatic",
      program: "STEM Engineering",
      affiliation: "Kalinga National High School",
      image: "/images/logo/YUP-O_LOGO.png",
      email: "simonliban8@gmail.com",
      bio: "Promotes peacebuilding, civic participation, and grassroots community outreach across Tabuk City.",
      website: "",
      socials: {
        facebook: "https://www.facebook.com/share/1LpFXjLTuk/",
        twitter: "#",
        instagram: "#",
        website: "#",
      },
    },
    {
      position: "Director for Youth Leadership and Development",
      name: "Jhame Carlo Toquero Ambatcan",
      program: "STEM",
      affiliation: "Saint Tonis College, Inc.",
      image: "/images/logo/YUP-O_LOGO.png",
      email: "ambatcanjc@gmail.com",
      bio: "Co-leads youth leadership workshops, student networking, and developmental initiatives empowering young changemakers.",
      website: "",
      socials: {
        facebook: "https://www.facebook.com/share/1TKtEs9Fgf/",
        twitter: "#",
        instagram: "#",
        website: "#",
      },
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
            Organizational Hierarchy
          </span>
          <h1 className="font-sans text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6 [-webkit-text-stroke:1px_currentColor]">
            Our <span className="text-yupo-yellow">Leadership</span>
          </h1>
          <p className="max-w-3xl mx-auto text-gray-300 text-sm md:text-base leading-relaxed">
            Meet the dedicated executive officers driving YUP-O forward.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-24">
        {/* --- EXECUTIVE POSITIONS SECTION (3-COLUMN UNIFORM GRID) --- */}
        <div className="mb-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-yupo-blue block mb-2">
              Executive Committee
            </span>
            <h2 className="font-sans text-3xl md:text-5xl font-black tracking-tighter uppercase text-yupo-navy [-webkit-text-stroke:1px_currentColor]">
              Executive Officers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
            {allExecutives.map((leader, idx) => {
              const subtitle = [leader.affiliation, leader.email]
                .filter(Boolean)
                .join(" • ");

              return (
                <div
                  key={idx}
                  className="flex flex-col items-center text-center group"
                >
                  {/* Fixed photo height container with professional portrait aspect styling */}
                  <div className="relative w-full h-[400px] md:h-[440px] rounded-2xl overflow-hidden bg-gray-100 mb-6 shadow-md transition-transform duration-300 group-hover:shadow-xl">
                    <Image
                      src={leader.image}
                      alt={leader.name || leader.position}
                      fill
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Quick View Overlay Button */}
                    {leader.name && (
                      <div className="absolute inset-0 bg-yupo-navy/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <button
                          onClick={() => setSelectedLeader(leader)}
                          className="w-full py-3 bg-yupo-yellow text-yupo-navy font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-2"
                        >
                          View Profile <ExternalLink size={14} />
                        </button>
                      </div>
                    )}
                  </div>

                  {leader.name && (
                    <h3 className="text-lg md:text-xl font-black tracking-tight text-yupo-navy uppercase mb-1">
                      {leader.name}
                    </h3>
                  )}

                  <p className="text-xs md:text-sm font-bold text-gray-600 uppercase tracking-wider mb-3">
                    {leader.position}
                  </p>

                  {subtitle && (
                    <p className="text-xs text-gray-500 max-w-xs leading-relaxed mb-4">
                      {subtitle}
                    </p>
                  )}

                  {leader.name && (
                    <div className="flex items-center gap-3">
                      <a
                        href={leader.socials.facebook}
                        target={
                          leader.socials.facebook !== "#" ? "_blank" : undefined
                        }
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-full bg-yupo-navy text-white hover:bg-yupo-blue flex items-center justify-center transition-all"
                      >
                        <Facebook size={14} />
                      </a>
                      <a
                        href={leader.socials.twitter}
                        className="w-8 h-8 rounded-full bg-yupo-navy text-white hover:bg-yupo-blue flex items-center justify-center transition-all"
                      >
                        <Twitter size={14} />
                      </a>
                      <a
                        href={leader.socials.instagram}
                        className="w-8 h-8 rounded-full bg-yupo-navy text-white hover:bg-yupo-blue flex items-center justify-center transition-all"
                      >
                        <Instagram size={14} />
                      </a>
                      <a
                        href={leader.socials.website}
                        className="w-8 h-8 rounded-full bg-yupo-navy text-white hover:bg-yupo-blue flex items-center justify-center transition-all"
                      >
                        <Globe size={14} />
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Leader Profile Modal */}
      {selectedLeader && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative border border-gray-100 flex flex-col md:flex-row">
            {/* Modal Image Section */}
            <div className="relative w-full md:w-1/2 h-72 md:h-auto bg-gray-100">
              <Image
                src={selectedLeader.image}
                alt={selectedLeader.name || selectedLeader.position}
                fill
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:hidden" />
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
                <div className="flex items-center justify-between mb-4">
                  <span className="hidden md:inline-block text-[10px] font-mono font-bold uppercase tracking-widest bg-yupo-yellow/20 text-yupo-blue px-2.5 py-1 rounded-md">
                    {selectedLeader.position}
                  </span>
                  <button
                    onClick={() => setSelectedLeader(null)}
                    className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-yupo-navy transition-colors ml-auto"
                    aria-label="Close modal"
                  >
                    <X size={18} />
                  </button>
                </div>

                <h3 className="hidden md:block text-2xl font-black text-yupo-navy uppercase tracking-tight mb-2">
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
                        className="text-yupo-blue flex-shrink-0 mt-0.5"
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
                        className="text-yupo-blue flex-shrink-0 mt-0.5"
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
                        className="text-yupo-blue flex-shrink-0 mt-0.5"
                      />
                      <div>
                        <span className="font-bold block text-yupo-navy">
                          Email Address
                        </span>
                        <a
                          href={`mailto:${selectedLeader.email}`}
                          className="text-yupo-blue hover:underline"
                        >
                          {selectedLeader.email}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <a
                  href={selectedLeader.socials.facebook}
                  target={
                    selectedLeader.socials.facebook !== "#"
                      ? "_blank"
                      : undefined
                  }
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-yupo-navy text-white hover:bg-yupo-blue flex items-center justify-center transition-all shadow-sm"
                >
                  <Facebook size={16} />
                </a>
                <a
                  href={selectedLeader.socials.twitter}
                  className="w-9 h-9 rounded-xl bg-yupo-navy text-white hover:bg-yupo-blue flex items-center justify-center transition-all shadow-sm"
                >
                  <Twitter size={16} />
                </a>
                <a
                  href={selectedLeader.socials.instagram}
                  className="w-9 h-9 rounded-xl bg-yupo-navy text-white hover:bg-yupo-blue flex items-center justify-center transition-all shadow-sm"
                >
                  <Instagram size={16} />
                </a>
                <a
                  href={selectedLeader.socials.website}
                  className="w-9 h-9 rounded-xl bg-yupo-navy text-white hover:bg-yupo-blue flex items-center justify-center transition-all shadow-sm ml-auto"
                >
                  <Globe size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}