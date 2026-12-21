"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Facebook,
  ExternalLink,
  Bell,
  Newspaper,
  CalendarDays,
  Share2,
} from "lucide-react";

type FeedTab = "timeline" | "events";

const FACEBOOK_PAGE_URL =
  "https://www.facebook.com/profile.php?id=61580161586309";

export default function FacebookFeed() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [embedWidth, setEmbedWidth] = useState(500);
  const [activeTab, setActiveTab] = useState<FeedTab>("timeline");
  const [loaded, setLoaded] = useState(false);

  // Measure container width so Facebook's iframe (180–500px) fits mobile & desktop cleanly
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const clamped = Math.min(Math.max(Math.floor(el.clientWidth), 280), 500);
      setEmbedWidth((prev) => (Math.abs(prev - clamped) >= 12 ? clamped : prev));
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const handleTabChange = (tab: FeedTab) => {
    if (tab === activeTab) return;
    setLoaded(false);
    setActiveTab(tab);
  };

  const encodedUrl = encodeURIComponent(FACEBOOK_PAGE_URL);
  const iframeSrc = `https://www.facebook.com/plugins/page.php?href=${encodedUrl}&tabs=${activeTab}&width=${embedWidth}&height=580&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=true`;

  return (
    <section
      id="facebook"
      className="relative py-20 md:py-28 bg-gray-50 text-yupo-navy border-t border-gray-200 overflow-hidden"
    >
      {/* Subtle Background Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-yupo-blue/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-yupo-yellow/15 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Editorial Copy & Actions */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-sans text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter uppercase text-yupo-navy leading-[0.95] [-webkit-text-stroke:1px_currentColor]">
              FOLLOW YUP-O ON{" "}
              <span className="text-yupo-blue">FACEBOOK.</span>
            </h2>

            <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-xl">
              Scroll through our latest youth assemblies, community drives,
              announcements, and event photos straight from the official YUP-O
              Facebook page.
            </p>

            {/* Quick Engagement Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <div className="p-4 rounded-2xl bg-white border border-gray-200/80 shadow-sm">
                <div className="w-9 h-9 rounded-xl bg-yupo-navy text-yupo-yellow flex items-center justify-center mb-3">
                  <Newspaper size={17} />
                </div>
                <h3 className="text-xs font-black uppercase tracking-wider text-yupo-navy mb-1">
                  Real-Time Posts
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Instant advisories, photo recaps, and campus updates as they
                  drop.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-gray-200/80 shadow-sm">
                <div className="w-9 h-9 rounded-xl bg-yupo-navy text-yupo-yellow flex items-center justify-center mb-3">
                  <Share2 size={17} />
                </div>
                <h3 className="text-xs font-black uppercase tracking-wider text-yupo-navy mb-1">
                  Open Community
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Message our team, tag partner schools, and share youth
                  initiatives.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href={FACEBOOK_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-yupo-navy text-white font-extrabold text-xs uppercase tracking-wider rounded-xl hover:bg-yupo-blue transition-all shadow-md hover:-translate-y-0.5"
              >
                <Facebook size={16} />
                Visit Official Page
                <ExternalLink
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <a
                href={FACEBOOK_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-yupo-yellow text-yupo-navy font-extrabold text-xs uppercase tracking-wider rounded-xl hover:bg-yellow-400 transition-all shadow-md hover:-translate-y-0.5"
              >
                <Bell size={15} />
                Follow for Updates
              </a>
            </div>
          </div>

          {/* Right: Live Facebook Feed Studio Frame */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[532px] bg-white rounded-3xl border border-gray-200/90 shadow-xl overflow-hidden">
              {/* Studio Header Bar */}
              <div className="bg-yupo-navy text-white px-5 py-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-yupo-yellow/15 border border-yupo-yellow/30 flex items-center justify-center text-yupo-yellow shrink-0">
                    <Facebook size={16} />
                  </div>
                  <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wide truncate">
                    YUP-O Facebook Feed
                  </span>
                </div>

                {/* Posts / Events Switcher */}
                <div className="inline-flex items-center p-1 rounded-xl bg-white/10 border border-white/10 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleTabChange("timeline")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all ${
                      activeTab === "timeline"
                        ? "bg-yupo-yellow text-yupo-navy shadow-sm"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    <Newspaper size={13} />
                    Posts
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTabChange("events")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all ${
                      activeTab === "events"
                        ? "bg-yupo-yellow text-yupo-navy shadow-sm"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    <CalendarDays size={13} />
                    Events
                  </button>
                </div>
              </div>

              {/* Responsive Embed Area */}
              <div className="p-4 bg-gray-50">
                <div
                  ref={containerRef}
                  className="relative w-full h-[580px] rounded-2xl overflow-hidden bg-white border border-gray-200 flex justify-center"
                >
                  {/* Loading Skeleton */}
                  {!loaded && (
                    <div className="absolute inset-0 z-10 p-5 flex flex-col gap-4 bg-white animate-pulse">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-full bg-gray-200" />
                        <div className="space-y-2 flex-1">
                          <div className="h-3.5 w-1/2 bg-gray-200 rounded" />
                          <div className="h-2.5 w-1/3 bg-gray-100 rounded" />
                        </div>
                      </div>
                      <div className="h-52 w-full bg-gray-200 rounded-xl" />
                      <div className="space-y-2">
                        <div className="h-3 w-full bg-gray-200 rounded" />
                        <div className="h-3 w-5/6 bg-gray-100 rounded" />
                      </div>
                      <div className="h-36 w-full bg-gray-100 rounded-xl mt-auto" />
                    </div>
                  )}

                  <iframe
                    key={`${activeTab}-${embedWidth}`}
                    src={iframeSrc}
                    width={embedWidth}
                    height={580}
                    style={{ border: "none", overflow: "hidden" }}
                    allowFullScreen
                    loading="lazy"
                    onLoad={() => setLoaded(true)}
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    title="YUP-O Official Facebook Posts"
                    className={`transition-opacity duration-500 ${
                      loaded ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </div>

                {/* Subtle fallback hint if ad-blockers hide Meta iframes */}
                <p className="text-[11px] text-gray-500 text-center mt-3">
                  Feed not loading?{" "}
                  <a
                    href={FACEBOOK_PAGE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-yupo-blue hover:underline"
                  >
                    View posts directly on Facebook →
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}