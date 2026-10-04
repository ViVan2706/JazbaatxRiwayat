import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronLeft, ExternalLink, Clapperboard, Glasses, Film, Trophy, AlertTriangle, Phone } from "lucide-react";
import { FORM_LINKS, REGISTRATION_STATUS } from "../../config/forms";

const CosplayCarousel = () => {
  const images = [
    "/Cosplay/Cosplay1.jpeg",
    "/Cosplay/Cosplay2.jpeg",
    "/Cosplay/Cosplay3.jpeg",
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
    <div className="w-full h-full flex justify-center items-center relative min-h-[400px] perspective-1000">
      {images.map((img, idx) => {
        let position = "hidden";
        if (idx === currentIndex) position = "active";
        else if (idx === getIndex(1)) position = "right";
        else if (idx === getIndex(-1)) position = "left";

        const zIndex = position === "active" ? 30 : 20;
        const scale = position === "active" ? 1.1 : 0.9;

        // 50% covered by central polaroid
        const x = position === "active" ? "0%" : position === "right" ? "60%" : "-60%";
        // slightly angled
        const rotate = position === "active" ? 0 : position === "right" ? 12 : -12;
        const opacity = position === "active" ? 1 : 0.8;

        return (
          <motion.div
            key={idx}
            className="absolute bg-white p-3 pb-14 md:p-4 md:pb-20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-sm w-56 h-64 md:w-72 md:h-80"
            initial={false}
            animate={{ scale, x, y: position === "active" ? "-5%" : "5%", rotate, opacity, zIndex }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <div className="w-full h-full bg-gray-200 overflow-hidden relative">
              <img
                src={img}
                alt={`Cosplay ${idx + 1}`}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${position === "active" ? "filter contrast-125 saturate-150" : "grayscale opacity-80"}`}
              />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

const FilmyCosplayPage = () => {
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

      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">

        {/* Content */}
        <div className="w-full md:w-1/2">
          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-7xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-fuchsia-300 to-cyan-400 mb-2 drop-shadow-[0_0_15px_rgba(236,72,153,0.5)] tracking-tighter uppercase"
          >
            Filmy Cosplay
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-4 px-6 py-3 md:px-8 md:py-4 rounded-2xl bg-gradient-to-r from-yellow-500/20 to-gold-600/20 border-2 border-gold-400 shadow-[0_0_40px_rgba(234,179,8,0.4)] w-fit">
              <Trophy className="w-8 h-8 md:w-10 md:h-10 text-gold-400" />
              <span className="text-gold-200 font-black tracking-widest uppercase text-xl md:text-3xl drop-shadow-md">Prizes Worth 2k-4k</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex flex-wrap items-center gap-4 mb-6"
          >
            <p className="text-cyan-300 text-sm md:text-base font-bold tracking-widest uppercase drop-shadow-md">
              8th October, 6:00 PM
            </p>
            <span className="bg-pink-900/60 text-pink-200 px-3 py-1 rounded-full text-[10px] md:text-xs font-bold tracking-widest uppercase border border-pink-500/50">
              Reg. Deadline: 6th Oct 2026
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base md:text-xl text-pink-100 font-light mb-8 leading-relaxed"
          >
            Enter into the multiverse of characters spanning from movies to anime or anything beyond! From Mogambo to Naruto, Gabbar to Gojo, bring the drama, the dialogue, and the attitude. Perform a dramatic act, an energetic dance, or just a stunning ramp walk to showcase your character. Unleash your creativity and grab the chance to become <span className="text-white font-black bg-pink-500/40 px-2 py-0.5 rounded shadow-[0_0_10px_rgba(236,72,153,0.5)]">Mr. and Ms. Filmy</span>!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="glass-card bg-pink-900/40 border border-pink-500/30 rounded-2xl p-6 md:p-8 mb-10 shadow-[0_0_30px_rgba(236,72,153,0.15)]"
          >
            <h3 className="text-pink-300 font-bold uppercase tracking-widest text-sm mb-4 border-b border-pink-500/20 pb-2">Rules & Regulations</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-pink-100/80 text-sm md:text-base">
                <div className="w-2 h-2 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                Strict Max time limit of 1 min 30 seconds per participant.
              </li>
              <li className="flex items-center gap-3 text-pink-100/80 text-sm md:text-base">
                <div className="w-2 h-2 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                No vulgarity, obscenity, or offensive language allowed.
              </li>
              <li className="flex items-center gap-3 text-pink-100/80 text-sm md:text-base">
                <div className="w-2 h-2 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                Participants must bring their own props and costumes.
              </li>
              <li className="flex items-center gap-3 text-pink-100/80 text-sm md:text-base">
                <div className="w-2 h-2 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                Solo/Group entries are allowed.
              </li>
            </ul>
            <div className="mt-6 p-4 rounded-xl bg-crimson-900/40 border border-crimson-500/50 flex items-start gap-3 shadow-[0_0_15px_rgba(225,29,72,0.15)]">
              <AlertTriangle className="w-5 h-5 text-crimson-400 shrink-0 mt-0.5" />
              <p className="text-crimson-200 text-sm md:text-base font-bold">
                Only internal college students are allowed (No outside participants).
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
          >
            <a
              href={REGISTRATION_STATUS.isOpen ? FORM_LINKS.cosplay : "#"}
              target={REGISTRATION_STATUS.isOpen ? "_blank" : "_self"}
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-3 px-8 py-3.5 md:px-10 md:py-4 text-sm md:text-base font-bold uppercase tracking-widest rounded-full transition-all ${REGISTRATION_STATUS.isOpen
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
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-end lg:pl-16 relative min-h-[400px] gap-12">
          <div className="w-full flex justify-center md:justify-end">
            <CosplayCarousel />
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="glass-card bg-pink-900/20 border border-pink-500/20 rounded-2xl p-6 shadow-[0_0_20px_rgba(236,72,153,0.05)] w-full max-w-sm z-10"
          >
            <h3 className="text-pink-400 font-bold uppercase tracking-widest text-sm mb-4 flex items-center gap-2">
              <Phone className="w-4 h-4" /> Event Contacts
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-pink-100/80 text-sm md:text-base">
                <span className="font-medium">Kyada Nilkanth</span>
                <a href="tel:9484518334" className="text-pink-300 hover:text-pink-200 font-bold">9484518334</a>
              </div>
              <div className="flex justify-between items-center text-pink-100/80 text-sm md:text-base">
                <span className="font-medium">Priti Walunj</span>
                <a href="tel:7507378857" className="text-pink-300 hover:text-pink-200 font-bold">7507378857</a>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </main>
  );
};

export default FilmyCosplayPage;
