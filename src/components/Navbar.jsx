import { useState, useEffect } from "react";
import { Menu, X, Clapperboard } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Events", href: "/events" },
    // { name: "Gallery", href: "/gallery" },
  ];

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-obsidian-900/80 backdrop-blur-md border-b border-white/10 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-row flex-nowrap justify-between items-center w-full">
        {/* Logo */}
        <Link 
          to="/"
          className="flex items-center gap-2 md:gap-3 cursor-pointer group shrink-0"
        >
          <div className="relative shrink-0">
            <Clapperboard className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-gold-500 group-hover:text-gold-400 transition-colors" />
            <div className="absolute inset-0 bg-gold-500/20 blur-lg rounded-full group-hover:bg-gold-500/40 transition-colors" />
          </div>
          <div className="flex items-center">
            <div className="flex flex-col items-center">
              <span className="font-display font-bold text-sm sm:text-base md:text-xl tracking-wider text-white leading-none">RIWAYAT</span>
              <span className="text-[6px] sm:text-[8px] md:text-[9px] text-gray-400 font-light tracking-[0.15em] leading-none mt-1 w-full text-center whitespace-nowrap">THE SANSKRITI OF</span>
              <span className="text-[6px] sm:text-[8px] md:text-[9px] text-gray-400 font-light tracking-[0.15em] leading-none mt-0.5 w-full text-center whitespace-nowrap">IIITDMJ</span>
            </div>
            <span className="text-gold-500 mx-1.5 md:mx-2 font-display font-bold text-sm sm:text-base md:text-xl">×</span>
            <span className="font-display font-bold text-sm sm:text-base md:text-xl tracking-wider text-white leading-none">JAZBAAT</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={`text-sm font-medium tracking-widest uppercase transition-colors ${
                location.pathname === link.href ? "text-gold-500" : "text-gray-300 hover:text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/register"
            className="bg-gold-600 hover:bg-gold-500 text-obsidian-900 font-bold px-6 py-2.5 rounded-full transition-all shadow-[0_0_15px_rgba(234,179,8,0.3)] hover:shadow-[0_0_25px_rgba(234,179,8,0.5)] uppercase tracking-wider text-sm"
          >
            Register Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full bg-obsidian-900/95 backdrop-blur-md border-b border-white/10 z-40 p-4 shadow-xl"
          >
            <div className="grid grid-cols-2 gap-4 mb-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-center py-3 rounded-lg text-lg font-display font-bold transition-colors bg-white/5 ${
                    location.pathname === link.href ? "text-gold-500 bg-gold-500/10" : "text-white hover:text-gold-500 hover:bg-white/10"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <Link 
              to="/register"
              className="block w-full text-center bg-gold-600 text-obsidian-900 font-bold px-8 py-3 rounded-lg text-lg uppercase tracking-wider shadow-[0_0_15px_rgba(234,179,8,0.3)]"
            >
              Register Now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
