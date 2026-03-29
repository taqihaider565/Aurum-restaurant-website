import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const reviews = [
  { name: "Isabella M.", text: "An unforgettable evening. The Wagyu was cooked to absolute perfection, and the ambiance was divine.", rating: 5 },
  { name: "James L.", text: "Every course was a masterpiece. The sommelier's wine pairing elevated the entire experience.", rating: 5 },
  { name: "Catherine D.", text: "The most exquisite dining experience in the city. We will be returning for every special occasion.", rating: 5 },
];

const Testimonials = () => {
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx((i) => (i === 0 ? reviews.length - 1 : i - 1));
  const next = () => setIdx((i) => (i === reviews.length - 1 ? 0 : i + 1));
  const r = reviews[idx];

  return (
    <section className="py-24 bg-charcoal">
      <div className="container mx-auto px-4 max-w-2xl text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-gold mb-2">Testimonials</p>
        <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-12">What Our Guests Say</h2>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="bg-card border border-border p-8 md:p-12 rounded"
            >
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="text-foreground/80 italic font-light text-lg leading-relaxed mb-6">"{r.text}"</p>
              <p className="text-gold tracking-wider text-sm uppercase">{r.name}</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-8">
            <button onClick={prev} className="p-2 border border-border text-foreground/50 hover:text-gold hover:border-gold transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button onClick={next} className="p-2 border border-border text-foreground/50 hover:text-gold hover:border-gold transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
