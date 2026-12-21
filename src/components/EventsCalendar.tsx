"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  ArrowUpRight,
  ExternalLink,
  List,
  Grid,
  Columns3,
} from "lucide-react";

type CalendarMode = "MONTH" | "AGENDA" | "WEEK";

// Swap this with your official YUP-O Google Calendar ID when ready
const CALENDAR_SRC =
  "en.philippines%23holiday%40group.v.calendar.google.com";

const upcomingHighlights = [
  {
    day: "15",
    month: "JAN",
    category: "Leadership",
    title: "Youth Leaders Orientation & Assembly",
    location: "Tabuk City, Kalinga",
    status: "Upcoming",
  },
  {
    day: "28",
    month: "JAN",
    category: "Community",
    title: "Green Tabuk Eco-Drive & Clean-Up",
    location: "Bulanao & Partner Schools",
    status: "Open",
  },
  {
    day: "14",
    month: "FEB",
    category: "Peace & Tech",
    title: "Digital Advocacy & Creative Media Lab",
    location: "City Youth Hub",
    status: "TBA",
  },
];

const viewOptions: { mode: CalendarMode; label: string; icon: React.ReactNode }[] = [
  { mode: "MONTH", label: "Month", icon: <Grid size={13} /> },
  { mode: "AGENDA", label: "Agenda", icon: <List size={13} /> },
  { mode: "WEEK", label: "Week", icon: <Columns3 size={13} /> },
];

export default function EventsCalendar() {
  const [viewMode, setViewMode] = useState<CalendarMode>("MONTH");

  const embedUrl = `https://calendar.google.com/calendar/embed?src=${CALENDAR_SRC}&ctz=Asia%2FManila&mode=${viewMode}&showTitle=0&showPrint=0&showCalendars=0&showTz=0`;
  const externalCalendarUrl = `https://calendar.google.com/calendar/embed?src=${CALENDAR_SRC}&ctz=Asia%2FManila`;

  return (
    <section
      id="events"
      className="relative py-20 md:py-28 bg-white text-yupo-navy overflow-hidden"
    >
      {/* Subtle Ambient Background Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-yupo-yellow/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 w-96 h-96 rounded-full bg-yupo-blue/5 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-14">
          <div>
            <h2 className="font-sans text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter uppercase text-yupo-navy leading-[0.95] [-webkit-text-stroke:1px_currentColor]">
              WHAT&apos;S <span className="text-yupo-blue">NEXT?</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:max-w-md lg:flex-col lg:items-end">
            <p className="text-gray-600 text-sm leading-relaxed lg:text-right font-medium">
              Stay updated with our community engagements, leadership seminars,
              and peace advocacy milestones through our live calendar.
            </p>
            <a
              href={externalCalendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-yupo-navy hover:text-yupo-blue transition-colors group shrink-0"
            >
              Open Full Google Calendar
              <ExternalLink
                size={14}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>

        {/* Main Bento Layout: Live Calendar (Left) + Upcoming Highlights (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Modern Calendar Studio Container */}
          <div className="lg:col-span-8 bg-gray-50 rounded-3xl border border-gray-200/90 shadow-xl overflow-hidden flex flex-col">
            {/* Dark Navy Studio Top Bar */}
            <div className="bg-yupo-navy text-white px-5 sm:px-7 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-yupo-yellow/15 border border-yupo-yellow/30 flex items-center justify-center text-yupo-yellow shrink-0">
                  <CalendarIcon size={17} />
                </div>
                <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wide leading-tight">
                  YUP-O Official Activity Calendar
                </h3>
              </div>

              {/* Interactive Calendar View Switcher */}
              <div className="inline-flex items-center p-1 rounded-xl bg-white/10 border border-white/10 self-start sm:self-auto">
                {viewOptions.map((option) => {
                  const active = viewMode === option.mode;
                  return (
                    <button
                      key={option.mode}
                      type="button"
                      onClick={() => setViewMode(option.mode)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all ${
                        active
                          ? "bg-yupo-yellow text-yupo-navy shadow-sm"
                          : "text-white/75 hover:text-white"
                      }`}
                    >
                      {option.icon}
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Embedded Calendar Frame */}
            <div className="p-4 sm:p-5 flex-grow">
              <div className="w-full h-[480px] sm:h-[560px] rounded-2xl overflow-hidden border border-gray-200 shadow-inner bg-white">
                <iframe
                  key={viewMode}
                  src={embedUrl}
                  title="YUP-O Official Public Activity Calendar"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Right: Upcoming Highlights & Action Card */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            <div className="space-y-3.5">
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-yupo-blue">
                  On The Radar
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-widest text-gray-400">
                  <Clock size={12} />
                  2026 Slate
                </span>
              </div>

              {upcomingHighlights.map((event, idx) => (
                <div
                  key={idx}
                  className="group p-5 rounded-2xl bg-gray-50 hover:bg-white border border-gray-200/80 hover:border-yupo-blue/40 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 flex items-start gap-4"
                >
                  {/* Date Stamp */}
                  <div className="w-14 h-14 rounded-2xl bg-yupo-navy text-white flex flex-col items-center justify-center shrink-0 group-hover:bg-yupo-yellow group-hover:text-yupo-navy transition-colors duration-300 shadow-sm">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider opacity-80">
                      {event.month}
                    </span>
                    <span className="text-xl font-black leading-none tracking-tight">
                      {event.day}
                    </span>
                  </div>

                  {/* Event Details */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-yupo-blue">
                        {event.category}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-yupo-yellow/20 text-yupo-navy text-[9px] font-extrabold uppercase tracking-wider">
                        {event.status}
                      </span>
                    </div>
                    <h4 className="text-sm font-black uppercase tracking-tight text-yupo-navy leading-snug mb-1.5 group-hover:text-yupo-blue transition-colors">
                      {event.title}
                    </h4>
                    <div className="inline-flex items-center gap-1 text-[11px] text-gray-500 font-medium">
                      <MapPin size={12} className="text-yupo-blue shrink-0" />
                      <span className="truncate">{event.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Partner / Propose Event Card */}
            <Link
              href="/#membership"
              className="group relative p-6 rounded-3xl bg-yupo-navy text-white overflow-hidden shadow-lg hover:shadow-xl transition-all"
            >
              <div className="pointer-events-none absolute -right-10 -bottom-10 w-36 h-36 rounded-full bg-yupo-yellow/15 blur-2xl group-hover:bg-yupo-yellow/25 transition-colors" />
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div>
                  <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-yupo-yellow mb-1">
                    Collaborate With Us
                  </span>
                  <h4 className="text-base font-black uppercase tracking-tight leading-snug">
                    Host a Youth Event or Seminar
                  </h4>
                  <p className="text-xs text-gray-300 mt-1">
                    Partner with YUP-O for your school or community drive.
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-yupo-yellow text-yupo-navy flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}