import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import InteractiveGrid from "./InteractiveGrid";

const Hero = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    const targetDate = new Date("2026-10-08T16:00:00+05:30");

    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Dark Gradient Overlay & Dual Dot-Grid */}
      <div 
        className="absolute inset-0 z-0 bg-obsidian-900 overflow-hidden pointer-events-none"
        style={{
          maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,0.1) 0%, rgba(0,0,0,1) 35%, rgba(0,0,0,1) 65%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,0.1) 0%, rgba(0,0,0,1) 35%, rgba(0,0,0,1) 65%, rgba(0,0,0,0) 100%)'
        }}
      >
        <InteractiveGrid />

        {/* Center Vignette Safeguard for Legibility */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(10,10,10,0.85)_0%,rgba(10,10,10,0.4)_40%,transparent_70%)]" />
        {/* Bottom Fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-obsidian-900" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col items-center text-center">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 md:mb-8 inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full glass-card border-gold-500/30 text-gold-400 text-xs md:text-sm font-medium tracking-widest uppercase"
        >
          <Calendar className="w-4 h-4" />
          The Annual Cultural Fest Collaboration
        </motion.div>

        {/* Replaced Text with Images */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-8 mb-4 md:mb-6 w-full"
        >
          <img
            src="/riwayat.png"
            alt="Riwayat"
            className="w-full max-w-[200px] md:max-w-[350px] object-contain drop-shadow-2xl"
          />
          <span className="text-gold-500 text-3xl md:text-5xl font-display font-black">×</span>
          <img
            src="/jazbaat.png"
            alt="Jazbaat"
            className="w-full max-w-[200px] md:max-w-[350px] object-contain drop-shadow-2xl"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-base md:text-xl text-gray-300 font-light mb-10 max-w-3xl mt-4 px-4 md:px-0"
        >
          A Celebration of Stories, Cinema & Unfiltered Performance by Jazbaat, The Dramatics Society of IIITDM Jabalpur.
        </motion.p>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex gap-3 sm:gap-4 md:gap-8 mb-12"
        >
          {Object.entries(timeLeft).map(([unit, value]) => (
            <div key={unit} className="flex flex-col items-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-24 md:h-24 flex items-center justify-center glass-card rounded-xl text-2xl sm:text-3xl md:text-5xl font-display font-bold text-white shadow-[0_0_15px_rgba(255,255,255,0.05)] border-white/10">
                {value.toString().padStart(2, '0')}
              </div>
              <span className="mt-2 text-[10px] md:text-xs text-gold-500 uppercase tracking-widest">{unit}</span>
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-6 w-full sm:w-auto pb-20 px-4 sm:px-0"
        >
          <button
            onClick={() => navigate("/register")}
            className="group relative px-6 py-3.5 sm:px-8 sm:py-4 text-xs sm:text-base bg-gold-600 text-obsidian-900 font-bold uppercase tracking-widest rounded-full overflow-hidden transition-all hover:scale-105 shadow-[0_0_20px_rgba(234,179,8,0.4)]"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <span className="relative z-10">Register for Events</span>
          </button>
          <button
            onClick={() => navigate("/events")}
            className="px-6 py-3.5 sm:px-8 sm:py-4 text-xs sm:text-base glass-card text-white font-bold uppercase tracking-widest rounded-full transition-all hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] border-white/20"
          >
            Explore The Stages
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
