import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  FileCheck,
  Compass,
  Users,
  Copyright,
  Globe,
  AlertTriangle,
  ShieldAlert,
  Scale,
  Mail,
  ArrowLeft,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Use | Youth United for Peace Organization (YUP-O)",
  description:
    "Terms and conditions governing the use of the Youth United for Peace Organization (YUP-O) website, digital resources, and online services.",
};

const CONTACT_EMAIL = "contact@yupo-tabuk.org";
const LAST_UPDATED = "December 20, 2026";

const sections = [
  { id: "acceptance", number: "01", title: "Acceptance of Terms" },
  { id: "conduct", number: "02", title: "Permitted Use & Conduct" },
  { id: "membership", number: "03", title: "Membership & Participation" },
  { id: "intellectual-property", number: "04", title: "Intellectual Property" },
  { id: "third-party", number: "05", title: "Third-Party Links & Embeds" },
  { id: "disclaimers", number: "06", title: "Content & Availability" },
  { id: "liability", number: "07", title: "Limitation of Liability" },
  { id: "governing-law", number: "08", title: "Governing Law" },
  { id: "contact", number: "09", title: "Changes & Contact" },
];

export default function TermsOfUsePage() {
  return (
    <main className="min-h-screen bg-white text-yupo-navy selection:bg-yupo-yellow selection:text-yupo-navy">
      <Navbar />

      {/* Hero Header Banner */}
      <section className="pt-36 pb-20 bg-yupo-navy text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-yupo-blue/30 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-yupo-yellow/10 blur-3xl"
        />

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/10 rounded-full text-xs font-mono font-bold uppercase tracking-widest text-yupo-yellow mb-6 backdrop-blur-md">
            <FileCheck size={14} />
            Website Guidelines
          </div>

          <h1 className="font-sans text-4xl md:text-6xl font-black tracking-tighter uppercase mb-5 [-webkit-text-stroke:1px_currentColor]">
            Terms of <span className="text-yupo-yellow">Use</span>
          </h1>

          <p className="max-w-2xl mx-auto text-gray-300 text-sm md:text-base leading-relaxed mb-6">
            Please read these Terms of Use carefully before browsing or using
            the official website and digital resources of Youth United for Peace
            Organization (YUP-O).
          </p>

          <p className="text-xs font-mono uppercase tracking-widest text-gray-400">
            Last Updated: <span className="text-white">{LAST_UPDATED}</span>
          </p>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Quick-Jump Navigation (Left) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="p-6 rounded-3xl bg-gray-50 border border-gray-200/90 shadow-sm">
              <span className="block text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-yupo-blue mb-4">
                Contents
              </span>

              <nav className="flex flex-col gap-1.5">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="group flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold text-gray-700 hover:bg-white hover:text-yupo-navy hover:shadow-sm transition-all"
                  >
                    <span className="text-[10px] font-mono font-bold text-yupo-blue group-hover:text-yupo-navy">
                      {section.number}
                    </span>
                    <span className="uppercase tracking-wide">
                      {section.title}
                    </span>
                  </a>
                ))}
              </nav>

              <div className="mt-6 pt-5 border-t border-gray-200 flex flex-col gap-2.5">
                <Link
                  href="/privacy-policy"
                  className="text-xs font-bold uppercase tracking-wider text-yupo-blue hover:underline"
                >
                  View Privacy Policy →
                </Link>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-yupo-navy hover:text-yupo-blue transition-colors"
                >
                  <ArrowLeft size={14} />
                  Back to Home
                </Link>
              </div>
            </div>
          </aside>

          {/* Terms Clauses (Right) */}
          <div className="lg:col-span-8 space-y-10">
            {/* 01 Acceptance of Terms */}
            <article
              id="acceptance"
              className="scroll-mt-28 pb-10 border-b border-gray-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-yupo-navy text-yupo-yellow flex items-center justify-center shrink-0">
                  <FileCheck size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-yupo-blue block">
                    Section 01
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-yupo-navy">
                    Acceptance of Terms
                  </h2>
                </div>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                By accessing or using this website operated by{" "}
                <strong className="text-yupo-navy">
                  Youth United for Peace Organization (YUP-O)
                </strong>
                , you agree to be bound by these Terms of Use and our{" "}
                <Link
                  href="/privacy-policy"
                  className="text-yupo-blue font-semibold hover:underline"
                >
                  Privacy Policy
                </Link>
                . If you do not agree with any part of these terms, please
                discontinue use of the website.
              </p>
            </article>

            {/* 02 Permitted Use & Conduct */}
            <article
              id="conduct"
              className="scroll-mt-28 pb-10 border-b border-gray-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-yupo-navy text-yupo-yellow flex items-center justify-center shrink-0">
                  <Compass size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-yupo-blue block">
                    Section 02
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-yupo-navy">
                    Permitted Use & Conduct
                  </h2>
                </div>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
                This website is provided for informational, educational, and
                community-engagement purposes. When using our platform, you
                agree not to:
              </p>
              <ul className="space-y-2.5 text-sm sm:text-base text-gray-600 leading-relaxed list-disc pl-5">
                <li>
                  Use the website for any unlawful, harmful, defamatory, or
                  unauthorized commercial purpose.
                </li>
                <li>
                  Impersonate YUP-O, its Executive Officers, Directors, or any
                  partner school or institution.
                </li>
                <li>
                  Attempt to disrupt, overload, scrape, or gain unauthorized
                  access to website servers, forms, or data.
                </li>
                <li>
                  Submit false, misleading, or fraudulent details in membership
                  applications, event sign-ups, or partnership inquiries.
                </li>
              </ul>
            </article>

            {/* 03 Membership & Event Participation */}
            <article
              id="membership"
              className="scroll-mt-28 pb-10 border-b border-gray-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-yupo-navy text-yupo-yellow flex items-center justify-center shrink-0">
                  <Users size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-yupo-blue block">
                    Section 03
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-yupo-navy">
                    Membership & Event Participation
                  </h2>
                </div>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
                Applying for membership or registering for a YUP-O initiative
                through this website or linked forms is subject to verification
                and organizational guidelines:
              </p>
              <ul className="space-y-2.5 text-sm sm:text-base text-gray-600 leading-relaxed list-disc pl-5">
                <li>
                  Membership eligibility, officer roles, and active standing are
                  governed by YUP-O's official Constitution, By-Laws, and
                  Executive Board resolutions.
                </li>
                <li>
                  Event dates, venues, and schedules posted on our activity
                  calendar may change due to weather, venue availability, or
                  coordination with partner schools and local agencies.
                </li>
                <li>
                  Participants under 18 years of age are expected to obtain
                  parental, guardian, or school adviser consent where required
                  for in-person events and volunteer drives.
                </li>
              </ul>
            </article>

            {/* 04 Intellectual Property */}
            <article
              id="intellectual-property"
              className="scroll-mt-28 pb-10 border-b border-gray-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-yupo-navy text-yupo-yellow flex items-center justify-center shrink-0">
                  <Copyright size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-yupo-blue block">
                    Section 04
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-yupo-navy">
                    Intellectual Property
                  </h2>
                </div>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
                Unless otherwise credited, all content on this website—including
                the YUP-O name, official logo, graphic layouts, event
                photographs, written copy, and media assets—belongs to Youth
                United for Peace Organization or its respective contributors.
              </p>
              <p className="text-sm text-yupo-navy font-semibold bg-yupo-yellow/15 border border-yupo-yellow/40 rounded-2xl p-4">
                Partner schools, media outlets, and youth groups may share links
                to our pages for non-commercial community awareness with proper
                credit. Prior written permission is required before reproducing
                the YUP-O logo or branding for official posters, merchandise, or
                third-party campaigns.
              </p>
            </article>

            {/* 05 Third-Party Links & Embeds */}
            <article
              id="third-party"
              className="scroll-mt-28 pb-10 border-b border-gray-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-yupo-navy text-yupo-yellow flex items-center justify-center shrink-0">
                  <Globe size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-yupo-blue block">
                    Section 05
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-yupo-navy">
                    Third-Party Links & Embeds
                  </h2>
                </div>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                This website embeds external services—including Google Calendar
                and the Meta/Facebook Page Plugin—and may contain links to
                registration forms, social media profiles, or partner
                institutions. YUP-O does not control and is not responsible for
                the uptime, content, or terms of service of these external
                platforms. Accessing third-party links is governed by the terms
                and privacy policies of those respective providers.
              </p>
            </article>

            {/* 06 Content & Availability Disclaimers */}
            <article
              id="disclaimers"
              className="scroll-mt-28 pb-10 border-b border-gray-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-yupo-navy text-yupo-yellow flex items-center justify-center shrink-0">
                  <AlertTriangle size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-yupo-blue block">
                    Section 06
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-yupo-navy">
                    Content & Availability Disclaimers
                  </h2>
                </div>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                While we strive to keep officer rosters, impact figures, and
                event calendars accurate and up to date, this website and its
                materials are provided on an “as is” and “as
                available” basis without warranties of any kind. YUP-O
                reserves the right to update, modify, or temporarily suspend
                parts of the website for maintenance or content revisions
                without prior notice.
              </p>
            </article>

            {/* 07 Limitation of Liability */}
            <article
              id="liability"
              className="scroll-mt-28 pb-10 border-b border-gray-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-yupo-navy text-yupo-yellow flex items-center justify-center shrink-0">
                  <ShieldAlert size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-yupo-blue block">
                    Section 07
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-yupo-navy">
                    Limitation of Liability
                  </h2>
                </div>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                To the fullest extent permitted by applicable law, Youth United
                for Peace Organization, its Executive Officers, Directors, and
                volunteers shall not be liable for any indirect, incidental, or
                consequential damages arising from your access to, inability to
                use, or reliance on information published on this website or
                linked third-party services.
              </p>
            </article>

            {/* 08 Governing Law */}
            <article
              id="governing-law"
              className="scroll-mt-28 pb-10 border-b border-gray-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-yupo-navy text-yupo-yellow flex items-center justify-center shrink-0">
                  <Scale size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-yupo-blue block">
                    Section 08
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-yupo-navy">
                    Governing Law
                  </h2>
                </div>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                These Terms of Use are governed by and construed in accordance
                with the laws of the{" "}
                <strong className="text-yupo-navy">
                  Republic of the Philippines
                </strong>
                . Any concerns or disputes related to this website should first
                be brought to YUP-O's Executive Board for amicable
                resolution.
              </p>
            </article>

            {/* 09 Changes & Contact */}
            <article id="contact" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-yupo-navy text-yupo-yellow flex items-center justify-center shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-yupo-blue block">
                    Section 09
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-yupo-navy">
                    Changes & Contact Information
                  </h2>
                </div>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
                YUP-O may revise these Terms of Use at any time by updating this
                page. Continued use of the website after updates are posted
                constitutes acceptance of the revised terms.
              </p>

              {/* Contact Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-yupo-navy text-white relative overflow-hidden shadow-lg">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-yupo-yellow/15 blur-3xl"
                />
                <div className="relative z-10 space-y-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-yupo-yellow">
                    Questions About These Terms
                  </span>
                  <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight">
                    Youth United for Peace Organization (YUP-O)
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-300">
                    Tabuk City, Kalinga, Philippines
                  </p>
                  <p className="text-xs sm:text-sm pt-2">
                    Email:{" "}
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-yupo-yellow font-bold hover:underline"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}