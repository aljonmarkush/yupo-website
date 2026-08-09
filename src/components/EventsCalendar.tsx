"use client";

import React from "react";
import { Calendar as CalendarIcon, Sparkles } from "lucide-react";

export default function EventsCalendar() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <h2 className="text-4xl md:text-7xl font-black tracking-tighter uppercase text-yupo-navy">
              What&apos;s Next?
            </h2>
          </div>
          <p className="text-gray-600 text-sm max-w-sm mt-4 md:mt-0 font-medium">
            Stay updated with our community engagements, leadership seminars, and peace advocacy milestones through our live calendar.
          </p>
        </div>

        {/* Modern Rounded Google Calendar Container */}
        <div className="bg-yupo-light p-6 md:p-10 rounded-3xl shadow-xl border border-gray-200">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
            <div className="flex items-center gap-2 text-yupo-navy font-bold text-sm">
              <CalendarIcon size={18} className="text-yupo-blue" />
              YUPO Official Public Activity Calendar
            </div>
            <span className="text-xs font-mono text-yupo-blue bg-white px-3 py-1 rounded-full font-bold shadow-sm">
              SYNCED LIVE
            </span>
          </div>

          <div className="w-full h-[600px] rounded-2xl overflow-hidden border border-gray-200 shadow-inner bg-white">
            <iframe
              src="https://calendar.google.com/calendar/embed?src=en.philippines%23holiday%40group.v.calendar.google.com&ctz=Asia%2FManila"
              className="w-full h-full border-0"
              frameBorder="0"
              scrolling="no"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}