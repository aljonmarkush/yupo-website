"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RevealOnScroll, { ScrollProgressBar } from "@/components/RevealOnScroll";
import {
  Calendar,
  Clock,
  ArrowUpRight,
  Tag,
  Search,
  Newspaper,
  X,
  Facebook,
} from "lucide-react";

type NewsCategory = "All" | "Events" | "Community" | "Announcements" | "Programs";

interface NewsArticle {
  id: number;
  title: string;
  category: Exclude<NewsCategory, "All">;
  date: string;
  author: string;
  excerpt: string;
  image: string;
  clipGrayBg?: boolean;
  isPhoto?: boolean;
  readTime: string;
}

const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61580161586309";

const categories: NewsCategory[] = [
  "All",
  "Events",
  "Community",
  "Announcements",
  "Programs",
];

const newsArticles: NewsArticle[] = [
  {
    id: 1,
    title: "YUP-O Launches Comprehensive Youth Leadership Training Program",
    category: "Programs",
    date: "August 5, 2026",
    author: "YUP-O Secretariat",
    excerpt:
      "Empowering the next generation of Tabuk leaders through intensive workshops, mentorship sessions, and collaborative community projects.",
    image: "/images/logo/YUP-O_LOGO.png",
    clipGrayBg: true,
    readTime: "4 min read",
  },
  {
    id: 2,
    title: "Annual Youth for Peace Summit Gathers Schools Across Tabuk City",
    category: "Events",
    date: "July 28, 2026",
    author: "Events Committee",
    excerpt:
      "Representatives from over 20 high schools and universities converged to discuss peace-building initiatives and collaborative regional outreach.",
    image: "/images/logo/Tabuk-City-Seal.png",
    readTime: "5 min read",
  },
  {
    id: 3,
    title: "Community Outreach: Clean-Up Drive and Tree Planting Success",
    category: "Community",
    date: "July 15, 2026",
    author: "Environment & Community Sector",
    excerpt:
      "Hundreds of student volunteers mobilized across barangays to champion environmental sustainability and green community practices.",
    image: "/images/logo/YUP-O_LOGO.png",
    clipGrayBg: true,
    readTime: "3 min read",
  },
  {
    id: 4,
    title: "Important Advisory on Upcoming Membership Registration Deadlines",
    category: "Announcements",
    date: "June 30, 2026",
    author: "Executive Board",
    excerpt:
      "All school organizations and individual student representatives are reminded to submit their updated rosters before the end of the month.",
    image: "/images/logo/Tabuk-City-Seal.png",
    readTime: "2 min read",
  },
  {
    id: 5,
    title: "Partnership Forged with Local Organizations for Youth Empowerment",
    category: "Community",
    date: "June 18, 2026",
    author: "Partnerships Desk",
    excerpt:
      "Expanding our network with allied community partners including Red Cross Youth, 4-H Club, and MASO to broaden youth impact.",
    image: "/images/logo/YUP-O_LOGO.png",
    clipGrayBg: true,
    readTime: "4 min read",
  },
  {
    id: 6,
    title: "Tech Innovation Workshop Sparks Interest Among Student Coders",
    category: "Programs",
    date: "June 05, 2026",
    author: "Technical Committee",
    excerpt:
      "Student developers gathered to explore modern web tools, digital systems, and collaborative tech solutions tailored for local councils.",
    image: "/images/logo/Tabuk-City-Seal.png",
    readTime: "6 min read",
  },
];

