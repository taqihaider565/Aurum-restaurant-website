import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
}

const ReservationModal = ({ open, onClose }: Props) => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", date: "", time: "", guests: "2" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", date: "", time: "", guests: "2" }); }, 300);
  };

  const inputClass = "w-full bg-input border border-border px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-card border border-border w-full max-w-md p-8 rounded relative"
          >
            <button onClick={handleClose} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors">
              <X size={20} />
            </button>

            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full border-2 border-gold flex items-center justify-center">
                  <Check className="text-gold" size={32} />
                </div>
                <h3 className="font-heading text-2xl text-foreground mb-2">Reservation Confirmed</h3>
                <p className="text-muted-foreground text-sm font-light">We look forward to welcoming you, {form.name.split(" ")[0] || "Guest"}.</p>
                <button onClick={handleClose} className="mt-6 px-6 py-2 text-sm uppercase tracking-wider border border-gold text-gold hover:bg-primary hover:text-primary-foreground transition-all">
                  Close
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-heading text-2xl text-foreground mb-1">Reserve a Table</h3>
                <p className="text-muted-foreground text-sm font-light mb-6">Join us for an unforgettable evening.</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <input required placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
                  <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} />
                  <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputClass} />
                  <div className="grid grid-cols-2 gap-4">
                    <input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className={inputClass} />
                    <input required type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className={inputClass} />
                  </div>
                  <select value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} className={inputClass}>
                    {[1,2,3,4,5,6,7,8].map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                    ))}
                  </select>
                  <button type="submit" className="w-full py-3 text-sm uppercase tracking-widest gradient-gold text-primary-foreground gold-glow transition-all hover:opacity-90">
                    Confirm Reservation
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ReservationModal;
