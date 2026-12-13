import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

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
  title: "Youth United for Peace Organization (YUPO)",
  description:
    "United Youth. Shared Purpose. Lasting Peace. City-wide youth organization empowering young people to lead, serve, and build meaningful change.",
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
    <html lang="en" className={`${inter.variable} ${jakarta.variable} scroll-smooth`}>
      <body className="bg-white text-yupo-navy bg-noise selection:bg-yupo-yellow selection:text-yupo-navy font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}