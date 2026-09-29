import { motion } from "framer-motion";
import { Sparkles, Film } from "lucide-react";
import { useNavigate } from "react-router-dom";

const FilmyNight = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 relative z-10 bg-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-4 uppercase tracking-tighter text-shadow-glow">
              Filmy Night
            </h2>
            <p className="text-gold-500 font-bold tracking-[0.2em] uppercase text-xs md:text-base">
              Lights. Camera. Jazbaat.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* IIIT's Got Talent Card (Link) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            onClick={() => navigate("/events/filmy-night/got-talent")}
            className="cursor-pointer glass-card rounded-2xl p-6 md:p-10 relative overflow-hidden group border-gold-500/20 hover:border-gold-500/50 hover:shadow-[0_0_30px_rgba(234,179,8,0.2)] transition-all"
          >
            <div className="absolute top-0 right-0 p-4 md:p-6 opacity-10 group-hover:opacity-30 transition-opacity">
              <Sparkles className="w-20 h-20 md:w-32 md:h-32 text-gold-500" />
            </div>

            <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
              IIIT's Got Talent
            </h3>
            <p className="text-gold-400 text-xs md:text-sm font-bold uppercase tracking-widest mb-4 md:mb-6">The Ultimate Variety Hunt</p>

            <p className="text-gray-300 font-light text-sm md:text-base mb-6 md:mb-8 leading-relaxed">
              From mesmerizing singing and explosive dance routines to acting, stand-up comedy, beatboxing, or that one bizarre hidden talent! Grab the mic, steal the show, and become the ultimate star.
            </p>

            <div className="inline-flex items-center text-gold-500 font-bold uppercase tracking-widest text-xs md:text-sm">
              Explore Event &rarr;
            </div>
          </motion.div>

          {/* Bollywood Cosplay Card (Link) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            onClick={() => navigate("/events/filmy-night/filmy-cosplay")}
            className="cursor-pointer glass-card rounded-2xl p-6 md:p-10 relative overflow-hidden group border-pink-500/20 hover:border-pink-500/50 hover:shadow-[0_0_30px_rgba(236,72,153,0.2)] hover:bg-pink-900/5 transition-all duration-300"
          >
            <div className="absolute top-0 right-0 p-4 md:p-6 opacity-5 group-hover:opacity-20 transition-opacity">
              <Film className="w-20 h-20 md:w-32 md:h-32 text-white" />
            </div>

            <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
              Filmy Cosplay
            </h3>
            <p className="text-gray-400 text-xs md:text-sm font-bold uppercase tracking-widest mb-4 md:mb-6">Iconic Characters Reborn</p>

            <p className="text-gray-300 font-light text-sm md:text-base mb-6 md:mb-8 leading-relaxed">
              Step into the shoes of iconic filmy characters. From Mogambo to Poo, Gabbar to Babu Rao, bring the drama.
            </p>

            <div className="inline-flex items-center text-white font-bold uppercase tracking-widest text-xs md:text-sm">
              Explore Event &rarr;
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default FilmyNight;
