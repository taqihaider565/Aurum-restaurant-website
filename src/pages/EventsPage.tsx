import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Music, Wine, Utensils, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReservationModal from "@/components/ReservationModal";
import WhatsAppButton from "@/components/WhatsAppButton";

const events = [
  { icon: Music, title: "Jazz & Dine Friday", date: "Every Friday", time: "7:00 PM – 11:00 PM", desc: "Live jazz trio sets the mood as you enjoy our curated tasting menu. Reservations highly recommended.", cta: "Reserve Your Evening" },
  { icon: Wine, title: "Grand Wine Tasting", date: "April 12, 2026", time: "6:00 PM – 9:00 PM", desc: "Explore 20+ rare vintages from Burgundy, Tuscany, and Napa with our head sommelier. Includes artisanal cheese pairings.", cta: "Book Your Seat" },
  { icon: Utensils, title: "Chef's Table Experience", date: "By Appointment", time: "7:30 PM", desc: "An intimate 8-course journey in our exclusive private dining room. Limited to 10 guests per evening.", cta: "Inquire Now" },
  { icon: Star, title: "New Year's Eve Gala", date: "December 31, 2026", time: "8:00 PM – 1:00 AM", desc: "Ring in the new year with a seven-course feast, live orchestra, and midnight champagne toast.", cta: "Reserve Your Table" },
  { icon: Wine, title: "Whiskey & Cigar Night", date: "Last Saturday Monthly", time: "8:00 PM – 11:00 PM", desc: "Premium single malts paired with hand-rolled cigars on our private terrace.", cta: "Join the Evening" },
];

const EventsPage = () => {
  const [reserveOpen, setReserveOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Navbar onReserve={() => setReserveOpen(true)} />

      <section className="pt-28 pb-24">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.3em] text-gold mb-2">Exclusive Gatherings</p>
            <h1 className="font-heading text-4xl md:text-6xl text-foreground">Events & Experiences</h1>
            <div className="divider-gold mt-6" />
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-6">
            {events.map((ev, i) => (
              <motion.div
                key={ev.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border p-6 md:p-8 rounded hover:border-gold/40 transition-all duration-500 group"
              >
                <div className="flex items-start gap-5">
                  <div className="hidden sm:flex w-14 h-14 shrink-0 items-center justify-center border border-gold/30 rounded text-gold group-hover:border-gold transition-colors">
                    <ev.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading text-xl text-foreground mb-2">{ev.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gold/80 mb-3">
                      <span className="flex items-center gap-1"><Calendar size={14} /> {ev.date}</span>
                      <span className="flex items-center gap-1"><Clock size={14} /> {ev.time}</span>
                    </div>
                    <p className="text-muted-foreground text-sm font-light leading-relaxed mb-4">{ev.desc}</p>
                    <button
                      onClick={() => setReserveOpen(true)}
                      className="text-sm uppercase tracking-wider text-gold border-b border-gold/30 hover:border-gold pb-0.5 transition-colors"
                    >
                      {ev.cta}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
      <ReservationModal open={reserveOpen} onClose={() => setReserveOpen(false)} />
    </div>
  );
};

export default EventsPage;
