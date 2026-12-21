import type { Metadata } from "next";
import type React from "react";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import SiteLoader from "@/components/SiteLoader";
// import MaintenanceGate from "@/components/MaintenanceGate"; // Uncomment if you created MaintenanceGate.tsx

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Youth United for Peace Organization (YUP-O)",
  description:
    "United Youth. Shared Purpose. Lasting Peace. City-wide youth organization empowering young people to lead, serve, and build meaningful change.",
  icons: {
    icon: "/images/logo/YUP-O_LOGO.png",
    apple: "/images/logo/YUP-O_LOGO.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="bg-white text-yupo-navy bg-noise selection:bg-yupo-yellow selection:text-yupo-navy font-sans antialiased">
        <Providers>
          <SiteLoader />
          {/* Replace {children} with <MaintenanceGate>{children}</MaintenanceGate> once created */}
          {children}
        </Providers>
      </body>
    </html>
  );
}