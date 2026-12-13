"use client";

import React from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Shield, Star, Handshake, Lightbulb, Target, CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  const pillars = [
    {
      title: "PEACE",
      desc: "Promoting dialogue, understanding, respect, peaceful conflict resolution, and a culture of peace among young people.",
      icon: <Shield className="text-yupo-yellow" size={28} />,
    },
    {
      title: "LEADERSHIP",
      desc: "Developing competent, ethical, responsible, and service-oriented young leaders capable of creating positive change.",
      icon: <Star className="text-yupo-yellow" size={28} />,
    },
    {
      title: "SERVICE",
      desc: "Encouraging volunteerism, civic participation, community outreach, and meaningful service to communities.",
      icon: <Handshake className="text-yupo-yellow" size={28} />,
    },
    {
      title: "INNOVATION & TECHNOLOGY",
      desc: "Equipping young people with digital skills, creativity, technological knowledge, and innovative approaches to address community challenges.",
      icon: <Lightbulb className="text-yupo-yellow" size={28} />,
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

  return (
    <main className="min-h-screen bg-white text-yupo-navy selection:bg-yupo-yellow selection:text-yupo-navy">
      <Navbar />

      {/* Hero Header Banner */}
      <section className="pt-36 pb-20 bg-yupo-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-yupo-blue/30 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <span className="inline-block px-4 py-2 bg-white/10 border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest text-yupo-yellow mb-6 backdrop-blur-md">
            About Our Organization
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6">
            Youth United for <span className="text-yupo-yellow">Peace</span>
          </h1>
          <p className="max-w-3xl mx-auto text-gray-300 text-sm md:text-base leading-relaxed">
            Uniting, empowering, and mobilizing young people in Tabuk City toward peace, responsible leadership, and sustainable development.
          </p>
        </div>
      </section>

      {/* Main Content Section with Image & Text */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          
          {/* Left Text: About YUP-O */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-yupo-blue/10 rounded-full text-xs font-bold uppercase tracking-widest text-yupo-navy">
              <Target size={16} className="text-yupo-blue" />
              Who We Are
            </div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-yupo-navy uppercase">
              Youth United for Peace Organization (YUP-O)
            </h2>
            <p className="text-gray-600 leading-relaxed text-base">
              The <strong>Youth United for Peace Organization (YUP-O)</strong> is a city-wide youth organization committed to uniting, empowering, and mobilizing young people in Tabuk City toward the promotion of peace, responsible leadership, community service, innovation, and sustainable development.
            </p>
            <p className="text-gray-600 leading-relaxed text-base">
              YUP-O serves as a platform where young people from different schools, youth organizations, communities, and sectors can come together to exchange ideas, develop leadership skills, participate in meaningful programs, and work collaboratively in addressing issues affecting the youth and the wider community.
            </p>
          </div>

          {/* Right Image Container */}
          <div className="lg:col-span-5">
            <div className="relative w-full h-[400px] rounded-3xl overflow-hidden shadow-2xl border-4 border-gray-100 bg-yupo-navy/5 flex items-center justify-center">
              <Image 
                src="/images/logo/YUP-O_LOGO.png" 
                alt="YUP-O Logo Overview" 
                fill 
                className="object-contain p-12"
              />
            </div>
          </div>
        </div>

        {/* Our Purpose Section */}
        <div className="p-8 md:p-12 bg-gray-50 rounded-3xl border border-gray-100 mb-24 shadow-sm">
          <h3 className="text-2xl font-black uppercase tracking-tight text-yupo-navy mb-4">
            Our Purpose
          </h3>
          <p className="text-gray-600 leading-relaxed text-base mb-6">
            YUP-O believes that <strong>young people are not merely beneficiaries of development</strong>—they are active partners, leaders, volunteers, innovators, and changemakers.
          </p>
          <p className="text-gray-600 leading-relaxed text-base">
            Through seminars, peer education, workshops, community engagement, volunteer activities, environmental initiatives, and partnerships with government agencies, schools, civil society organizations, and other stakeholders, YUP-O creates opportunities for young people to learn, lead, serve, collaborate, and innovate.
          </p>
        </div>

        {/* Our Four Pillars Section */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-yupo-blue block mb-2">Core Foundations</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase text-yupo-navy">
              Our Four Pillars
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, idx) => (
              <div 
                key={idx}
                className="p-8 bg-white border border-gray-100 rounded-3xl shadow-xl hover:border-yupo-yellow/50 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-yupo-navy flex items-center justify-center shadow-md mb-6 group-hover:scale-105 transition-transform">
                    {pillar.icon}
                  </div>
                  <h4 className="text-xl font-black text-yupo-navy uppercase tracking-tight mb-3">
                    {pillar.title}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Vision & Mission Split Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="p-10 bg-yupo-navy text-white rounded-3xl shadow-xl flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-yupo-yellow block mb-2">Future Outlook</span>
              <h3 className="text-3xl font-black uppercase tracking-tight mb-4">Our Vision</h3>
              <p className="text-gray-300 leading-relaxed text-sm">
                YUP-O envisions a united, empowered, responsible, and peace-oriented generation of young leaders actively contributing to the development of a safe, inclusive, innovative, and progressive Tabuk City.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-white/10 text-xs font-bold text-yupo-yellow uppercase tracking-widest">
              Progressive Tabuk City &rarr;
            </div>
          </div>

          <div className="p-10 bg-yupo-yellow text-yupo-navy rounded-3xl shadow-xl flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest block mb-2 opacity-80">Core Mandate</span>
              <h3 className="text-3xl font-black uppercase tracking-tight mb-4">Our Mission</h3>
              <p className="font-medium leading-relaxed text-sm opacity-90">
                YUP-O shall unite youth and youth organizations throughout Tabuk City by providing opportunities for leadership development, peace education, collaboration, volunteerism, civic participation, innovation, and community engagement.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-yupo-navy/10 text-xs font-bold uppercase tracking-widest">
              Uniting Youth &amp; Communities &rarr;
            </div>
          </div>
        </div>

        {/* Our Approach & Initiatives List */}
        <div className="p-8 md:p-12 bg-gray-50 rounded-3xl border border-gray-100 mb-24 shadow-sm">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-yupo-blue block mb-2">How We Work</span>
            <h3 className="text-3xl font-black uppercase tracking-tight text-yupo-navy mb-4">
              Our Approach
            </h3>
            <p className="text-gray-600 leading-relaxed text-base">
              YUP-O believes in collaboration over competition. We work with schools, student organizations, youth groups, government agencies, non-government organizations, community leaders, and other partners to create programs that respond to actual community needs. Our initiatives may include:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {initiativesList.map((initiative, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                <CheckCircle2 size={18} className="text-yupo-yellow flex-shrink-0 mt-0.5" />
                <span className="text-xs font-bold text-yupo-navy uppercase tracking-wide">
                  {initiative}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* --- PLAIN & LARGER PARTNERS LOGOS SECTIONS --- */}
        <div className="space-y-20 pt-8 border-t border-gray-100">
          
          {/* Partners */}
          <div>
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-black tracking-tight text-yupo-navy uppercase">
                Partners
              </h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center">
              {mainPartners.map((logoPath, idx) => (
                <div key={idx} className="relative w-28 h-28 md:w-36 md:h-36 hover:scale-110 transition-transform duration-300">
                  <Image src={logoPath} alt="Partner Logo" fill className="object-contain filter drop-shadow-md" />
                </div>
              ))}
            </div>
          </div>

          {/* Local Partners */}
          <div>
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-black tracking-tight text-yupo-navy uppercase">
                Local Partners
              </h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
              {localPartners.map((logoPath, idx) => (
                <div key={idx} className="relative w-28 h-28 md:w-36 md:h-36 hover:scale-110 transition-transform duration-300">
                  <Image src={logoPath} alt="Local Partner Logo" fill className="object-contain filter drop-shadow-md" />
                </div>
              ))}
            </div>
          </div>

          {/* Educational Institution Partners */}
          <div>
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-black tracking-tight text-yupo-navy uppercase">
                Educational Institution Partners
              </h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 items-center justify-items-center">
              {educationalPartners.map((logoPath, idx) => (
                <div key={idx} className="relative w-28 h-28 md:w-36 md:h-36 hover:scale-110 transition-transform duration-300">
                  <Image src={logoPath} alt="School Partner Logo" fill className="object-contain filter drop-shadow-md" />
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Closing Commitment Banner */}
        <div className="text-center max-w-3xl mx-auto mt-24 py-12 px-6 bg-yupo-navy text-white rounded-3xl shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-yupo-blue/20 pointer-events-none" />
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-4 text-yupo-yellow">
              UNITED FOR PEACE. EMPOWERED FOR CHANGE.
            </h3>
            <p className="text-gray-300 text-sm md:text-base italic mb-6">
              &ldquo;One Youth. One Vision. One Community. One Peace. One Future.&rdquo;
            </p>
            <span className="text-xs font-bold uppercase tracking-widest text-white/80 block">
              Youth United for Peace Organization (YUP-O)
            </span>
          </div>
        </div>

      </section>

      <Footer />
    </main>
  );
}