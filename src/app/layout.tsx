import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Youth United for Peace Organization (YUPO)",
  description: "United Youth. Shared Purpose. Lasting Peace. City-wide youth organization empowering young people to lead, serve, and build peace.",
  icons: {
    icon: "/images/logo/YUP-O_LOGO.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="bg-white text-yupo-navy bg-noise selection:bg-yupo-yellow selection:text-yupo-navy font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}