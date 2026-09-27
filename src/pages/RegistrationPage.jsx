import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ExternalLink, Calendar, AlertCircle, ArrowRight } from "lucide-react";
import { FORM_LINKS, REGISTRATION_STATUS } from "../config/forms";

const RegistrationPage = () => {
  return (
    <main className="relative min-h-screen pt-32 pb-24 z-10">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-7xl font-display font-black text-white uppercase tracking-tighter mb-4"
          >
            Festival Registrations
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 font-light text-base md:text-lg max-w-2xl mx-auto px-4 md:px-0"
          >
            Secure your spot on the grandest cultural stages of the year.
          </motion.p>
        </div>

        {/* Filmy Night Section */}
        <div className="mb-20">
          <motion.h2 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-2xl md:text-4xl font-display font-bold text-gold-500 uppercase tracking-widest mb-6 md:mb-8 border-b border-white/10 pb-3 md:pb-4"
          >
            Filmy Night
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Bollywood Cosplay Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card rounded-2xl p-6 md:p-8 border border-pink-500/30 flex flex-col h-full shadow-[0_0_20px_rgba(236,72,153,0.1)] hover:border-pink-500/60 transition-colors"
            >
              <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-4">Bollywood Cosplay</h3>
              
              <div className="space-y-3 mb-8 flex-grow">
                <div className="flex items-center gap-3 text-gray-300 text-sm md:text-base">
                  <Calendar className="w-5 h-5 text-gold-500" />
                  <span>8th October, 6:00 PM</span>
                </div>
                <div className="inline-flex items-center gap-2 bg-crimson-900/50 text-crimson-300 px-3 py-1.5 rounded-md text-xs md:text-sm border border-crimson-500/50">
                  <AlertCircle className="w-4 h-4" />
                  <span>Deadline: 5th October, 11:59 PM</span>
                </div>
              </div>

              <div className="flex flex-col gap-4 mt-auto">
                <a 
                  href={REGISTRATION_STATUS.isOpen ? FORM_LINKS.cosplay : "#"}
                  target={REGISTRATION_STATUS.isOpen ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 px-4 py-3 md:px-6 md:py-4 text-xs md:text-sm font-bold uppercase tracking-widest rounded-lg transition-all ${
                    REGISTRATION_STATUS.isOpen 
                      ? "bg-pink-600 text-white hover:bg-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.4)]" 
                      : "bg-gray-800 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  {REGISTRATION_STATUS.isOpen ? (
                    <>Register for Cosplay <ExternalLink className="w-4 h-4" /></>
                  ) : (
                    REGISTRATION_STATUS.message
                  )}
                </a>
                <Link to="/events/filmy-night/bollywood-cosplay" className="inline-flex items-center justify-center gap-2 text-pink-400 hover:text-pink-300 transition-colors text-xs md:text-sm font-bold uppercase tracking-widest">
                  View Event Details <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* IIIT's Got Talent Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card rounded-2xl p-6 md:p-8 border border-gold-500/30 flex flex-col h-full shadow-[0_0_20px_rgba(234,179,8,0.1)] hover:border-gold-500/60 transition-colors"
            >
              <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-4">IIIT's Got Talent</h3>
              
              <div className="space-y-3 mb-8 flex-grow">
                <div className="flex items-center gap-3 text-gray-300 text-sm md:text-base">
                  <Calendar className="w-5 h-5 text-gold-500" />
                  <span>8th October, 6:00 PM</span>
                </div>
                <div className="inline-flex items-center gap-2 bg-crimson-900/50 text-crimson-300 px-3 py-1.5 rounded-md text-xs md:text-sm border border-crimson-500/50">
                  <AlertCircle className="w-4 h-4" />
                  <span>Deadline: 5th October, 11:59 PM</span>
                </div>
              </div>

              <div className="flex flex-col gap-4 mt-auto">
                <a 
                  href={REGISTRATION_STATUS.isOpen ? FORM_LINKS.talent : "#"}
                  target={REGISTRATION_STATUS.isOpen ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 px-4 py-3 md:px-6 md:py-4 text-xs md:text-sm font-bold uppercase tracking-widest rounded-lg transition-all ${
                    REGISTRATION_STATUS.isOpen 
                      ? "bg-gold-600 text-black hover:bg-gold-500 shadow-[0_0_15px_rgba(234,179,8,0.4)]" 
                      : "bg-gray-800 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  {REGISTRATION_STATUS.isOpen ? (
                    <>Register for Got Talent <ExternalLink className="w-4 h-4" /></>
                  ) : (
                    REGISTRATION_STATUS.message
                  )}
                </a>
                <Link to="/events/filmy-night/got-talent" className="inline-flex items-center justify-center gap-2 text-gold-400 hover:text-gold-300 transition-colors text-xs md:text-sm font-bold uppercase tracking-widest">
                  View Event Details <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Monoact Competition Section */}
        <div>
          <motion.h2 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-2xl md:text-4xl font-display font-bold text-white uppercase tracking-widest mb-6 md:mb-8 border-b border-white/10 pb-3 md:pb-4"
          >
            Monoact Competition
          </motion.h2>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-2xl p-6 md:p-12 border border-white/20 shadow-2xl hover:border-white/40 transition-colors max-w-3xl mx-auto"
          >
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-6">The Soliloquy Stage</h3>
            
            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-4 text-gray-300 text-base md:text-lg">
                <Calendar className="w-5 h-5 md:w-6 md:h-6 text-white" />
                <span>9th October, 10:00 AM</span>
              </div>
              <div className="inline-flex items-center gap-2 bg-crimson-900/50 text-crimson-300 px-3 md:px-4 py-1.5 md:py-2 rounded-md text-xs md:text-sm border border-crimson-500/50">
                <AlertCircle className="w-4 h-4 md:w-5 md:h-5" />
                <span className="font-bold">Deadline: 5th October, 11:59 PM</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6">
              <a 
                href={REGISTRATION_STATUS.isOpen ? FORM_LINKS.monoact : "#"}
                target={REGISTRATION_STATUS.isOpen ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-widest rounded-lg transition-all flex-grow ${
                  REGISTRATION_STATUS.isOpen 
                    ? "bg-white text-black hover:bg-gray-200 shadow-[0_0_20px_rgba(255,255,255,0.4)]" 
                    : "bg-gray-800 text-gray-500 cursor-not-allowed"
                }`}
              >
                {REGISTRATION_STATUS.isOpen ? (
                  <>Register for Monoact Competition <ExternalLink className="w-4 h-4 md:w-5 md:h-5" /></>
                ) : (
                  REGISTRATION_STATUS.message
                )}
              </a>
              <Link to="/events/monoact" className="inline-flex items-center justify-center gap-2 text-white hover:text-gray-300 border border-white/20 px-6 py-3.5 md:px-8 md:py-4 rounded-lg transition-colors text-xs md:text-sm font-bold uppercase tracking-widest">
                Event Details <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>

      </div>
    </main>
  );
};

export default RegistrationPage;
