import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ChefSpecials from "@/components/ChefSpecials";
import Testimonials from "@/components/Testimonials";
import EventsPreview from "@/components/EventsPreview";
import Footer from "@/components/Footer";
import ReservationModal from "@/components/ReservationModal";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  const [reserveOpen, setReserveOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Navbar onReserve={() => setReserveOpen(true)} />
      <Hero onReserve={() => setReserveOpen(true)} />
      <ChefSpecials />
      <Testimonials />
      <EventsPreview />
      <Footer />
      <WhatsAppButton />
      <ReservationModal open={reserveOpen} onClose={() => setReserveOpen(false)} />
    </div>
  );
};

export default Index;
