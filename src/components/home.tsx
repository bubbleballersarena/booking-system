import { useRef } from "react";
import Hero from "./Hero";
import MemoriesGallery from "./MemoriesGallery";
import Benefits from "./Benefits";
import Facilities from "./Facilities";
import BookingSystem from "./BookingSystem";
import TeamFinder from "./TeamFinder";
import Footer from "./Footer";
import AdminPanel from "./AdminPanel";

function Home() {
  const bookingRef = useRef<HTMLDivElement>(null);
  const teamFinderRef = useRef<HTMLDivElement>(null);

  const scrollToBooking = () => {
    bookingRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTeamFinder = () => {
    teamFinderRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full min-h-screen bg-white">
      <Hero onBookingClick={scrollToBooking} onTeamFinderClick={scrollToTeamFinder} />
      <MemoriesGallery />
      <Benefits />
      <Facilities />
      <div ref={bookingRef}>
        <BookingSystem />
      </div>
      <div ref={teamFinderRef}>
        <TeamFinder />
      </div>
      <Footer />
      <AdminPanel />
    </div>
  );
}

export default Home;