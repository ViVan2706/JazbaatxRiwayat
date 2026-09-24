import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronLeft, ExternalLink, Clapperboard, Glasses, Film } from "lucide-react";
import { FORM_LINKS, REGISTRATION_STATUS } from "../../config/forms";

const BollywoodCosplayPage = () => {
  return (
    <main className="relative min-h-screen bg-pink-950 overflow-hidden pt-24 pb-32">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />
        
        {/* Neon Glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-fuchsia-600/30 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/30 blur-[120px] rounded-full mix-blend-screen" />

        {/* Scattered Masala Movie Props */}
        <Glasses className="absolute top-[20%] right-[10%] w-32 h-32 text-pink-500/10 -rotate-12" />
        <Clapperboard className="absolute bottom-[20%] left-[10%] w-40 h-40 text-cyan-500/10 rotate-12" />
        <Film className="absolute top-[60%] right-[30%] w-24 h-24 text-yellow-500/10 rotate-45" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 mb-8">
        <Link to="/events/filmy-night" className="inline-flex items-center gap-2 text-pink-300 hover:text-white transition-colors uppercase tracking-widest text-sm font-bold">
          <ChevronLeft className="w-5 h-5" /> Back to Filmy Night
        </Link>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        
        {/* Content */}
        <div className="w-full md:w-1/2">
          <motion.h1 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-7xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-fuchsia-300 to-cyan-400 mb-2 drop-shadow-[0_0_15px_rgba(236,72,153,0.5)] tracking-tighter uppercase"
          >
            Bollywood Cosplay
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex flex-wrap items-center gap-4 mb-6"
          >
            <p className="text-cyan-300 text-base md:text-lg font-bold tracking-widest uppercase drop-shadow-md">
              8th October, 6:00 PM
            </p>
            <span className="bg-pink-900/60 text-pink-200 px-3 py-1 rounded-full text-[10px] md:text-xs font-bold tracking-widest uppercase border border-pink-500/50">
              Reg. Deadline: 5th Oct
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base md:text-xl text-pink-100 font-light mb-8 leading-relaxed"
          >
            Step into the shoes of iconic Bollywood characters. From Mogambo to Poo, Gabbar to Babu Rao—bring the drama, the dialogue, and the attitude.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="glass-card bg-pink-900/40 border border-pink-500/30 rounded-2xl p-6 md:p-8 mb-10 shadow-[0_0_30px_rgba(236,72,153,0.15)]"
          >
            <h3 className="text-pink-300 font-bold uppercase tracking-widest text-sm mb-4 border-b border-pink-500/20 pb-2">Judging Criteria</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-pink-100/80">
                <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                Character Fidelity & Costume Accuracy
              </li>
              <li className="flex items-center gap-3 text-pink-100/80">
                <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                1-Minute Dialogue Delivery Round
              </li>
              <li className="flex items-center gap-3 text-pink-100/80">
                <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                Stage Presence & Attitude
              </li>
              <li className="flex items-center gap-3 text-pink-100/80">
                <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                Solo Entries Only
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <a 
              href={REGISTRATION_STATUS.isOpen ? FORM_LINKS.cosplay : "#"}
              target={REGISTRATION_STATUS.isOpen ? "_blank" : "_self"}
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-3 px-8 py-3.5 md:px-10 md:py-4 text-sm md:text-base font-bold uppercase tracking-widest rounded-full transition-all ${
                REGISTRATION_STATUS.isOpen 
                  ? "bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white hover:scale-105 shadow-[0_0_30px_rgba(217,70,239,0.5)] border border-pink-400" 
                  : "bg-gray-800 text-gray-500 cursor-not-allowed"
              }`}
            >
              {REGISTRATION_STATUS.isOpen ? (
                <>Register for Cosplay <ExternalLink className="w-4 h-4 md:w-5 md:h-5" /></>
              ) : (
                REGISTRATION_STATUS.message
              )}
            </a>
          </motion.div>
        </div>

        {/* Polaroid Decorative Elements */}
        <div className="w-full md:w-1/2 flex justify-center relative min-h-[400px]">
          <motion.div
            initial={{ opacity: 0, rotate: -20, scale: 0.8 }}
            animate={{ opacity: 1, rotate: -6, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute top-10 right-10 bg-white p-3 pb-12 shadow-2xl rounded-sm w-48 h-56 z-10"
          >
            <div className="w-full h-full bg-pink-200 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1594122230689-45899d9e6f69?auto=format&fit=crop&q=80&w=400" alt="Cosplay" className="w-full h-full object-cover filter contrast-125 saturate-150" />
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, rotate: 20, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 8, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="absolute top-20 left-10 bg-white p-3 pb-12 shadow-2xl rounded-sm w-56 h-64 z-20"
          >
            <div className="w-full h-full bg-cyan-200 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1621360841013-c76831f1628f?auto=format&fit=crop&q=80&w=400" alt="Retro" className="w-full h-full object-cover filter contrast-125 saturate-150" />
            </div>
          </motion.div>
        </div>

      </div>
    </main>
  );
};

export default BollywoodCosplayPage;
