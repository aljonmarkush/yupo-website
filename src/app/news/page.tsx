"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, ArrowRight, Tag } from "lucide-react";

export default function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Events", "Community", "Announcements", "Programs"];

  const newsArticles = [
    {
      id: 1,
      title: "YUPO Launches Comprehensive Youth Leadership Training Program",
      category: "Programs",
      date: "August 5, 2026",
      excerpt: "Empowering the next generation of Tabuk leaders through intensive workshops, mentorship sessions, and collaborative community projects.",
      image: "/images/logo/YUP-O_LOGO.png",
      readTime: "4 min read",
    },
    {
      id: 2,
      title: "Annual Youth for Peace Summit Gathers Schools Across Tabuk City",
      category: "Events",
      date: "July 28, 2026",
      excerpt: "Representatives from over 20 high schools and universities converged to discuss peace-building initiatives and collaborative regional outreach.",
      image: "/images/logo/Tabuk-City-Seal.png",
      readTime: "5 min read",
    },
    {
      id: 3,
      title: "Community Outreach: Clean-Up Drive and Tree Planting Success",
      category: "Community",
      date: "July 15, 2026",
      excerpt: "Hundreds of student volunteers mobilized across barangays to champion environmental sustainability and green community practices.",
      image: "/images/logo/YUP-O_LOGO.png",
      readTime: "3 min read",
    },
    {
      id: 4,
      title: "Important Advisory on Upcoming Membership Registration Deadlines",
      category: "Announcements",
      date: "June 30, 2026",
      excerpt: "All school organizations and individual student representatives are reminded to submit their updated rosters before the end of the month.",
      image: "/images/logo/Tabuk-City-Seal.png",
      readTime: "2 min read",
    },
    {
      id: 5,
      title: "Partnership forged with Local Organizations for Youth Empowerment",
      category: "Community",
      date: "June 18, 2026",
      excerpt: "Expanding our network with allied community partners including Red Cross Youth, 4-H Club, and MASO to broaden youth impact.",
      image: "/images/logo/YUP-O_LOGO.png",
      readTime: "4 min read",
    },
    {
      id: 6,
      title: "Tech Innovation Workshop Sparks Interest Among Student Coders",
      category: "Programs",
      date: "June 05, 2026",
      excerpt: "Student developers gathered to explore modern web tools, digital systems, and collaborative tech solutions tailored for local councils.",
      image: "/images/logo/Tabuk-City-Seal.png",
      readTime: "6 min read",
    },
  ];

  const filteredArticles = selectedCategory === "All" 
    ? newsArticles 
    : newsArticles.filter(article => article.category === selectedCategory);

  return (
    <main className="min-h-screen bg-white text-yupo-navy selection:bg-yupo-yellow selection:text-yupo-navy">
      <Navbar />

      {/* Hero Header Banner */}
      <section className="pt-36 pb-20 bg-yupo-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-yupo-blue/30 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <span className="inline-block px-4 py-2 bg-white/10 border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest text-yupo-yellow mb-6 backdrop-blur-md">
            Updates & Stories
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6">
            Latest <span className="text-yupo-yellow">News</span>
          </h1>
          <p className="max-w-3xl mx-auto text-gray-300 text-sm md:text-base leading-relaxed">
            Stay informed with the latest announcements, event recaps, and community achievements from YUPO & Tabuk City.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all shadow-sm ${
                selectedCategory === category
                  ? "bg-yupo-navy text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:bg-yupo-yellow/20 hover:text-yupo-navy"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <div 
              key={article.id} 
              className="flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              {/* Article Image Container */}
              <div className="relative w-full h-60 bg-gray-50 overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-contain p-8 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-yupo-yellow text-yupo-navy font-black text-[10px] uppercase tracking-wider rounded-lg shadow-md">
                    {article.category}
                  </span>
                </div>
              </div>

              {/* Article Content */}
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs font-semibold text-gray-400 mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} /> {article.date}
                  </span>
                  <span>•</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="text-base md:text-lg font-black tracking-tight text-yupo-navy uppercase mb-3 line-clamp-2 group-hover:text-yupo-blue transition-colors">
                  {article.title}
                </h3>

                <p className="text-xs md:text-sm text-gray-600 leading-relaxed mb-6 line-clamp-3">
                  {article.excerpt}
                </p>

                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                  <Link
                    href={`/news/${article.id}`}
                    className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-yupo-navy group-hover:text-yupo-yellow transition-colors"
                  >
                    Read More <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      <Footer />
    </main>
  );
}