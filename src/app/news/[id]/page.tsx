"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, ArrowLeft, Tag, Share2 } from "lucide-react";

export default function NewsDetailPage() {
  const params = useParams();
  const id = params.id;

  // Full database of news articles (matching the IDs from your news list page)
  const newsArticles = [
    {
      id: "1",
      title: "YUPO Launches Comprehensive Youth Leadership Training Program",
      category: "Programs",
      date: "August 5, 2026",
      author: "YUPO Secretariat",
      excerpt: "Empowering the next generation of Tabuk leaders through intensive workshops, mentorship sessions, and collaborative community projects.",
      content: `YUPO has officially launched its most comprehensive Youth Leadership Training Program to date, aimed at equipping student leaders and organizational representatives across Tabuk City with advanced administrative, communication, and project management skills. 

      The initiative, spearheaded in collaboration with municipal advisors and school organizations, features a series of intensive weekend workshops, mentorship sessions with community leaders, and hands-on collaborative community projects designed to address local grassroots challenges. 

      "Our goal is to build sustainable leadership frameworks that bridge academic learning with active civic participation," said the program coordinators during the opening ceremony. Participants will undergo modules covering digital governance, financial transparency for school clubs, and strategic community organizing.`,
      image: "/images/logo/YUP-O_LOGO.png",
      readTime: "4 min read",
    },
    {
      id: "2",
      title: "Annual Youth for Peace Summit Gathers Schools Across Tabuk City",
      category: "Events",
      date: "July 28, 2026",
      author: "Events Committee",
      excerpt: "Representatives from over 20 high schools and universities converged to discuss peace-building initiatives and collaborative regional outreach.",
      content: `Representatives from over 20 high schools, colleges, and universities across Tabuk City converged for the Annual Youth for Peace Summit. The gathering served as a dynamic platform for student councils and allied organizations to present regional peace-building initiatives and share best practices in student governance.

      Key highlights included breakout sessions focusing on anti-bullying campaigns, mental health awareness programs in campus settings, and cross-institutional collaborative projects. Attendees also participated in interactive dialogue panels with local youth development coordinators.`,
      image: "/images/logo/Tabuk-City-Seal.png",
      readTime: "5 min read",
    },
    {
      id: "3",
      title: "Community Outreach: Clean-Up Drive and Tree Planting Success",
      category: "Community",
      date: "July 15, 2026",
      author: "Environment & Community Sector",
      excerpt: "Hundreds of student volunteers mobilized across barangays to champion environmental sustainability and green community practices.",
      content: `Hundreds of student volunteers from various school organizations and community groups mobilized across local barangays to champion environmental sustainability through a massive clean-up drive and tree-planting initiative. 

      The collaborative effort successfully planted hundreds of native tree seedlings along designated green zones and cleared significant amounts of recyclable waste from community common areas, reinforcing the youth's commitment to ecological preservation.`,
      image: "/images/logo/YUP-O_LOGO.png",
      readTime: "3 min read",
    },
    {
      id: "4",
      title: "Important Advisory on Upcoming Membership Registration Deadlines",
      category: "Announcements",
      date: "June 30, 2026",
      author: "Executive Board",
      excerpt: "All school organizations and individual student representatives are reminded to submit their updated rosters before the end of the month.",
      content: `All affiliated school organizations, club representatives, and institutional partners are hereby reminded that the deadline for the submission of updated membership rosters and organizational compliance forms is fast approaching. 

      Failure to submit the required documentation on or before the specified date may affect institutional recognition and scheduling for upcoming municipal youth assemblies. Please coordinate directly with your designated school advisers or the YUPO secretariat for submissions.`,
      image: "/images/logo/Tabuk-City-Seal.png",
      readTime: "2 min read",
    },
    {
      id: "5",
      title: "Partnership forged with Local Organizations for Youth Empowerment",
      category: "Community",
      date: "June 18, 2026",
      author: "Partnerships Desk",
      excerpt: "Expanding our network with allied community partners including Red Cross Youth, 4-H Club, and MASO to broaden youth impact.",
      content: `YUPO has officially formalized expanded partnerships with major allied community organizations, including the Red Cross Youth Community, 4-H Club, Pag-asa Youth Organization, and MASO. 

      This strategic collaboration aims to streamline resource sharing, synchronize community service calendars, and maximize the collective reach of youth development programs throughout the region.`,
      image: "/images/logo/YUP-O_LOGO.png",
      readTime: "4 min read",
    },
    {
      id: "6",
      title: "Tech Innovation Workshop Sparks Interest Among Student Coders",
      category: "Programs",
      date: "June 05, 2026",
      author: "Technical Committee",
      excerpt: "Student developers gathered to explore modern web tools, digital systems, and collaborative tech solutions tailored for local councils.",
      content: `Tech-savvy student leaders and campus developers gathered for an exclusive innovation workshop highlighting modern web technologies, automated database management, and user-centered design practices. 

      The session provided hands-on training for students maintaining their school portal systems and organizational websites, fostering a tech-forward culture among student developers in Tabuk City.`,
      image: "/images/logo/Tabuk-City-Seal.png",
      readTime: "6 min read",
    },
  ];

  // Find the article matching the ID from URL parameters
  const article = newsArticles.find((item) => item.id === id);

  if (!article) {
    return (
      <main className="min-h-screen bg-white text-yupo-navy flex flex-col items-center justify-center text-center px-6">
        <Navbar />
        <div className="py-32">
          <h1 className="text-4xl font-black uppercase text-yupo-navy mb-4">Article Not Found</h1>
          <p className="text-gray-500 mb-8">The news article you are looking for does not exist or has been removed.</p>
          <Link
            href="/news"
            className="px-6 py-3 bg-yupo-navy text-yupo-yellow font-black uppercase tracking-wider rounded-xl shadow-md hover:bg-yupo-blue transition-all"
          >
            Back to News
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white text-yupo-navy selection:bg-yupo-yellow selection:text-yupo-navy">
      <Navbar />

      {/* Article Header Banner */}
      <section className="pt-36 pb-16 bg-yupo-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-yupo-blue/30 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-yupo-yellow mb-8 hover:underline"
          >
            <ArrowLeft size={16} /> Back to News
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-yupo-yellow text-yupo-navy font-black text-xs uppercase tracking-wider rounded-lg">
              {article.category}
            </span>
            <span className="text-xs text-gray-300 flex items-center gap-1 font-semibold">
              <Calendar size={14} /> {article.date}
            </span>
            <span className="text-xs text-gray-400">•</span>
            <span className="text-xs text-gray-300 font-semibold">{article.readTime}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight uppercase leading-tight mb-6">
            {article.title}
          </h1>
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Published by: <span className="text-yupo-yellow">{article.author}</span>
          </p>
        </div>
      </section>

      {/* Article Body Content */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Featured Image Box */}
        <div className="relative w-full h-[350px] md:h-[450px] rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 shadow-md mb-12">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-contain p-12"
          />
        </div>

        {/* Text Content */}
        <div className="prose max-w-none text-gray-700 text-sm md:text-base leading-relaxed space-y-6">
          <p className="text-base md:text-lg font-medium text-yupo-navy leading-relaxed border-l-4 border-yupo-yellow pl-4 italic">
            {article.excerpt}
          </p>
          {article.content.split("\n\n").map((paragraph, index) => (
            <p key={index}>{paragraph.trim()}</p>
          ))}
        </div>

        {/* Share / Back Section */}
        <div className="mt-16 pt-8 border-t border-gray-100 flex items-center justify-between">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 text-yupo-navy font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-yupo-yellow transition-all"
          >
            <ArrowLeft size={16} /> All News Articles
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}