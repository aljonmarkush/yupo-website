import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ImpactStats from "@/components/ImpactStats";
import Partners from "@/components/Partners";
import EventsCalendar from "@/components/EventsCalendar";
import MembershipCTA from "@/components/MembershipCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <ImpactStats />
      <Partners />
      <EventsCalendar />
      <MembershipCTA />
      <Footer />
    </main>
  );
}