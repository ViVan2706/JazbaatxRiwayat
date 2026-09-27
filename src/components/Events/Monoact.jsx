import { motion } from "framer-motion";
import { ExternalLink, Drama } from "lucide-react";
import { FORM_LINKS, REGISTRATION_STATUS } from "../../config/forms";

const Monoact = () => {
  return (
    <section id="monoact" className="py-24 relative z-10 overflow-hidden bg-obsidian-900">
      
      {/* Spotlight Effect Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full bg-[conic-gradient(from_180deg_at_50%_0%,rgba(255,255,255,0)_0deg,rgba(255,255,255,0.05)_160deg,rgba(255,255,255,0.1)_180deg,rgba(255,255,255,0.05)_200deg,rgba(255,255,255,0)_360deg)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="mb-8 p-4 rounded-full bg-white/5 border border-white/10"
          >
            <Drama className="w-12 h-12 text-white/80" />
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl font-display font-black text-white mb-4 uppercase tracking-widest drop-shadow-2xl text-center"
          >
            Monoact Competition
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-400 text-sm sm:text-base md:text-xl font-light uppercase tracking-[0.15em] md:tracking-[0.3em] mb-4 px-4 md:px-0"
          >
            One Actor. One Stage. Infinite Emotions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col items-center justify-center gap-2 mb-12"
          >
            <p className="text-white text-lg font-bold tracking-widest uppercase">
              9th October, 10:00 AM
            </p>
            <span className="bg-crimson-900/50 text-crimson-300 px-4 py-1 rounded-full text-sm font-bold tracking-widest uppercase border border-crimson-500/50">
              Reg. Deadline: 5th Oct
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
            className="w-full max-w-3xl glass-card rounded-2xl p-6 md:p-12 border-t-2 border-t-white/20 shadow-2xl relative"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left mb-10">
              <div>
                <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-4 border-b border-white/10 pb-2">Judging Parameters</h4>
                <ul className="space-y-3">
                  <li className="text-gray-300 text-sm font-light">Voice Modulation & Clarity</li>
                  <li className="text-gray-300 text-sm font-light">Character Depth & Emotion</li>
                  <li className="text-gray-300 text-sm font-light">Body Language & Expressions</li>
                  <li className="text-gray-300 text-sm font-light">Stage Utilization</li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-4 border-b border-white/10 pb-2">Guidelines</h4>
                <ul className="space-y-3">
                  <li className="text-gray-300 text-sm font-light">Time Limit: 3 - 5 Minutes</li>
                  <li className="text-gray-300 text-sm font-light">Minimal props permitted</li>
                  <li className="text-gray-300 text-sm font-light">Original scripts receive bonus points</li>
                  <li className="text-gray-300 text-sm font-light">Language: Hindi or English</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-center">
              <a 
                href={REGISTRATION_STATUS.isOpen ? FORM_LINKS.monoact : "#"}
                target={REGISTRATION_STATUS.isOpen ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 md:px-10 md:py-5 font-bold uppercase tracking-widest rounded-full transition-all text-sm md:text-base ${
                  REGISTRATION_STATUS.isOpen 
                    ? "bg-white text-obsidian-900 hover:bg-gray-200 shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:scale-105" 
                    : "bg-gray-700 text-gray-400 cursor-not-allowed"
                }`}
              >
                {REGISTRATION_STATUS.isOpen ? (
                  <>Register for Monoact Competition <ExternalLink className="w-5 h-5" /></>
                ) : (
                  REGISTRATION_STATUS.message
                )}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Monoact;
