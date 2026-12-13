"use client";

import React from "react";
import { Facebook, ExternalLink, Bell } from "lucide-react";

const FACEBOOK_PAGE_URL = "https://www.facebook.com/profile.php?id=61580161586309";

export default function FacebookFeed() {
  const encodedUrl = encodeURIComponent(FACEBOOK_PAGE_URL);
  const iframeSrc = `https://www.facebook.com/plugins/page.php?href=${encodedUrl}&tabs=timeline&width=500&height=520&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true`;

  return (
    <section
      id="facebook"
      className="py-20 bg-white text-yupo-navy border-t border-gray-200"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Info & Follow CTA */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-yupo-blue/10 rounded-full text-xs font-bold uppercase tracking-widest text-yupo-blue">
              <Facebook size={15} />
              Live Community Updates
            </div>

            <h2 className="font-sans text-3xl md:text-5xl font-black tracking-tighter uppercase text-yupo-navy [-webkit-text-stroke:1px_currentColor]">
              Follow YUP-O on{" "}
              <span className="text-yupo-blue">Facebook.</span>
            </h2>

            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              Stay up to date with our latest youth assemblies, community
              drives, announcements, and event photos straight from our official
              Facebook page.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href={FACEBOOK_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-yupo-navy text-white font-extrabold text-xs uppercase tracking-wider rounded-xl hover:bg-yupo-blue transition-all shadow-md"
              >
                <Facebook size={16} />
                Visit Our Page
                <ExternalLink size={14} />
              </a>

              <a
                href={FACEBOOK_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-yupo-yellow text-yupo-navy font-extrabold text-xs uppercase tracking-wider rounded-xl hover:bg-yellow-400 transition-all shadow-md"
              >
                <Bell size={15} />
                Follow for Updates
              </a>
            </div>
          </div>

          {/* Right: Live Facebook Page Embed */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[500px] bg-gray-50 rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
              <iframe
                src={iframeSrc}
                width="100%"
                height="520"
                style={{ border: "none", overflow: "hidden" }}
                scrolling="no"
                frameBorder="0"
                allowFullScreen={true}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                title="YUP-O Official Facebook Page"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}