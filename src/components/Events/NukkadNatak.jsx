import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Award, Megaphone } from "lucide-react";

const NukkadCarousel = () => {
  const images = [
    "/Nukkad/Nukkad1.jpeg",
    "/Nukkad/Nukkad2.jpeg",
    "/Nukkad/Nukkad3.jpeg",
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
    <div className="relative w-full aspect-[3/2] flex items-center justify-center overflow-hidden perspective-1000">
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
            className="absolute w-[85%] aspect-[3/2] rounded-2xl overflow-hidden glass-card p-1.5 shadow-2xl"
            initial={false}
            animate={{ scale, x, opacity, zIndex }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <img
              src={img}
              alt={`Nukkad ${idx + 1}`}
              className={`w-full h-full object-cover rounded-xl transition-all duration-700 ${position === "active" ? "grayscale-0" : "grayscale"}`}
            />
            {position !== "active" && (
              <div className="absolute inset-0 bg-obsidian-900/50 mix-blend-multiply rounded-xl pointer-events-none" />
            )}
          </motion.div>
        );
      })}
    </div>
  );
};

const NukkadNatak = () => {
  return (
    <section id="nukkad" className="py-24 relative z-10 overflow-hidden bg-obsidian-900">
      {/* Background Chunni/Red Motif */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-crimson-900/20 via-obsidian-900 to-obsidian-900 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-center">

          {/* Text Content */}
          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-4xl md:text-6xl font-display font-black text-white mb-4 uppercase tracking-tighter">
                Nukkad Natak
                <span className="block text-2xl md:text-4xl text-gray-400 font-light mt-2 capitalize tracking-normal">
                  "Sahi Aur Galat"
                </span>
              </h3>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
                <h2 className="text-sm font-bold tracking-[0.3em] text-crimson-500 uppercase flex items-center gap-2">
                  <Megaphone className="w-5 h-5" />
                  Annual Showcase
                </h2>
                <div className="hidden sm:block w-1 h-1 rounded-full bg-gray-500" />
                <p className="text-gray-300 text-sm font-bold tracking-widest uppercase">
                  8th October, 5:00 PM
                </p>
              </div>

              <div className="w-20 h-1 bg-crimson-600 mb-8" />

              <p className="text-gray-300 text-base md:text-lg font-light leading-relaxed mb-6">
                A powerful exploration of morality in the modern world. Our street theatre production dives deep into the gray areas of society, questioning the rigid boundaries of right and wrong. Armed with just raw voices, the actors break the fourth wall to ignite a spark in the audience's mind.
              </p>

              {/* Achievement Badge */}
              <div className="inline-flex items-center gap-4 bg-obsidian-800/80 border border-gold-500/30 px-6 py-4 rounded-xl mt-4 shadow-[0_0_20px_rgba(234,179,8,0.1)]">
                <div className="bg-gold-500/10 p-3 rounded-full">
                  <Award className="w-8 h-8 text-gold-500" />
                </div>
                <div>
                  <p className="text-gold-400 text-xs font-bold uppercase tracking-widest">Achievement</p>
                  <p className="text-white font-display font-bold text-lg">2nd Runner-Up — IIT Guwahati</p>
                </div>
              </div>


            </motion.div>
          </div>

          {/* Visual Element */}
          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="w-full"
            >
              <NukkadCarousel />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default NukkadNatak;
