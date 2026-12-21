"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RevealOnScroll, { ScrollProgressBar } from "@/components/RevealOnScroll";
import {
  Calendar,
  ArrowLeft,
  ArrowUpRight,
  Tag,
  Share2,
  Check,
  Clock,
  User,
  Newspaper,
} from "lucide-react";

interface NewsArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  author: string;
  excerpt: string;
  content: string[];
  image: string;
  clipGrayBg?: boolean;
  isPhoto?: boolean;
  readTime: string;
}

const newsArticles: NewsArticle[] = [
  {
    id: "1",
    title: "YUP-O Launches Comprehensive Youth Leadership Training Program",
    category: "Programs",
    date: "August 5, 2026",
    author: "YUP-O Secretariat",
    excerpt:
      "Empowering the next generation of Tabuk leaders through intensive workshops, mentorship sessions, and collaborative community projects.",
    content: [
      "YUP-O has officially launched its most comprehensive Youth Leadership Training Program to date, aimed at equipping student leaders and organizational representatives across Tabuk City with advanced administrative, communication, and project management skills.",
      "The initiative, spearheaded in collaboration with municipal advisors and school organizations, features a series of intensive weekend workshops, mentorship sessions with community leaders, and hands-on collaborative community projects designed to address local grassroots challenges.",
      '"Our goal is to build sustainable leadership frameworks that bridge academic learning with active civic participation," said the program coordinators during the opening ceremony. Participants will undergo modules covering digital governance, financial transparency for school clubs, and strategic community organizing.',
    ],
    image: "/images/logo/YUP-O_LOGO.png",
    clipGrayBg: true,
    readTime: "4 min read",
  },
  {
    id: "2",
    title: "Annual Youth for Peace Summit Gathers Schools Across Tabuk City",
    category: "Events",
    date: "July 28, 2026",
    author: "Events Committee",
    excerpt:
      "Representatives from over 20 high schools and universities converged to discuss peace-building initiatives and collaborative regional outreach.",
    content: [
      "Representatives from over 20 high schools, colleges, and universities across Tabuk City converged for the Annual Youth for Peace Summit. The gathering served as a dynamic platform for student councils and allied organizations to present regional peace-building initiatives and share best practices in student governance.",
      "Key highlights included breakout sessions focusing on anti-bullying campaigns, mental health awareness programs in campus settings, and cross-institutional collaborative projects. Attendees also participated in interactive dialogue panels with local youth development coordinators.",
    ],
    image: "/images/logo/Tabuk-City-Seal.png",
    readTime: "5 min read",
  },
  {
    id: "3",
    title: "Community Outreach: Clean-Up Drive and Tree Planting Success",
    category: "Community",
    date: "July 15, 2026",
    author: "Environment & Community Sector",
    excerpt:
      "Hundreds of student volunteers mobilized across barangays to champion environmental sustainability and green community practices.",
    content: [
      "Hundreds of student volunteers from various school organizations and community groups mobilized across local barangays to champion environmental sustainability through a massive clean-up drive and tree-planting initiative.",
      "The collaborative effort successfully planted hundreds of native tree seedlings along designated green zones and cleared significant amounts of recyclable waste from community common areas, reinforcing the youth's commitment to ecological preservation.",
    ],
    image: "/images/logo/YUP-O_LOGO.png",
    clipGrayBg: true,
    readTime: "3 min read",
  },
  {
    id: "4",
    title: "Important Advisory on Upcoming Membership Registration Deadlines",
    category: "Announcements",
    date: "June 30, 2026",
    author: "Executive Board",
    excerpt:
      "All school organizations and individual student representatives are reminded to submit their updated rosters before the end of the month.",
    content: [
      "All affiliated school organizations, club representatives, and institutional partners are hereby reminded that the deadline for the submission of updated membership rosters and organizational compliance forms is fast approaching.",
      "Failure to submit the required documentation on or before the specified date may affect institutional recognition and scheduling for upcoming municipal youth assemblies. Please coordinate directly with your designated school advisers or the YUP-O secretariat for submissions.",
    ],
    image: "/images/logo/Tabuk-City-Seal.png",
    readTime: "2 min read",
  },
  {
    id: "5",
    title: "Partnership Forged with Local Organizations for Youth Empowerment",
    category: "Community",
    date: "June 18, 2026",
    author: "Partnerships Desk",
    excerpt:
      "Expanding our network with allied community partners including Red Cross Youth, 4-H Club, and MASO to broaden youth impact.",
    content: [
      "YUP-O has officially formalized expanded partnerships with major allied community organizations, including the Red Cross Youth Community, 4-H Club, Pag-asa Youth Organization, and MASO.",
      "This strategic collaboration aims to streamline resource sharing, synchronize community service calendars, and maximize the collective reach of youth development programs throughout the region.",
    ],
    image: "/images/logo/YUP-O_LOGO.png",
    clipGrayBg: true,
    readTime: "4 min read",
  },
  {
    id: "6",
    title: "Tech Innovation Workshop Sparks Interest Among Student Coders",
    category: "Programs",
    date: "June 05, 2026",
    author: "Technical Committee",
    excerpt:
      "Student developers gathered to explore modern web tools, digital systems, and collaborative tech solutions tailored for local councils.",
    content: [
      "Tech-savvy student leaders and campus developers gathered for an exclusive innovation workshop highlighting modern web technologies, automated database management, and user-centered design practices.",
      "The session provided hands-on training for students maintaining their school portal systems and organizational websites, fostering a tech-forward culture among student developers in Tabuk City.",
    ],
    image: "/images/logo/Tabuk-City-Seal.png",
    readTime: "6 min read",
  },
];

