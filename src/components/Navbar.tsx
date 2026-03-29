import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Menu", path: "/menu" },
  { label: "Events", path: "/events" },
  { label: "Contact", path: "/contact" },
];

const Navbar = ({ onReserve }: { onReserve: () => void }) => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4 lg:px-8">
        <Link to="/" className="font-heading text-2xl tracking-widest text-gold">
          AURUM
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              className={`text-sm tracking-wider uppercase font-light transition-colors duration-300 ${
                location.pathname === l.path ? "text-gold" : "text-foreground/70 hover:text-gold"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <button
            onClick={onReserve}
            className="ml-4 px-5 py-2 text-sm uppercase tracking-wider border border-gold text-gold hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            Reserve
          </button>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="flex flex-col items-center gap-4 py-6">
              {navLinks.map((l) => (
                <Link
                  key={l.path}
                  to={l.path}
                  onClick={() => setOpen(false)}
                  className="text-sm tracking-wider uppercase text-foreground/70 hover:text-gold transition-colors"
                >
                  {l.label}
                </Link>
              ))}
              <button
                onClick={() => { setOpen(false); onReserve(); }}
                className="px-5 py-2 text-sm uppercase tracking-wider border border-gold text-gold hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                Reserve
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