export default function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredArticles = newsArticles.filter((article) => {
    const matchesCategory =
      selectedCategory === "All" || article.category === selectedCategory;
    const matchesSearch =
      !normalizedQuery ||
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.excerpt.toLowerCase().includes(normalizedQuery) ||
      article.category.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  const getCategoryCount = (cat: NewsCategory) =>
    cat === "All"
      ? newsArticles.length
      : newsArticles.filter((item) => item.category === cat).length;

  const showFeatured =
    selectedCategory === "All" && !normalizedQuery && filteredArticles.length > 0;
  const featuredArticle = showFeatured ? filteredArticles[0] : null;
  const gridArticles = showFeatured
    ? filteredArticles.slice(1)
    : filteredArticles;

  const resetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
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
            Updates &amp; Stories
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.95] mb-6 [-webkit-text-stroke:1px_currentColor]">
            Latest <span className="text-yupo-yellow">News.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-300 text-sm md:text-base leading-relaxed">
            Stay informed with official announcements, event recaps, and
            community achievements from YUP-O and partner schools across Tabuk
            City.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 space-y-14">
        {/* Filter & Search Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 border-b border-gray-200">
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all ${
                    isActive
                      ? "bg-yupo-navy text-yupo-yellow shadow-md"
                      : "bg-gray-100 text-gray-600 hover:bg-yupo-blue/10 hover:text-yupo-navy"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono ${
                      isActive
                        ? "bg-white/15 text-white"
                        : "bg-white text-gray-500"
                    }`}
                  >
                    {getCategoryCount(category)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search news & advisories..."
              aria-label="Search news articles"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm text-yupo-navy placeholder:text-gray-400 focus:outline-none focus:border-yupo-blue focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-yupo-navy transition-colors"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        {/* Featured Lead Story (shown in default "All" view) */}
        {featuredArticle && (
          <RevealOnScroll variant="zoom">
            <Link
              href={`/news/${featuredArticle.id}`}
              className="group block relative p-[1.5px] rounded-[2rem] bg-gradient-to-r from-yupo-blue via-yupo-yellow/60 to-yupo-blue shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
            >
              <article className="relative rounded-[calc(2rem-1.5px)] overflow-hidden bg-gradient-to-br from-[#070f26] via-yupo-navy to-[#0c235c] text-white grid grid-cols-1 lg:grid-cols-12 min-h-[360px]">
                {/* Left Visual Panel */}
                <div className="relative lg:col-span-5 min-h-[240px] lg:min-h-full flex items-center justify-center p-8 overflow-hidden bg-black/20">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.07]"
                    style={{
                      backgroundImage:
                        "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 0)",
                      backgroundSize: "20px 20px",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute w-56 h-56 rounded-full bg-yupo-yellow/15 blur-3xl group-hover:bg-yupo-yellow/25 transition-colors duration-500"
                  />

                  {featuredArticle.isPhoto ? (
                    <Image
                      src={featuredArticle.image}
                      alt={featuredArticle.title}
                      fill
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden shadow-2xl ring-2 ring-white/15 group-hover:ring-yupo-yellow/60 transition-all duration-500 group-hover:scale-105 bg-white/5">
                      <Image
                        src={featuredArticle.image}
                        alt={featuredArticle.title}
                        fill
                        className={
                          featuredArticle.clipGrayBg
                            ? "object-cover scale-[1.05]"
                            : "object-contain p-2"
                        }
                      />
                    </div>
                  )}

                  <span className="absolute top-5 left-5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yupo-yellow text-yupo-navy text-[10px] font-black uppercase tracking-widest shadow-md">
                    <Newspaper size={11} />
                    Featured Dispatch
                  </span>
                </div>

                {/* Right Editorial Content */}
                <div className="relative lg:col-span-7 p-7 sm:p-10 md:p-12 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-gray-300 mb-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 text-yupo-yellow font-bold uppercase tracking-wider text-[10px]">
                        <Tag size={11} />
                        {featuredArticle.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={13} className="text-yupo-yellow" />
                        {featuredArticle.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={13} className="text-yupo-yellow" />
                        {featuredArticle.readTime}
                      </span>
                    </div>

                    <h2 className="font-sans text-2xl sm:text-3xl md:text-4xl font-black tracking-tight uppercase leading-[1.05] text-white group-hover:text-yupo-yellow transition-colors mb-4">
                      {featuredArticle.title}
                    </h2>

                    <p className="text-gray-200/90 text-sm sm:text-base leading-relaxed max-w-2xl">
                      {featuredArticle.excerpt}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-gray-300">
                      By{" "}
                      <strong className="text-white">
                        {featuredArticle.author}
                      </strong>
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-yupo-yellow">
                      Read Full Story
                      <ArrowUpRight
                        size={16}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          </RevealOnScroll>
        )}

        {/* News Articles Grid OR Empty State */}
        {filteredArticles.length === 0 ? (
          <div className="text-center py-20 px-6 rounded-3xl bg-gray-50 border border-gray-200">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-yupo-navy text-yupo-yellow flex items-center justify-center">
              <Newspaper size={24} />
            </div>
            <h3 className="font-sans text-xl font-black uppercase tracking-tight text-yupo-navy mb-2">
              No Matching Articles
            </h3>
            <p className="text-sm text-gray-500 max-w-md mx-auto mb-6">
              We couldn&apos;t find any updates matching your current filter or
              search term.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-6 py-3 rounded-xl bg-yupo-navy text-yupo-yellow font-black text-xs uppercase tracking-wider hover:bg-yupo-blue hover:text-white transition-all"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <RevealOnScroll variant="up">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {gridArticles.map((article) => (
                <Link
                  key={article.id}
                  href={`/news/${article.id}`}
                  className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-200/90 hover:border-yupo-blue/40 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5"
                >
                  {/* Visual Top Panel */}
                  <div className="relative w-full h-56 bg-gradient-to-br from-[#070f26] via-yupo-navy to-[#0c235c] overflow-hidden flex items-center justify-center">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-[0.07]"
                      style={{
                        backgroundImage:
                          "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 0)",
                        backgroundSize: "18px 18px",
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute w-36 h-36 rounded-full bg-yupo-yellow/15 blur-2xl group-hover:bg-yupo-yellow/25 transition-colors duration-500"
                    />

                    {article.isPhoto ? (
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="relative w-32 h-32 rounded-full overflow-hidden shadow-xl ring-2 ring-white/15 group-hover:ring-yupo-yellow/60 transition-all duration-500 group-hover:scale-105 bg-white/5">
                        <Image
                          src={article.image}
                          alt={article.title}
                          fill
                          className={
                            article.clipGrayBg
                              ? "object-cover scale-[1.05]"
                              : "object-contain p-1.5"
                          }
                        />
                      </div>
                    )}

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-yupo-yellow text-yupo-navy font-black text-[10px] uppercase tracking-wider rounded-lg shadow-md">
                        <Tag size={10} />
                        {article.category}
                      </span>
                    </div>
                  </div>

                  {/* Article Copy */}
                  <div className="p-6 sm:p-7 flex flex-col flex-grow">
                    <div className="flex items-center gap-3 text-[11px] font-mono font-bold text-gray-400 mb-3">
                      <span className="inline-flex items-center gap-1">
                        <Calendar size={12} className="text-yupo-blue" />
                        {article.date}
                      </span>
                      <span>&bull;</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={12} className="text-yupo-blue" />
                        {article.readTime}
                      </span>
                    </div>

                    <h3 className="font-sans text-base sm:text-lg font-black tracking-tight text-yupo-navy uppercase leading-snug mb-3 line-clamp-2 group-hover:text-yupo-blue transition-colors">
                      {article.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6 line-clamp-3">
                      {article.excerpt}
                    </p>

                    <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                      <span className="text-[11px] font-mono text-gray-400 truncate">
                        {article.author}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-black uppercase tracking-wider text-yupo-navy group-hover:text-yupo-blue transition-colors shrink-0">
                        Read More
                        <ArrowUpRight
                          size={14}
                          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </RevealOnScroll>
        )}

        {/* Bottom Live Social Updates Banner */}
        <RevealOnScroll variant="zoom">
          <div className="relative p-[1.5px] rounded-[2rem] bg-gradient-to-r from-yupo-blue via-yupo-yellow/70 to-yupo-blue shadow-2xl">
            <div className="relative p-8 sm:p-12 bg-yupo-navy text-white rounded-[calc(2rem-1.5px)] overflow-hidden flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -left-16 w-64 h-64 rounded-full bg-yupo-blue/30 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-yupo-yellow/15 blur-3xl"
              />

              <div className="relative z-10 max-w-2xl">
                <span className="block text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-yellow mb-2">
                  Real-Time Coverage
                </span>
                <h3 className="font-sans text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tighter leading-[1.02] mb-2">
                  NEVER MISS A{" "}
                  <span className="text-yupo-yellow">YUP-O UPDATE.</span>
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Follow our official Facebook page for instant event photos,
                  live advisories, and campus announcements across Tabuk City.
                </p>
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full lg:w-auto">
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-yupo-yellow text-yupo-navy font-black text-xs uppercase tracking-wider hover:bg-white transition-all shadow-lg hover:-translate-y-0.5"
                >
                  <Facebook size={15} />
                  Follow on Facebook
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
                <Link
                  href="/#events"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/20 transition-all backdrop-blur-sm"
                >
                  View Events Calendar
                </Link>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>

      <Footer />
    </main>
  );
}