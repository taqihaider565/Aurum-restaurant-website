import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReservationModal from "@/components/ReservationModal";
import WhatsAppButton from "@/components/WhatsAppButton";

const categories = ["Starters", "Mains", "Desserts", "Wine Pairings"] as const;

const menuData: Record<string, { name: string; desc: string; price: string }[]> = {
  Starters: [
    { name: "Tuna Tartare", desc: "Avocado mousse, sesame tuile, yuzu dressing", price: "$24" },
    { name: "Burrata Caprese", desc: "Heirloom tomatoes, aged balsamic, basil oil", price: "$22" },
    { name: "Pan-Seared Foie Gras", desc: "Caramelized fig, brioche, balsamic reduction", price: "$38" },
    { name: "French Onion Soup", desc: "Gruyère crouton, slow-caramelized onions, thyme", price: "$18" },
    { name: "Oysters Rockefeller", desc: "Spinach, Pernod cream, parmesan gratin", price: "$32" },
  ],
  Mains: [
    { name: "Wagyu Beef Tenderloin", desc: "Truffle pomme purée, bone marrow, red wine jus", price: "$72" },
    { name: "Lobster Thermidor", desc: "Cognac cream, gruyère gratin, seasonal vegetables", price: "$65" },
    { name: "Rack of Lamb", desc: "Herb crust, ratatouille, rosemary jus", price: "$58" },
    { name: "Pan-Roasted Sea Bass", desc: "Saffron risotto, fennel, citrus beurre blanc", price: "$52" },
    { name: "Black Truffle Risotto", desc: "Arborio rice, parmesan velouté, Périgord truffle", price: "$48" },
  ],
  Desserts: [
    { name: "Valrhona Chocolate Soufflé", desc: "Grand Marnier crème anglaise", price: "$18" },
    { name: "Crème Brûlée", desc: "Tahitian vanilla bean, caramelized sugar", price: "$15" },
    { name: "Tarte Tatin", desc: "Caramelized apple, calvados cream, vanilla ice cream", price: "$16" },
    { name: "Cheese Selection", desc: "Artisanal cheeses, quince paste, crackers", price: "$22" },
  ],
  "Wine Pairings": [
    { name: "Sommelier's Selection", desc: "Five-glass pairing curated to your tasting menu", price: "$85" },
    { name: "Champagne Pairing", desc: "Dom Pérignon, Krug, or Ruinart with each course", price: "$120" },
    { name: "Old World Reds", desc: "Burgundy, Barolo, and Rioja flight", price: "$55" },
    { name: "New World Whites", desc: "Napa Chardonnay, Marlborough Sauvignon Blanc, Clare Riesling", price: "$45" },
  ],
};

const MenuPage = () => {
  const [active, setActive] = useState<string>("Starters");
  const [reserveOpen, setReserveOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Navbar onReserve={() => setReserveOpen(true)} />

      <section className="pt-28 pb-24">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <p className="text-sm uppercase tracking-[0.3em] text-gold mb-2">Our Offerings</p>
            <h1 className="font-heading text-4xl md:text-6xl text-foreground">The Menu</h1>
            <div className="divider-gold mt-6" />
          </motion.div>

          {/* Category tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 text-sm uppercase tracking-wider transition-all duration-300 border ${
                  active === cat
                    ? "border-gold text-gold"
                    : "border-border text-muted-foreground hover:text-gold hover:border-gold/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Items */}
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-3xl mx-auto space-y-0"
          >
            {menuData[active].map((item, i) => (
              <div
                key={item.name}
                className="flex items-start justify-between py-6 border-b border-border/50 group hover:border-gold/30 transition-colors"
              >
                <div className="flex-1 pr-4">
                  <h3 className="font-heading text-lg text-foreground group-hover:text-gold transition-colors">{item.name}</h3>
                  <p className="text-sm text-muted-foreground font-light mt-1">{item.desc}</p>
                </div>
                <span className="text-gold font-heading text-lg whitespace-nowrap">{item.price}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
      <ReservationModal open={reserveOpen} onClose={() => setReserveOpen(false)} />
    </div>
  );
};

export default MenuPage;
