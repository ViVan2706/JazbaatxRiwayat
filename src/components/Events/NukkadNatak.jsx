import { motion } from "framer-motion";
import { Award, Megaphone } from "lucide-react";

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
              <h2 className="text-sm font-bold tracking-[0.3em] text-crimson-500 uppercase mb-2 flex items-center gap-2">
                <Megaphone className="w-5 h-5" />
                Annual Showcase
              </h2>
              <p className="text-gray-300 text-sm font-bold tracking-widest uppercase mb-4">
                8th October, 5:00 PM
              </p>
              <h3 className="text-4xl md:text-6xl font-display font-black text-white mb-6 uppercase tracking-tighter">
                Nukkad Natak
                <span className="block text-2xl md:text-4xl text-gray-400 font-light mt-2 capitalize tracking-normal">
                  "Sahi Aur Galat"
                </span>
              </h3>
              
              <div className="w-20 h-1 bg-crimson-600 mb-8" />
              
              <p className="text-gray-300 text-base md:text-lg font-light leading-relaxed mb-6">
                A powerful exploration of morality in the modern world. Our street theatre production dives deep into the gray areas of society, questioning the rigid boundaries of right and wrong. Armed with just a Daphli and their raw voices, the actors break the fourth wall to ignite a spark in the audience's mind.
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
              
              <div className="mt-8 md:mt-10">
                <button 
                  onClick={() => document.querySelector("#gallery")?.scrollIntoView({ behavior: "smooth" })}
                  className="px-6 py-3 md:px-8 bg-transparent border border-crimson-500 text-crimson-400 font-bold uppercase tracking-widest rounded-full text-sm md:text-base hover:bg-crimson-500/10 transition-colors"
                >
                  Watch Glimpses
                </button>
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
              className="relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden glass-card p-2"
            >
              <img 
                src="https://images.unsplash.com/photo-1514302638891-b9247d526715?auto=format&fit=crop&q=80&w=800" 
                alt="Nukkad Natak Performance" 
                className="w-full h-full object-cover rounded-xl filter grayscale hover:grayscale-0 transition-all duration-700"
              />
              {/* Overlay styling */}
              <div className="absolute inset-0 bg-crimson-900/20 mix-blend-multiply rounded-xl" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default NukkadNatak;
