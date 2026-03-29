import { motion } from "framer-motion";
import heroBg from "@/assets/hero-dining.jpg";

const Hero = ({ onReserve }: { onReserve: () => void }) => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-background/70" />

      <div className="relative z-10 text-center px-4 max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-sm uppercase tracking-[0.3em] text-gold mb-4 font-body"
        >
          Fine Dining &middot; Est. 2018
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-heading text-4xl md:text-6xl lg:text-7xl font-medium text-foreground leading-tight gold-text-glow"
        >
          An Elevated
          <br />
          <span className="italic text-gold">Culinary Experience</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="divider-gold my-8"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-foreground/60 font-light max-w-lg mx-auto mb-8"
        >
          Where every dish tells a story of passion, precision, and the finest
          ingredients sourced from around the world.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          whileHover={{ scale: 1.05 }}
          onClick={onReserve}
          className="px-8 py-3.5 uppercase text-sm tracking-widest font-medium gradient-gold text-primary-foreground gold-glow transition-all duration-300"
        >
          Reserve a Table
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;
