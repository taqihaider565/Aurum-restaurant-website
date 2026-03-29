import { Instagram, Facebook, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(""); }
  };

  return (
    <footer className="bg-charcoal border-t border-border py-16">
      <div className="container mx-auto px-4 grid md:grid-cols-3 gap-12">
        <div>
          <h3 className="font-heading text-2xl text-gold tracking-widest mb-4">AURUM</h3>
          <p className="text-muted-foreground text-sm font-light leading-relaxed">
            A sanctuary for those who appreciate the art of fine dining. Every detail crafted with intention.
          </p>
          <div className="flex gap-4 mt-6">
            <a href="#" className="text-muted-foreground hover:text-gold transition-colors"><Instagram size={18} /></a>
            <a href="#" className="text-muted-foreground hover:text-gold transition-colors"><Facebook size={18} /></a>
            <a href="mailto:hello@aurum.com" className="text-muted-foreground hover:text-gold transition-colors"><Mail size={18} /></a>
          </div>
        </div>

        <div>
          <h4 className="font-heading text-lg text-foreground mb-4">Hours & Location</h4>
          <div className="text-sm text-muted-foreground font-light space-y-1">
            <p>Tue – Thu: 5:30 PM – 10:00 PM</p>
            <p>Fri – Sat: 5:30 PM – 11:00 PM</p>
            <p>Sun: 5:00 PM – 9:30 PM</p>
            <p className="mt-3">42 Goldfinch Lane, Manhattan, NY 10012</p>
            <p>+1 (212) 555-0147</p>
          </div>
        </div>

        <div>
          <h4 className="font-heading text-lg text-foreground mb-4">Newsletter</h4>
          <p className="text-sm text-muted-foreground font-light mb-4">
            Exclusive invitations and seasonal menu previews.
          </p>
          {subscribed ? (
            <p className="text-gold text-sm">Thank you for subscribing.</p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 bg-input border border-border px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
              />
              <button type="submit" className="px-4 py-2 text-sm uppercase tracking-wider gradient-gold text-primary-foreground hover:opacity-90 transition-opacity">
                Join
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-border">
        <div className="flex flex-col md:flex-row items-center justify-between text-xs text-muted-foreground gap-4">
          <p>&copy; 2026 Aurum. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/" className="hover:text-gold transition-colors">Home</Link>
            <Link to="/menu" className="hover:text-gold transition-colors">Menu</Link>
            <Link to="/events" className="hover:text-gold transition-colors">Events</Link>
            <Link to="/contact" className="hover:text-gold transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
