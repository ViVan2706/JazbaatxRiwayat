import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Drama, Star, Trophy, Phone, AlertTriangle } from "lucide-react";
import { FORM_LINKS, REGISTRATION_STATUS } from "../../config/forms";

const MonoactCarousel = () => {
  const images = [
    "/Monoact/Monoact1.jpeg",
    "/Monoact/Monoact2.jpeg",
    "/Monoact/Monoact3.jpeg",
  ];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const getIndex = (offset) => {
    return (currentIndex + offset + images.length) % images.length;
  };

  return (
    <div className="relative w-full max-w-md aspect-[3/4] flex items-center justify-center overflow-hidden mx-auto">
      {images.map((img, idx) => {
        let position = "hidden";
        if (idx === currentIndex) position = "active";
        else if (idx === getIndex(1)) position = "right";
        else if (idx === getIndex(-1)) position = "left";

        const zIndex = position === "active" ? 30 : 20;
        const scale = position === "active" ? 1 : 0.85;
        const x = position === "active" ? "0%" : position === "right" ? "35%" : "-35%";
        const opacity = position === "active" ? 1 : 0.6;

        return (
          <motion.div
            key={idx}
            className="absolute w-[85%] aspect-[3/4] rounded-2xl overflow-hidden glass-card p-1.5 shadow-[0_0_30px_rgba(59,130,246,0.15)]"
            initial={false}
            animate={{ scale, x, opacity, zIndex }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="relative w-full h-full rounded-xl overflow-hidden bg-obsidian-900">
              <img
                src={img}
                alt={`Monoact Image ${idx + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/20 rounded-xl" />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

const Monoact = () => {
  return (
    <section id="monoact" className="py-24 relative z-10 min-h-screen flex items-center bg-obsidian-900 overflow-hidden">
      {/* Dynamic CSS Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Core dark gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-obsidian-900 to-obsidian-900" />
        
        {/* CSS Curtain Folds */}
        <div 
          className="absolute inset-0 opacity-50 mix-blend-multiply" 
          style={{
            backgroundImage: "repeating-linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.7) 3%, rgba(0,0,0,0.9) 5%, rgba(0,0,0,0.7) 7%, rgba(0,0,0,0) 10%)"
          }} 
        />
        <div 
          className="absolute inset-0 opacity-40 mix-blend-overlay" 
          style={{
            backgroundImage: "repeating-linear-gradient(to right, rgba(96,165,250,0) 0%, rgba(96,165,250,0.4) 3%, rgba(96,165,250,0.6) 5%, rgba(96,165,250,0.4) 7%, rgba(96,165,250,0) 10%)"
          }} 
        />
        
        {/* Theatrical spotlights */}
        <div className="absolute top-0 left-[20%] w-[40rem] h-[60rem] bg-blue-600/10 blur-[120px] -rotate-12 transform origin-top" />
        <div className="absolute top-0 right-[20%] w-[40rem] h-[60rem] bg-indigo-600/10 blur-[120px] rotate-12 transform origin-top" />
        
        {/* Center ambient glow */}
        <div className="absolute top-[40%] left-1/2 -translate-x-1/2 w-full max-w-3xl h-[20rem] bg-blue-500/10 blur-[100px] rounded-[100%]" />
        
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900 via-transparent to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full flex flex-col md:flex-row items-center gap-12 text-left mt-8">
        {/* Left Column */}
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-6 inline-flex items-center justify-center p-6 rounded-full bg-blue-500/10 border border-blue-500/30 shadow-[0_0_50px_rgba(59,130,246,0.2)] text-blue-400"
            >
              <Drama className="w-12 h-12" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-7xl font-display font-black text-white mb-2 uppercase tracking-tighter text-center md:text-left drop-shadow-2xl"
            >
              Antarang
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="text-2xl md:text-4xl text-blue-400 font-light tracking-widest mb-6 uppercase"
            >
              Monoact Competition
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="flex justify-center md:justify-start mb-8 w-full"
          >
            <div className="inline-flex items-center gap-4 px-6 py-3 md:px-8 md:py-4 rounded-2xl bg-gradient-to-r from-yellow-500/20 to-gold-600/20 border-2 border-gold-400 shadow-[0_0_40px_rgba(234,179,8,0.4)]">
              <Trophy className="w-8 h-8 md:w-10 md:h-10 text-gold-400" />
              <span className="text-gold-200 font-black tracking-widest uppercase text-xl md:text-3xl drop-shadow-md">Prizes Worth 6k-8k</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-8 w-full"
          >
            <p className="text-blue-400 text-sm md:text-base font-bold tracking-widest uppercase">
              9th October, 10:00 AM
            </p>
            <span className="bg-crimson-900/50 text-crimson-300 px-3 py-1 rounded-full text-xs md:text-sm font-bold tracking-widest uppercase border border-crimson-500/50">
              Reg. Deadline: 7th Oct 2026
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-300 text-base md:text-lg font-light leading-relaxed mb-8 max-w-xl text-center md:text-left"
          >
            One Actor. One Stage. Infinite Emotions. A one-man/woman show where a single actor brings an entire story to life. Master the art of theatrical expression, voice modulation, and intense character depth to captivate the audience with your dramatic masterpiece.
          </motion.p>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="glass-card bg-blue-900/20 border border-blue-500/30 rounded-2xl p-6 shadow-[0_0_30px_rgba(59,130,246,0.15)] flex flex-col h-full"
            >
              <h3 className="text-blue-300 font-bold uppercase tracking-widest text-sm mb-4 border-b border-blue-500/20 pb-2 flex items-center gap-2">
                <Star className="w-4 h-4" /> Judging Criteria
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-gray-300 text-sm md:text-base">
                  <span className="text-blue-500 font-bold">•</span>
                  <span>Voice Modulation</span>
                </li>
                <li className="flex items-start gap-3 text-gray-300 text-sm md:text-base">
                  <span className="text-blue-500 font-bold">•</span>
                  <span>Depth of Character</span>
                </li>
                <li className="flex items-start gap-3 text-gray-300 text-sm md:text-base">
                  <span className="text-blue-500 font-bold">•</span>
                  <span>Storyline & Flow of Expression</span>
                </li>
                <li className="flex items-start gap-3 text-gray-300 text-sm md:text-base">
                  <span className="text-blue-500 font-bold">•</span>
                  <span>Acting Skills</span>
                </li>
                <li className="flex items-start gap-3 text-gray-300 text-sm md:text-base">
                  <span className="text-blue-500 font-bold">•</span>
                  <span>Overall Impression</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="glass-card bg-blue-900/20 border border-blue-500/30 rounded-2xl p-6 shadow-[0_0_30px_rgba(59,130,246,0.15)] flex flex-col h-full"
            >
              <h3 className="text-blue-300 font-bold uppercase tracking-widest text-sm mb-4 border-b border-blue-500/20 pb-2 flex items-center gap-2">
                <Drama className="w-4 h-4" /> Rules
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-gray-300 text-sm md:text-base">
                  <span className="text-blue-500 font-bold">•</span>
                  <span>Max time limit: 6 mins (Min age: 12 yrs)</span>
                </li>
                <li className="flex items-start gap-3 text-gray-300 text-sm md:text-base">
                  <span className="text-blue-500 font-bold">•</span>
                  <span>Language: Hindi or English</span>
                </li>
                <li className="flex items-start gap-3 text-gray-300 text-sm md:text-base">
                  <span className="text-blue-500 font-bold">•</span>
                  <span>Props & Audio allowed (inform prior, max 1 tech)</span>
                </li>
                <li className="flex items-start gap-3 text-gray-300 text-sm md:text-base">
                  <span className="text-blue-500 font-bold">•</span>
                  <span>No fire/water/smoke or vulgarity</span>
                </li>
                <li className="flex items-start gap-3 text-gray-300 text-sm md:text-base">
                  <span className="text-blue-500 font-bold">•</span>
                  <span>Judges' decision is final</span>
                </li>
              </ul>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="w-full mt-2 mb-10 p-4 rounded-xl bg-blue-900/40 border border-blue-500/50 flex items-start gap-3 shadow-[0_0_15px_rgba(59,130,246,0.15)]"
          >
            <Star className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
            <p className="text-blue-200 text-sm md:text-base font-bold">
              Outside participants are welcome! A mandatory Riwayat pass must be bought by external college students to participate.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <a
              href={REGISTRATION_STATUS.isOpen ? FORM_LINKS.monoact : "#"}
              target={REGISTRATION_STATUS.isOpen ? "_blank" : "_self"}
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-3 px-8 py-4 md:px-12 md:py-5 text-sm md:text-base font-bold uppercase tracking-widest rounded-full transition-all ${REGISTRATION_STATUS.isOpen
                  ? "bg-gradient-to-r from-blue-500 to-blue-700 text-white hover:scale-105 shadow-[0_0_40px_rgba(59,130,246,0.4)]"
                  : "bg-gray-800 text-gray-500 cursor-not-allowed"
                }`}
            >
              {REGISTRATION_STATUS.isOpen ? (
                <>Register Now <ExternalLink className="w-4 h-4 md:w-5 md:h-5" /></>
              ) : (
                REGISTRATION_STATUS.message
              )}
            </a>
          </motion.div>
        </div>

        {/* Right Column (Carousel & Contacts) */}
        <div className="w-full md:w-1/2 flex flex-col items-center mt-12 md:mt-0 gap-10">
          <div className="w-full flex justify-center">
            <MonoactCarousel />
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="glass-card bg-blue-900/20 border border-blue-500/20 rounded-2xl p-6 shadow-[0_0_20px_rgba(59,130,246,0.1)] w-full max-w-sm"
          >
            <h3 className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-4 flex items-center gap-2">
              <Phone className="w-4 h-4" /> Event Contacts
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-gray-300 text-sm md:text-base">
                <span className="font-medium">Ashmi Patidar</span>
                <a href="tel:7024274455" className="text-blue-300 hover:text-blue-200 font-bold">7024274455</a>
              </div>
              <div className="flex justify-between items-center text-gray-300 text-sm md:text-base">
                <span className="font-medium">Sovran Raj</span>
                <a href="tel:9193477564" className="text-blue-300 hover:text-blue-200 font-bold">9193477564</a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Monoact;
