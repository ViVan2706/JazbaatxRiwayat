import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronLeft, ExternalLink, Sparkles, Mic2 } from "lucide-react";
import { FORM_LINKS, REGISTRATION_STATUS } from "../../config/forms";

const GotTalentPage = () => {
  return (
    <main className="relative min-h-screen bg-black overflow-hidden pt-24 pb-32">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Stage Footlights */}
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-gold-500/20 to-transparent mix-blend-screen" />
        <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[120%] h-64 bg-gold-500/30 blur-[100px] rounded-full" />
        
        {/* Soundwave Graphics (Subtle CSS representation) */}
        <div className="absolute top-1/3 left-0 w-full h-64 flex items-center justify-around opacity-10">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="w-2 md:w-6 bg-gold-500 rounded-full"
              initial={{ height: "20%" }}
              animate={{ height: ["20%", "100%", "20%"] }}
              transition={{
                duration: 1 + Math.random() * 1.5,
                repeat: Infinity,
                delay: Math.random(),
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 mb-8">
        <Link to="/events/filmy-night" className="inline-flex items-center gap-2 text-gold-500/70 hover:text-gold-400 transition-colors uppercase tracking-widest text-sm font-bold">
          <ChevronLeft className="w-5 h-5" /> Back to Filmy Night
        </Link>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8 inline-flex items-center justify-center p-6 rounded-full bg-gold-500/10 border border-gold-500/30 shadow-[0_0_50px_rgba(234,179,8,0.2)] text-gold-400"
        >
          <Mic2 className="w-12 h-12" />
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-7xl font-display font-black text-white mb-2 uppercase tracking-tighter"
        >
          IIIT's <br className="sm:hidden" /><span className="text-gold-500 drop-shadow-[0_0_15px_rgba(234,179,8,0.4)]">Got Talent</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col items-center justify-center gap-2 mb-8"
        >
          <p className="text-gold-400 text-base md:text-lg font-bold tracking-widest uppercase">
            8th October, 6:00 PM
          </p>
          <span className="bg-crimson-900/50 text-crimson-300 px-4 py-1 rounded-full text-sm font-bold tracking-widest uppercase border border-crimson-500/50">
            Reg. Deadline: 5th Oct
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base md:text-xl text-gray-300 font-light mb-10 md:mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Singing, dancing, acting, stand-up comedy, beatboxing, or a bizarre hidden talent—if it belongs on a stage, we want to see it. Take the mic and own the spotlight.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="glass-card bg-black/60 border border-gold-500/30 rounded-2xl p-6 md:p-12 text-left mb-12 shadow-[0_0_30px_rgba(234,179,8,0.1)]"
        >
          <h3 className="text-gold-500 font-bold uppercase tracking-widest text-sm mb-6 border-b border-gold-500/20 pb-4">Performance Rules & Eligibility</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-4 text-gray-300">
              <Sparkles className="w-6 h-6 text-gold-500 shrink-0" />
              <span>Both solo and group performances are welcome.</span>
            </li>
            <li className="flex items-start gap-4 text-gray-300">
              <Sparkles className="w-6 h-6 text-gold-500 shrink-0" />
              <span>Strict maximum duration: 5 minutes per act.</span>
            </li>
            <li className="flex items-start gap-4 text-gray-300">
              <Sparkles className="w-6 h-6 text-gold-500 shrink-0" />
              <span>Props and backing tracks are permitted (must be submitted in advance).</span>
            </li>
            <li className="flex items-start gap-4 text-gray-300">
              <Sparkles className="w-6 h-6 text-gold-500 shrink-0" />
              <span>The "Golden Buzzer" guarantees direct entry to the finale.</span>
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <a 
            href={REGISTRATION_STATUS.isOpen ? FORM_LINKS.talent : "#"}
            target={REGISTRATION_STATUS.isOpen ? "_blank" : "_self"}
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-3 px-8 py-4 md:px-12 md:py-5 text-sm md:text-base font-bold uppercase tracking-widest rounded-full transition-all ${
              REGISTRATION_STATUS.isOpen 
                ? "bg-gradient-to-r from-gold-400 to-gold-600 text-black hover:scale-105 shadow-[0_0_40px_rgba(234,179,8,0.4)]" 
                : "bg-gray-800 text-gray-500 cursor-not-allowed"
            }`}
          >
            {REGISTRATION_STATUS.isOpen ? (
              <>Hit The Golden Buzzer <ExternalLink className="w-4 h-4 md:w-5 md:h-5" /></>
            ) : (
              REGISTRATION_STATUS.message
            )}
          </a>
        </motion.div>
      </div>
    </main>
  );
};

export default GotTalentPage;
