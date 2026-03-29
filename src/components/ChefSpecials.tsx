import { motion } from "framer-motion";

const specials = [
  { name: "Pan-Seared Foie Gras", desc: "Caramelized fig, brioche toast, aged balsamic reduction", price: "$38", img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80" },
  { name: "Wagyu Beef Tenderloin", desc: "Truffle pomme purée, roasted bone marrow, red wine jus", price: "$72", img: "https://images.unsplash.com/photo-1558030006-450675393462?w=600&q=80" },
  { name: "Lobster Thermidor", desc: "Cognac cream, gruyère gratin, seasonal vegetables", price: "$65", img: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&q=80" },
  { name: "Black Truffle Risotto", desc: "Arborio rice, parmesan velouté, shaved Périgord truffle", price: "$48", img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=80" },
];

const ChefSpecials = () => (
  <section className="py-24 gradient-dark">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-sm uppercase tracking-[0.3em] text-gold mb-2">From Our Kitchen</p>
        <h2 className="font-heading text-3xl md:text-5xl text-foreground">Chef's Specials</h2>
        <div className="divider-gold mt-6" />
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {specials.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="group bg-card border border-border rounded overflow-hidden hover:border-gold/40 transition-all duration-500"
          >
            <div className="overflow-hidden h-48">
              <img
                src={item.img}
                alt={item.name}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-heading text-lg text-foreground">{item.name}</h3>
                <span className="text-gold font-heading text-lg">{item.price}</span>
              </div>
              <p className="text-sm text-muted-foreground font-light leading-relaxed">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ChefSpecials;
