import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ImpactStats from "@/components/ImpactStats";
import MascotSpotlight from "@/components/MascotSpotlight";
import EventsCalendar from "@/components/EventsCalendar";
import FacebookFeed from "@/components/FacebookFeed";
import MembershipCTA from "@/components/MembershipCTA";
import Footer from "@/components/Footer";
import RecruitmentPopup from "@/components/RecruitmentPopup";
import RevealOnScroll, { ScrollProgressBar } from "@/components/RevealOnScroll";

export default function Home() {
  return (
    <main className="min-h-screen bg-white overflow-x-clip">
      <ScrollProgressBar />
      <RecruitmentPopup />
      <Navbar />
      <Hero />

      <RevealOnScroll variant="zoom">
        <About />
      </RevealOnScroll>

      <RevealOnScroll variant="blur">
        <ImpactStats />
      </RevealOnScroll>

      <RevealOnScroll variant="zoom">
        <MascotSpotlight />
      </RevealOnScroll>

      <RevealOnScroll variant="up">
        <EventsCalendar />
      </RevealOnScroll>

      <RevealOnScroll variant="pan-left">
        <FacebookFeed />
      </RevealOnScroll>

      <RevealOnScroll variant="zoom">
        <MembershipCTA />
      </RevealOnScroll>

      <Footer />
    </main>
  );
}