export default function NewsDetailPage() {
  const params = useParams();
  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const [copied, setCopied] = useState(false);

  const article = newsArticles.find((item) => item.id === id);

  const handleShare = async () => {
    if (!article || typeof window === "undefined") return;
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: article.title,
          text: article.excerpt,
          url: shareUrl,
        });
        return;
      } catch {
        // User dismissed native share sheet
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  if (!article) {
    return (
      <main className="min-h-screen bg-white text-yupo-navy flex flex-col justify-between">
        <Navbar />
        <section className="flex-grow flex items-center justify-center px-6 pt-36 pb-24">
          <div className="max-w-lg w-full text-center p-10 rounded-3xl bg-gray-50 border border-gray-200 shadow-sm">
            <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-yupo-navy text-yupo-yellow flex items-center justify-center">
              <Newspaper size={24} />
            </div>
            <span className="block text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-blue mb-2">
              404 &bull; Dispatch Not Found
            </span>
            <h1 className="font-sans text-3xl sm:text-4xl font-black uppercase tracking-tighter text-yupo-navy mb-3">
              Article Not Found
            </h1>
            <p className="text-sm text-gray-600 leading-relaxed mb-8">
              The news article you are looking for does not exist or may have
              been removed.
            </p>
            <Link
              href="/news"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-yupo-navy text-yupo-yellow font-black text-xs uppercase tracking-wider rounded-xl shadow-md hover:bg-yupo-blue hover:text-white transition-all"
            >
              <ArrowLeft size={15} />
              Back to News
            </Link>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  const relatedArticles = newsArticles
    .filter((item) => item.id !== article.id)
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-white text-yupo-navy selection:bg-yupo-yellow selection:text-yupo-navy overflow-x-clip">
      <ScrollProgressBar />
      <Navbar />

      {/* Article Hero Banner */}
      <section className="pt-36 pb-20 bg-[#050914] text-white relative overflow-hidden">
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

        <div className="max-w-4xl mx-auto px-6 md:px-10 relative z-10">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-yupo-yellow mb-8 hover:text-white transition-colors group"
          >
            <ArrowLeft
              size={15}
              className="transition-transform group-hover:-translate-x-1"
            />
            Back to All News
          </Link>

          {/* Meta Row */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-yupo-yellow text-yupo-navy font-black text-[10px] uppercase tracking-widest rounded-lg">
              <Tag size={11} />
              {article.category}
            </span>
            <span className="text-xs font-mono text-gray-300 inline-flex items-center gap-1.5">
              <Calendar size={13} className="text-yupo-yellow" />
              {article.date}
            </span>
            <span className="text-gray-600">&bull;</span>
            <span className="text-xs font-mono text-gray-300 inline-flex items-center gap-1.5">
              <Clock size={13} className="text-yupo-yellow" />
              {article.readTime}
            </span>
          </div>

          <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter uppercase leading-[1.03] mb-6">
            {article.title}
          </h1>

          {/* Author & Share Toolbar */}
          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono text-gray-300">
              <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-yupo-yellow">
                <User size={14} />
              </div>
              <span>
                Published by{" "}
                <strong className="text-white uppercase tracking-wide">
                  {article.author}
                </strong>
              </span>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-yupo-yellow text-white hover:text-yupo-navy border border-white/15 hover:border-yupo-yellow text-xs font-extrabold uppercase tracking-wider transition-all"
            >
              {copied ? <Check size={14} /> : <Share2 size={14} />}
              {copied ? "Link Copied" : "Share Article"}
            </button>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <article className="max-w-4xl mx-auto px-6 md:px-10 py-14 md:py-20">
        {/* Featured Visual Banner */}
        <RevealOnScroll variant="zoom">
          <div className="relative p-[1.5px] rounded-3xl bg-gradient-to-r from-yupo-blue via-yupo-yellow/60 to-yupo-blue shadow-xl mb-12">
            <div className="relative w-full h-[300px] sm:h-[380px] md:h-[420px] rounded-[calc(1.5rem-1.5px)] overflow-hidden bg-gradient-to-br from-[#070f26] via-yupo-navy to-[#0c235c] flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 0)",
                  backgroundSize: "22px 22px",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-64 h-64 rounded-full bg-yupo-yellow/15 blur-3xl"
              />

              {article.isPhoto ? (
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover object-center"
                />
              ) : (
                <div className="relative w-48 h-48 sm:w-60 sm:h-60 rounded-full overflow-hidden shadow-2xl ring-2 ring-white/15 bg-white/5">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className={
                      article.clipGrayBg
                        ? "object-cover scale-[1.05]"
                        : "object-contain p-2"
                    }
                  />
                </div>
              )}
            </div>
          </div>
        </RevealOnScroll>

        {/* Lead Excerpt Callout */}
        <div className="p-6 sm:p-8 rounded-2xl bg-gray-50 border-l-4 border-yupo-yellow mb-10">
          <p className="text-base sm:text-lg font-bold text-yupo-navy leading-relaxed">
            {article.excerpt}
          </p>
        </div>

        {/* Body Paragraphs */}
        <div className="space-y-6 text-gray-700 text-sm sm:text-base leading-relaxed">
          {article.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {/* Bottom Navigation & Share Bar */}
        <div className="mt-14 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <Link
            href="/news"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gray-100 text-yupo-navy font-extrabold text-xs uppercase tracking-wider rounded-xl hover:bg-yupo-navy hover:text-yupo-yellow transition-all"
          >
            <ArrowLeft size={15} />
            All News Articles
          </Link>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-yupo-navy text-white font-extrabold text-xs uppercase tracking-wider rounded-xl hover:bg-yupo-blue transition-all shadow-md"
          >
            {copied ? <Check size={15} /> : <Share2 size={15} />}
            {copied ? "Link Copied to Clipboard" : "Share This Story"}
          </button>
        </div>
      </article>

      {/* Related Stories */}
      <section className="py-16 md:py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-yupo-blue block mb-1.5">
                Keep Reading
              </span>
              <h2 className="font-sans text-2xl sm:text-4xl font-black tracking-tighter uppercase text-yupo-navy [-webkit-text-stroke:1px_currentColor]">
                More From <span className="text-yupo-blue">YUP-O.</span>
              </h2>
            </div>

            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-yupo-navy hover:text-yupo-blue transition-colors"
            >
              View All Dispatches
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <RevealOnScroll variant="up">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((related) => (
                <Link
                  key={related.id}
                  href={`/news/${related.id}`}
                  className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-200/90 hover:border-yupo-blue/40 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="relative h-44 bg-gradient-to-br from-[#070f26] via-yupo-navy to-[#0c235c] flex items-center justify-center overflow-hidden">
                    {related.isPhoto ? (
                      <Image
                        src={related.image}
                        alt={related.title}
                        fill
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="relative w-24 h-24 rounded-full overflow-hidden shadow-lg ring-2 ring-white/15 group-hover:ring-yupo-yellow/60 transition-all duration-500 group-hover:scale-105 bg-white/5">
                        <Image
                          src={related.image}
                          alt={related.title}
                          fill
                          className={
                            related.clipGrayBg
                              ? "object-cover scale-[1.05]"
                              : "object-contain p-1.5"
                          }
                        />
                      </div>
                    )}
                    <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-lg bg-yupo-yellow text-yupo-navy text-[10px] font-black uppercase tracking-wider">
                      {related.category}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col flex-grow justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-mono text-gray-400 block mb-2">
                        {related.date} &bull; {related.readTime}
                      </span>
                      <h3 className="font-sans text-base font-black uppercase tracking-tight text-yupo-navy group-hover:text-yupo-blue leading-snug line-clamp-2 transition-colors">
                        {related.title}
                      </h3>
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-black uppercase tracking-wider text-yupo-navy group-hover:text-yupo-blue transition-colors">
                      Read Story
                      <ArrowUpRight
                        size={14}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <Footer />
    </main>
  );
}