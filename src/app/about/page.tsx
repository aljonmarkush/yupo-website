"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RevealOnScroll, { ScrollProgressBar } from "@/components/RevealOnScroll";
import {
  Shield,
  Star,
  Handshake,
  Lightbulb,
  CheckCircle2,
  Eye,
  Compass,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

const pillars = [
  {
    code: "01",
    title: "PEACE",
    desc: "Promoting dialogue, understanding, respect, peaceful conflict resolution, and a culture of peace among young people.",
    icon: <Shield size={24} />,
  },
  {
    code: "02",
    title: "LEADERSHIP",
    desc: "Developing competent, ethical, responsible, and service-oriented young leaders capable of creating positive change.",
    icon: <Star size={24} />,
  },
  {
    code: "03",
    title: "SERVICE",
    desc: "Encouraging volunteerism, civic participation, community outreach, and meaningful service to communities.",
    icon: <Handshake size={24} />,
  },
  {
    code: "04",
    title: "INNOVATION & TECHNOLOGY",
    desc: "Equipping young people with digital skills, creativity, technological knowledge, and innovative approaches to address community challenges.",
    icon: <Lightbulb size={24} />,
  },
];

const initiativesList = [
  "Leadership and youth development seminars",
  "Peer-to-peer education and awareness campaigns",
  "Skills workshops and capacity-building trainings",
  "First aid and emergency preparedness programs",
  "Environmental and tree-planting activities",
  "Community clean-up drives",
  "Digital literacy and technology workshops",
  "School-to-school collaboration",
  "Youth organization networking",
  "Government and agency partnerships",
  "Volunteer and community service programs",
  "Peace-building and conflict-resolution activities",
  "Innovation and entrepreneurship initiatives",
];

// Plain logos without card holder containers
const mainPartners = [
  "/images/logo/YUP-O_LOGO.png",
  "/images/logo/YUP-O_LOGO.png",
  "/images/logo/YUP-O_LOGO.png",
  "/images/logo/YUP-O_LOGO.png",
  "/images/logo/YUP-O_LOGO.png",
  "/images/logo/YUP-O_LOGO.png",
];

const localPartners = [
  "/images/logo/YUP-O_LOGO.png",
  "/images/logo/YUP-O_LOGO.png",
  "/images/logo/YUP-O_LOGO.png",
  "/images/logo/YUP-O_LOGO.png",
];

const educationalPartners = [
  "/images/logo/YUP-O_LOGO.png",
  "/images/logo/YUP-O_LOGO.png",
  "/images/logo/YUP-O_LOGO.png",
  "/images/logo/YUP-O_LOGO.png",
  "/images/logo/YUP-O_LOGO.png",
  "/images/logo/YUP-O_LOGO.png",
  "/images/logo/YUP-O_LOGO.png",
  "/images/logo/YUP-O_LOGO.png",
  "/images/logo/YUP-O_LOGO.png",
  "/images/logo/YUP-O_LOGO.png",
  "/images/logo/YUP-O_LOGO.png",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-yupo-navy selection:bg-yupo-yellow selection:text-yupo-navy overflow-x-clip">
      <ScrollProgressBar />
      <Navbar />

      {/* Hero Header Banner */}
      <section className="pt-36 pb-24 bg-[#050914] text-white relative overflow-hidden">
        {/* Ambient Glows & Architectural Dot Grid */}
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
            About Our Organization
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.95] mb-6 [-webkit-text-stroke:1px_currentColor]">
            Youth United for{" "}
            <span className="text-yupo-yellow">Peace.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-300 text-sm md:text-base leading-relaxed">
            Uniting, empowering, and mobilizing young people in Tabuk City
            toward peace, responsible leadership, and sustainable development.
          </p>
        </div>
      </section>

      {/* Main Content Wrapper */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28 space-y-24 md:space-y-28">
        {/* 1. Who We Are */}
        <RevealOnScroll variant="zoom">
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-blue block mb-2">
                  Who We Are
                </span>
                <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-yupo-navy uppercase leading-[0.98] [-webkit-text-stroke:1px_currentColor]">
                  Youth United for Peace{" "}
                  <span className="text-yupo-blue">Organization.</span>
                </h2>
              </div>

              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                The{" "}
                <strong className="text-yupo-navy">
                  Youth United for Peace Organization (YUP-O)
                </strong>{" "}
                is a city-wide youth organization committed to uniting,
                empowering, and mobilizing young people in Tabuk City toward the
                promotion of peace, responsible leadership, community service,
                innovation, and sustainable development.
              </p>

              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                YUP-O serves as a platform where young people from different
                schools, youth organizations, communities, and sectors can come
                together to exchange ideas, develop leadership skills,
                participate in meaningful programs, and work collaboratively in
                addressing issues affecting the youth and the wider community.
              </p>

              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-yupo-navy pt-2">
                <MapPin size={15} className="text-yupo-blue" />
                Tabuk City, Kalinga, Philippines
              </div>
            </div>

            {/* Right: Clean Logo Only (Gray BG Clipped) */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden shadow-xl transition-transform duration-500 hover:scale-105">
                <Image
                  src="/images/logo/YUP-O_LOGO.png"
                  alt="YUP-O Official Emblem"
                  fill
                  className="object-cover scale-[1.04]"
                />
              </div>
            </div>
          </section>
        </RevealOnScroll>

        {/* 2. Our Purpose */}
        <RevealOnScroll variant="blur">
          <section className="relative p-8 sm:p-12 md:p-14 bg-gray-50 rounded-3xl border border-gray-200/90 shadow-sm overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-yupo-blue via-yupo-yellow to-yupo-navy"
            />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-blue block mb-2">
                  Why We Exist
                </span>
                <h3 className="font-sans text-3xl sm:text-4xl font-black uppercase tracking-tighter text-yupo-navy leading-none [-webkit-text-stroke:1px_currentColor]">
                  Our Purpose
                </h3>
              </div>

              <div className="lg:col-span-8 space-y-5">
                <p className="text-yupo-navy font-bold text-lg sm:text-xl leading-snug">
                  Young people are not merely beneficiaries of
                  development—they are active partners, leaders, volunteers,
                  innovators, and changemakers.
                </p>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  Through seminars, peer education, workshops, community
                  engagement, volunteer activities, environmental initiatives,
                  and partnerships with government agencies, schools, civil
                  society organizations, and other stakeholders, YUP-O creates
                  opportunities for young people to learn, lead, serve,
                  collaborate, and innovate.
                </p>
              </div>
            </div>
          </section>
        </RevealOnScroll>

        {/* 3. Our Four Pillars */}
        <RevealOnScroll variant="up">
          <section>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-blue block mb-2">
                  Core Foundations
                </span>
                <h2 className="font-sans text-3xl sm:text-5xl font-black tracking-tighter uppercase text-yupo-navy leading-[0.95] [-webkit-text-stroke:1px_currentColor]">
                  Our Four <span className="text-yupo-blue">Pillars.</span>
                </h2>
              </div>
              <p className="text-gray-600 text-sm max-w-sm font-medium md:text-right">
                Every program, partnership, and youth assembly is anchored on
                four guiding principles.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {pillars.map((pillar) => (
                <div
                  key={pillar.code}
                  className="group relative p-7 bg-white border border-gray-200/90 hover:border-yupo-blue/40 rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 w-28 h-28 rounded-full bg-yupo-yellow/15 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-yupo-navy text-yupo-yellow flex items-center justify-center shadow-md group-hover:scale-110 group-hover:bg-yupo-yellow group-hover:text-yupo-navy transition-all duration-300">
                        {pillar.icon}
                      </div>
                      <span className="text-xs font-mono font-bold text-gray-300 group-hover:text-yupo-blue transition-colors">
                        {pillar.code}
                      </span>
                    </div>

                    <h3 className="text-lg font-black text-yupo-navy uppercase tracking-tight mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>

                  {/* Animated Bottom Accent Bar */}
                  <div className="mt-6 h-1 w-10 group-hover:w-full bg-gradient-to-r from-yupo-blue to-yupo-yellow rounded-full transition-all duration-500" />
                </div>
              ))}
            </div>
          </section>
        </RevealOnScroll>

        {/* 4. Vision & Mission Split Cards */}
        <RevealOnScroll variant="zoom">
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Vision Card */}
            <div className="group relative p-8 sm:p-10 bg-yupo-navy text-white rounded-3xl shadow-xl overflow-hidden flex flex-col justify-between border border-white/10 hover:-translate-y-1 transition-all duration-300">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -bottom-16 w-56 h-56 rounded-full bg-yupo-blue/35 blur-3xl group-hover:bg-yupo-yellow/20 transition-colors duration-500"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 0)",
                  backgroundSize: "24px 24px",
                }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-yellow">
                    Future Outlook
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 text-yupo-yellow flex items-center justify-center">
                    <Eye size={18} />
                  </div>
                </div>
                <h3 className="font-sans text-3xl sm:text-4xl font-black uppercase tracking-tighter mb-4">
                  Our <span className="text-yupo-yellow">Vision</span>
                </h3>
                <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                  YUP-O envisions a united, empowered, responsible, and
                  peace-oriented generation of young leaders actively
                  contributing to the development of a safe, inclusive,
                  innovative, and progressive Tabuk City.
                </p>
              </div>

              <div className="relative z-10 mt-8 pt-6 border-t border-white/10 text-[11px] font-mono font-bold text-yupo-yellow uppercase tracking-[0.2em]">
                Progressive Tabuk City &rarr;
              </div>
            </div>

            {/* Mission Card */}
            <div className="group relative p-8 sm:p-10 bg-yupo-yellow text-yupo-navy rounded-3xl shadow-xl overflow-hidden flex flex-col justify-between hover:-translate-y-1 transition-all duration-300">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -bottom-16 w-56 h-56 rounded-full bg-white/35 blur-3xl"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-navy/75">
                    Core Mandate
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-yupo-navy text-yupo-yellow flex items-center justify-center">
                    <Compass size={18} />
                  </div>
                </div>
                <h3 className="font-sans text-3xl sm:text-4xl font-black uppercase tracking-tighter mb-4">
                  Our Mission
                </h3>
                <p className="font-medium leading-relaxed text-sm sm:text-base text-yupo-navy/90">
                  YUP-O shall unite youth and youth organizations throughout
                  Tabuk City by providing opportunities for leadership
                  development, peace education, collaboration, volunteerism,
                  civic participation, innovation, and community engagement.
                </p>
              </div>

              <div className="relative z-10 mt-8 pt-6 border-t border-yupo-navy/15 text-[11px] font-mono font-bold uppercase tracking-[0.2em]">
                Uniting Youth &amp; Communities &rarr;
              </div>
            </div>
          </section>
        </RevealOnScroll>

        {/* 5. Our Approach & Initiatives List */}
        <RevealOnScroll variant="up">
          <section className="p-8 sm:p-12 bg-gray-50 rounded-3xl border border-gray-200/90 shadow-sm">
            <div className="max-w-3xl mb-10">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-blue block mb-2">
                How We Work
              </span>
              <h2 className="font-sans text-3xl sm:text-4xl font-black uppercase tracking-tighter text-yupo-navy mb-4 [-webkit-text-stroke:1px_currentColor]">
                Our <span className="text-yupo-blue">Approach.</span>
              </h2>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                YUP-O believes in collaboration over competition. We work with
                schools, student organizations, youth groups, government
                agencies, non-government organizations, community leaders, and
                other partners to create programs that respond to actual
                community needs. Our initiatives include:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {initiativesList.map((initiative, idx) => (
                <div
                  key={idx}
                  className="group flex items-start gap-3 p-4 bg-white hover:bg-yupo-navy rounded-2xl shadow-sm border border-gray-200/80 hover:border-yupo-navy transition-all duration-300 hover:-translate-y-0.5"
                >
                  <CheckCircle2
                    size={18}
                    className="text-yupo-blue group-hover:text-yupo-yellow shrink-0 mt-0.5 transition-colors"
                  />
                  <span className="text-xs font-bold text-yupo-navy group-hover:text-white uppercase tracking-wide leading-snug transition-colors">
                    {initiative}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </RevealOnScroll>

        {/* 6. Plain & Larger Partners Logos Sections */}
        <RevealOnScroll variant="blur">
          <section className="space-y-20 pt-10 border-t border-gray-200">
            {/* Main Partners */}
            <div>
              <div className="text-center mb-10">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-blue block mb-2">
                  Strategic Network
                </span>
                <h3 className="font-sans text-2xl sm:text-4xl font-black tracking-tighter text-yupo-navy uppercase [-webkit-text-stroke:1px_currentColor]">
                  Partners
                </h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center">
                {mainPartners.map((logoPath, idx) => (
                  <div
                    key={idx}
                    className="relative w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden shadow-md hover:scale-110 transition-transform duration-300"
                  >
                    <Image
                      src={logoPath}
                      alt={`Partner Logo ${idx + 1}`}
                      fill
                      className="object-cover scale-[1.04]"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Local Partners */}
            <div>
              <div className="text-center mb-10">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-blue block mb-2">
                  Community & Civic
                </span>
                <h3 className="font-sans text-2xl sm:text-4xl font-black tracking-tighter text-yupo-navy uppercase [-webkit-text-stroke:1px_currentColor]">
                  Local Partners
                </h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
                {localPartners.map((logoPath, idx) => (
                  <div
                    key={idx}
                    className="relative w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden shadow-md hover:scale-110 transition-transform duration-300"
                  >
                    <Image
                      src={logoPath}
                      alt={`Local Partner Logo ${idx + 1}`}
                      fill
                      className="object-cover scale-[1.04]"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Educational Institution Partners */}
            <div>
              <div className="text-center mb-10">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-blue block mb-2">
                  Campus Network
                </span>
                <h3 className="font-sans text-2xl sm:text-4xl font-black tracking-tighter text-yupo-navy uppercase [-webkit-text-stroke:1px_currentColor]">
                  Educational Institution Partners
                </h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 items-center justify-items-center">
                {educationalPartners.map((logoPath, idx) => (
                  <div
                    key={idx}
                    className="relative w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden shadow-md hover:scale-110 transition-transform duration-300"
                  >
                    <Image
                      src={logoPath}
                      alt={`Educational Partner Logo ${idx + 1}`}
                      fill
                      className="object-cover scale-[1.04]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </RevealOnScroll>

        {/* 7. Closing Commitment Banner */}
        <RevealOnScroll variant="zoom">
          <div className="relative p-[1.5px] rounded-[2rem] bg-gradient-to-r from-yupo-blue via-yupo-yellow/70 to-yupo-blue shadow-2xl">
            <div className="relative text-center py-14 px-6 sm:px-12 bg-yupo-navy text-white rounded-[calc(2rem-1.5px)] overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full bg-yupo-blue/30 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-yupo-yellow/15 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.05]"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 0)",
                  backgroundSize: "24px 24px",
                }}
              />

              <div className="relative z-10 max-w-3xl mx-auto">
                <span className="block text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-yupo-yellow mb-3">
                  Youth United for Peace Organization
                </span>
                <h3 className="font-sans text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter leading-[1.02] mb-4">
                  UNITED FOR PEACE.{" "}
                  <span className="text-yupo-yellow">
                    EMPOWERED FOR CHANGE.
                  </span>
                </h3>
                <p className="text-gray-300 text-sm sm:text-base italic mb-8">
                  &ldquo;One Youth. One Vision. One Community. One Peace. One
                  Future.&rdquo;
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
                  <Link
                    href="/#membership"
                    className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-yupo-yellow text-yupo-navy font-black text-xs sm:text-sm uppercase tracking-wider hover:bg-white transition-all shadow-lg hover:-translate-y-0.5"
                  >
                    Join YUP-O
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                  <Link
                    href="/leadership"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-white/20 hover:border-white/40 transition-all backdrop-blur-sm"
                  >
                    Meet Our Leadership
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>

      <Footer />
    </main>
  );
}