import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ShieldCheck,
  Database,
  FileText,
  Globe,
  Users,
  Camera,
  Lock,
  Scale,
  Mail,
  ArrowLeft,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Youth United for Peace Organization (YUP-O)",
  description:
    "How Youth United for Peace Organization (YUP-O) collects, uses, and protects your personal information in accordance with the Philippine Data Privacy Act of 2012.",
};

const CONTACT_EMAIL = "contact@yupo-tabuk.org";
const LAST_UPDATED = "December 20, 2026";

const sections = [
  { id: "overview", number: "01", title: "Overview & Scope" },
  { id: "collection", number: "02", title: "Information We Collect" },
  { id: "usage", number: "03", title: "How We Use Your Data" },
  { id: "third-party", number: "04", title: "Third-Party Services & Embeds" },
  { id: "youth-privacy", number: "05", title: "Youth & Minors' Privacy" },
  { id: "media", number: "06", title: "Event Photos & Media" },
  { id: "security", number: "07", title: "Data Security & Retention" },
  { id: "rights", number: "08", title: "Your Rights (RA 10173)" },
  { id: "contact", number: "09", title: "Updates & Contact" },
];

export default function PrivacyPolicyPage() {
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
            <ShieldCheck size={14} />
            Legal & Data Protection
          </div>

          <h1 className="font-sans text-4xl md:text-6xl font-black tracking-tighter uppercase mb-5 [-webkit-text-stroke:1px_currentColor]">
            Privacy <span className="text-yupo-yellow">Policy</span>
          </h1>

          <p className="max-w-2xl mx-auto text-gray-300 text-sm md:text-base leading-relaxed mb-6">
            Youth United for Peace Organization (YUP-O) respects your privacy
            and is committed to protecting the personal data of our members,
            student leaders, partners, and website visitors.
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

              <div className="mt-6 pt-5 border-t border-gray-200">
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

          {/* Policy Clauses (Right) */}
          <div className="lg:col-span-8 space-y-10">
            {/* 01 Overview */}
            <article
              id="overview"
              className="scroll-mt-28 pb-10 border-b border-gray-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-yupo-navy text-yupo-yellow flex items-center justify-center shrink-0">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-yupo-blue block">
                    Section 01
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-yupo-navy">
                    Overview & Scope
                  </h2>
                </div>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                This Privacy Policy explains how{" "}
                <strong className="text-yupo-navy">
                  Youth United for Peace Organization (YUP-O)
                </strong>
                , based in Tabuk City, Kalinga, Philippines, collects, uses,
                stores, and safeguards information when you browse our website,
                apply for membership, register for youth activities, or
                collaborate with us. We handle personal information in
                accordance with the{" "}
                <strong className="text-yupo-navy">
                  Data Privacy Act of 2012 (Republic Act No. 10173)
                </strong>{" "}
                and its Implementing Rules and Regulations.
              </p>
            </article>

            {/* 02 Information We Collect */}
            <article
              id="collection"
              className="scroll-mt-28 pb-10 border-b border-gray-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-yupo-navy text-yupo-yellow flex items-center justify-center shrink-0">
                  <Database size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-yupo-blue block">
                    Section 02
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-yupo-navy">
                    Information We Collect
                  </h2>
                </div>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
                We only collect information that you voluntarily provide or that
                is automatically generated when visiting our platform:
              </p>
              <ul className="space-y-3 text-sm sm:text-base text-gray-600 leading-relaxed list-disc pl-5">
                <li>
                  <strong className="text-yupo-navy">
                    Membership & Event Registration Data:
                  </strong>{" "}
                  Full name, email address, contact number, barangay or city
                  address, school or organizational affiliation, academic
                  program/track, and optional social media links submitted
                  through our forms or inquiries.
                </li>
                <li>
                  <strong className="text-yupo-navy">
                    Leadership & Officer Profiles:
                  </strong>{" "}
                  Names, official positions, school affiliations, biographies,
                  photos, and public contact links published with officer
                  consent on our Leadership page.
                </li>
                <li>
                  <strong className="text-yupo-navy">
                    Partner & Inquiry Details:
                  </strong>{" "}
                  Contact information shared by schools, NGOs, youth councils,
                  or government agencies reaching out for collaborations.
                </li>
                <li>
                  <strong className="text-yupo-navy">
                    Basic Technical Data:
                  </strong>{" "}
                  Standard web server logs (such as browser type, device type,
                  and page requests) processed by our hosting provider to keep
                  the site secure and responsive.
                </li>
              </ul>
            </article>

            {/* 03 How We Use Your Data */}
            <article
              id="usage"
              className="scroll-mt-28 pb-10 border-b border-gray-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-yupo-navy text-yupo-yellow flex items-center justify-center shrink-0">
                  <FileText size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-yupo-blue block">
                    Section 03
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-yupo-navy">
                    How We Use Your Data
                  </h2>
                </div>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
                YUP-O uses collected information strictly for non-commercial,
                organizational purposes:
              </p>
              <ul className="space-y-2.5 text-sm sm:text-base text-gray-600 leading-relaxed list-disc pl-5">
                <li>
                  Processing membership applications, committee assignments, and
                  event attendance.
                </li>
                <li>
                  Coordinating leadership seminars, community drives, and
                  peacebuilding initiatives across Tabuk City.
                </li>
                <li>
                  Responding to partnership proposals, volunteer inquiries, and
                  official communications.
                </li>
                <li>
                  Recognizing elected officers, directors, and partner schools
                  on our public pages.
                </li>
              </ul>
              <p className="text-sm text-yupo-navy font-semibold mt-4 bg-yupo-yellow/15 border border-yupo-yellow/40 rounded-2xl p-4">
                We do not sell, rent, or trade your personal information to
                third-party advertisers or data brokers.
              </p>
            </article>

            {/* 04 Third-Party Services & Embeds */}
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
                    Section 04
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-yupo-navy">
                    Third-Party Services & Embeds
                  </h2>
                </div>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
                To keep our community informed in real time, this website
                integrates embedded tools and external platforms operated by
                third parties:
              </p>
              <ul className="space-y-3 text-sm sm:text-base text-gray-600 leading-relaxed list-disc pl-5">
                <li>
                  <strong className="text-yupo-navy">Google Calendar:</strong>{" "}
                  Used to display our public activity schedule. Loading the
                  calendar embed interacts directly with Google servers.
                </li>
                <li>
                  <strong className="text-yupo-navy">
                    Meta / Facebook Page Plugin:
                  </strong>{" "}
                  Used to display live updates from our official Facebook Page.
                  Meta may collect interaction or cookie data according to your
                  browser settings and Facebook account preferences.
                </li>
                <li>
                  <strong className="text-yupo-navy">
                    External Forms & Hosting:
                  </strong>{" "}
                  Our website is hosted on Vercel, and registration links may
                  direct you to external tools such as Google Forms.
                </li>
              </ul>
              <p className="text-sm text-gray-500 mt-4 leading-relaxed">
                These third-party providers operate under their own privacy
                policies. We encourage you to review their policies and manage
                cookies through your browser settings.
              </p>
            </article>

            {/* 05 Youth & Minors' Privacy */}
            <article
              id="youth-privacy"
              className="scroll-mt-28 pb-10 border-b border-gray-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-yupo-navy text-yupo-yellow flex items-center justify-center shrink-0">
                  <Users size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-yupo-blue block">
                    Section 05
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-yupo-navy">
                    Youth & Minors' Privacy
                  </h2>
                </div>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                As a youth-led organization working with high school and college
                students, we take extra care with information involving members
                under 18 years of age. Participation in official YUP-O
                activities, leadership rosters, or data collection involving
                minors requires appropriate awareness or consent from a parent,
                legal guardian, or school adviser. Parents or guardians may
                contact us at any time to review, update, or request removal of
                their child's information.
              </p>
            </article>

            {/* 06 Event Photos & Media */}
            <article
              id="media"
              className="scroll-mt-28 pb-10 border-b border-gray-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-yupo-navy text-yupo-yellow flex items-center justify-center shrink-0">
                  <Camera size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-yupo-blue block">
                    Section 06
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-yupo-navy">
                    Event Photos & Media
                  </h2>
                </div>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Photographs and video highlights taken during public YUP-O
                assemblies, leadership summits, and community outreach programs
                may be featured on this website and our official Facebook Page
                to document community impact. If you appear in a published photo
                or profile and would like it updated or removed, please email us
                and our Media Content team will act on your request promptly.
              </p>
            </article>

            {/* 07 Data Security & Retention */}
            <article
              id="security"
              className="scroll-mt-28 pb-10 border-b border-gray-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-yupo-navy text-yupo-yellow flex items-center justify-center shrink-0">
                  <Lock size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-yupo-blue block">
                    Section 07
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-yupo-navy">
                    Data Security & Retention
                  </h2>
                </div>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                We apply reasonable organizational and technical safeguards—such
                as limiting access to membership sheets and official accounts to
                authorized Executive Officers—to protect personal data against
                unauthorized access, alteration, or disclosure. Personal records
                are retained only for as long as necessary to fulfill active
                membership, event documentation, or legal requirements, after
                which they are securely archived or deleted.
              </p>
            </article>

            {/* 08 Your Rights under RA 10173 */}
            <article
              id="rights"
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
                    Your Data Privacy Rights (RA 10173)
                  </h2>
                </div>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
                Under the Philippine Data Privacy Act of 2012, you have the
                right to:
              </p>
              <ul className="space-y-2.5 text-sm sm:text-base text-gray-600 leading-relaxed list-disc pl-5">
                <li>
                  <strong className="text-yupo-navy">Be Informed</strong> about
                  how your personal data is collected and processed.
                </li>
                <li>
                  <strong className="text-yupo-navy">Access</strong> the
                  personal information we hold about you.
                </li>
                <li>
                  <strong className="text-yupo-navy">Rectify</strong>{" "}
                  inaccurate or outdated details (such as school, email, or
                  leadership role).
                </li>
                <li>
                  <strong className="text-yupo-navy">
                    Object or Request Erasure
                  </strong>{" "}
                  of your personal data or published photo/profile from our
                  records.
                </li>
                <li>
                  <strong className="text-yupo-navy">Lodge a Complaint</strong>{" "}
                  with the National Privacy Commission (NPC) if you believe your
                  data privacy rights have been violated.
                </li>
              </ul>
            </article>

            {/* 09 Updates & Contact */}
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
                    Policy Updates & Contact Us
                  </h2>
                </div>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
                We may update this Privacy Policy periodically as our programs
                and website features evolve. Any changes will be posted on this
                page with an updated revision date.
              </p>

              {/* Contact Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-yupo-navy text-white relative overflow-hidden shadow-lg">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-yupo-yellow/15 blur-3xl"
                />
                <div className="relative z-10 space-y-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-yupo-yellow">
                    Data Privacy Inquiries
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