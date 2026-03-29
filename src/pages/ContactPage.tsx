import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReservationModal from "@/components/ReservationModal";
import WhatsAppButton from "@/components/WhatsAppButton";

const ContactPage = () => {
  const [reserveOpen, setReserveOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "", type: "general" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass = "w-full bg-input border border-border px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors";

  return (
    <div className="min-h-screen">
      <Navbar onReserve={() => setReserveOpen(true)} />

      <section className="pt-28 pb-24">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.3em] text-gold mb-2">Get in Touch</p>
            <h1 className="font-heading text-4xl md:text-6xl text-foreground">Contact Us</h1>
            <div className="divider-gold mt-6" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Left: Info + Map */}
            <div>
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <MapPin className="text-gold shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-heading text-lg text-foreground">Location</h4>
                    <p className="text-muted-foreground text-sm font-light">42 Goldfinch Lane, Manhattan, NY 10012</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="text-gold shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-heading text-lg text-foreground">Phone</h4>
                    <a href="tel:+12125550147" className="text-muted-foreground text-sm hover:text-gold transition-colors">+1 (212) 555-0147</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="text-gold shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-heading text-lg text-foreground">Email</h4>
                    <a href="mailto:hello@aurum.com" className="text-muted-foreground text-sm hover:text-gold transition-colors">hello@aurum.com</a>
                  </div>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="aspect-video border border-border rounded overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.5!2d-73.9985!3d40.7258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQzJzMyLjkiTiA3M8KwNTknNTQuNiJX!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Restaurant Location"
                />
              </div>
            </div>

            {/* Right: Contact Form */}
            <div>
              {submitted ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-card border border-border p-8 rounded text-center">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full border-2 border-gold flex items-center justify-center">
                    <Check className="text-gold" size={32} />
                  </div>
                  <h3 className="font-heading text-2xl text-foreground mb-2">Message Sent</h3>
                  <p className="text-muted-foreground text-sm font-light">We'll be in touch shortly.</p>
                  <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", message: "", type: "general" }); }} className="mt-6 px-6 py-2 text-sm uppercase tracking-wider border border-gold text-gold hover:bg-primary hover:text-primary-foreground transition-all">
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-card border border-border p-8 rounded space-y-4">
                  <h3 className="font-heading text-xl text-foreground mb-2">Send a Message</h3>
                  <input required placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
                  <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} />
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className={inputClass}>
                    <option value="general">General Inquiry</option>
                    <option value="reservation">Reservation Inquiry</option>
                    <option value="private">Private Event</option>
                    <option value="feedback">Feedback</option>
                  </select>
                  <textarea required rows={5} placeholder="Your message..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={inputClass + " resize-none"} />
                  <button type="submit" className="w-full py-3 text-sm uppercase tracking-widest gradient-gold text-primary-foreground gold-glow transition-all hover:opacity-90">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
      <ReservationModal open={reserveOpen} onClose={() => setReserveOpen(false)} />
    </div>
  );
};

export default ContactPage;
