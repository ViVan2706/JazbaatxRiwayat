import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronLeft, ExternalLink, Sparkles, Mic2, Trophy, AlertTriangle, Phone } from "lucide-react";
import { FORM_LINKS, REGISTRATION_STATUS } from "../../config/forms";

const TalentCarousel = () => {
  const images = [
    "/Talent/Talent1.jpeg",
    "/Talent/Talent2.jpeg",
    "/Talent/Talent3.jpeg",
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
    <div className="relative w-full aspect-[3/2] flex items-center justify-center overflow-hidden">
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
            className="absolute w-[85%] aspect-[3/2] rounded-2xl overflow-hidden glass-card p-1.5 shadow-[0_0_30px_rgba(234,179,8,0.15)]"
            initial={false}
            animate={{ scale, x, opacity, zIndex }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <img
              src={img}
              alt={`Talent ${idx + 1}`}
              className={`w-full h-full object-cover rounded-xl transition-all duration-700 ${position === "active" ? "grayscale-0" : "grayscale"}`}
            />
            {position !== "active" && (
              <div className="absolute inset-0 bg-black/50 mix-blend-multiply rounded-xl pointer-events-none" />
            )}
          </motion.div>
        );
      })}
    </div>
  );
};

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

      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12 text-left">
        {/* Left Column */}
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-6 inline-flex items-center justify-center p-6 rounded-full bg-gold-500/10 border border-gold-500/30 shadow-[0_0_50px_rgba(234,179,8,0.2)] text-gold-400"
            >
              <Mic2 className="w-12 h-12" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-7xl font-display font-black text-white mb-6 uppercase tracking-tighter text-center md:text-left"
            >
              IIIT's <br className="sm:hidden" /><span className="text-gold-500 drop-shadow-[0_0_15px_rgba(234,179,8,0.4)]">Got Talent</span>
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="flex justify-center md:justify-start mb-8 w-full"
          >
            <div className="inline-flex items-center gap-4 px-6 py-3 md:px-8 md:py-4 rounded-2xl bg-gradient-to-r from-yellow-500/20 to-gold-600/20 border-2 border-gold-400 shadow-[0_0_40px_rgba(234,179,8,0.4)]">
              <Trophy className="w-8 h-8 md:w-10 md:h-10 text-gold-400" />
              <span className="text-gold-200 font-black tracking-widest uppercase text-xl md:text-3xl drop-shadow-md">Prizes Worth 2k-4k</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-8 w-full"
          >
            <p className="text-gold-400 text-sm md:text-base font-bold tracking-widest uppercase">
              8th October, 6:00 PM
            </p>
            <span className="bg-crimson-900/50 text-crimson-300 px-3 py-1 rounded-full text-xs md:text-sm font-bold tracking-widest uppercase border border-crimson-500/50">
              Reg. Deadline: 6th Oct 2026
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base md:text-xl text-gray-300 font-light mb-10 md:mb-12 max-w-2xl leading-relaxed"
          >
            From mesmerizing singing and explosive dance routines to acting, stand-up comedy, beatboxing, or that one bizarre hidden talent nobody knows about! If it belongs on a stage, we want to see it. Grab the mic, steal the show, and become the ultimate star of IIITDMJ.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="glass-card w-full bg-black/60 border border-gold-500/30 rounded-2xl p-6 md:p-8 text-left mb-10 shadow-[0_0_30px_rgba(234,179,8,0.1)]"
          >
            <h3 className="text-gold-500 font-bold uppercase tracking-widest text-sm mb-6 border-b border-gold-500/20 pb-4">Performance Rules & Eligibility</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4 text-gray-300">
                <Sparkles className="w-5 h-5 text-gold-500 shrink-0" />
                <span>Both solo and group performances are welcome.</span>
              </li>
              <li className="flex items-start gap-4 text-gray-300">
                <Sparkles className="w-5 h-5 text-gold-500 shrink-0" />
                <span>Strict maximum duration: 3 minutes per act.</span>
              </li>
              <li className="flex items-start gap-4 text-gray-300">
                <Sparkles className="w-5 h-5 text-gold-500 shrink-0" />
                <span>Props and backing tracks are permitted (must be submitted in advance).</span>
              </li>
              <li className="flex items-start gap-4 text-gray-300">
                <Sparkles className="w-5 h-5 text-gold-500 shrink-0" />
                <span>No vulgarity, obscenity, or offensive content allowed.</span>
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
              href={REGISTRATION_STATUS.isOpen ? FORM_LINKS.talent : "#"}
              target={REGISTRATION_STATUS.isOpen ? "_blank" : "_self"}
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-3 px-8 py-4 md:px-12 md:py-5 text-sm md:text-base font-bold uppercase tracking-widest rounded-full transition-all ${REGISTRATION_STATUS.isOpen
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

        {/* Right Column (Carousel) */}
        <div className="w-full md:w-1/2 flex flex-col items-center mt-12 md:mt-0 gap-10">
          <div className="w-full flex justify-center">
            <TalentCarousel />
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="glass-card bg-black/40 border border-gold-500/20 rounded-2xl p-6 shadow-[0_0_20px_rgba(234,179,8,0.05)] w-full max-w-sm"
          >
            <h3 className="text-gold-500 font-bold uppercase tracking-widest text-sm mb-4 flex items-center gap-2">
              <Phone className="w-4 h-4" /> Event Contacts
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-gray-300 text-sm md:text-base">
                <span className="font-medium">Kyada Nilkanth</span>
                <a href="tel:9484518334" className="text-gold-400 hover:text-gold-300 font-bold">9484518334</a>
              </div>
              <div className="flex justify-between items-center text-gray-300 text-sm md:text-base">
                <span className="font-medium">Priti Walunj</span>
                <a href="tel:7507378857" className="text-gold-400 hover:text-gold-300 font-bold">7507378857</a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default GotTalentPage;
