import { motion } from "framer-motion";
import { Calendar, Music, Wine } from "lucide-react";
import { Link } from "react-router-dom";

const events = [
  { icon: Music, title: "Jazz & Dine Night", date: "Every Friday", desc: "Live jazz trio accompanies your evening with soulful melodies." },
  { icon: Wine, title: "Wine Tasting Evening", date: "April 12, 2026", desc: "Explore rare vintages curated by our head sommelier." },
  { icon: Calendar, title: "Private Chef's Table", date: "By Appointment", desc: "An intimate 8-course journey in our exclusive private dining room." },
];

const EventsPreview = () => (
  <section className="py-24 gradient-dark">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-sm uppercase tracking-[0.3em] text-gold mb-2">Upcoming</p>
        <h2 className="font-heading text-3xl md:text-5xl text-foreground">Events & Experiences</h2>
        <div className="divider-gold mt-6" />
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {events.map((e, i) => (
          <motion.div
            key={e.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="bg-card border border-border p-8 rounded text-center hover:border-gold/40 transition-all duration-500 group"
          >
            <e.icon className="mx-auto mb-4 text-gold" size={32} />
            <h3 className="font-heading text-xl text-foreground mb-2">{e.title}</h3>
            <p className="text-gold/80 text-sm uppercase tracking-wider mb-3">{e.date}</p>
            <p className="text-muted-foreground text-sm font-light">{e.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link
          to="/events"
          className="text-sm uppercase tracking-wider text-gold border-b border-gold/30 hover:border-gold pb-1 transition-colors"
        >
          View All Events
        </Link>
      </div>
    </div>
  </section>
);

export default EventsPreview;
