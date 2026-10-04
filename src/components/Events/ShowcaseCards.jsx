import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Megaphone, Film, Drama } from "lucide-react";

const events = [
  {
    id: "nukkad-natak",
    route: "/events/nukkad-natak",
    title: "Sahi Aur Galat",
    category: "Nukkad Natak",
    desc: "The raw energy of street theatre echoing the voices of truth.",
    date: "8th October, 5:00 PM",
    color: "from-crimson-600 to-crimson-900",
    shadow: "shadow-crimson-500/30",
    icon: Megaphone,
  },
  {
    id: "filmy-night",
    route: "/events/filmy-night",
    title: "Filmy Night",
    category: "Got Talent & Cosplay",
    desc: "Step into the spotlight. Lights, Camera, Jazbaat.",
    date: "8th October, 6:00 PM | Reg by 6th Oct",
    color: "from-gold-400 to-gold-700",
    shadow: "shadow-gold-500/30",
    icon: Film,
  },
  {
    id: "monoact",
    route: "/events/monoact",
    title: "Antarang",
    category: "Monoact Competition",
    desc: "One Actor. One Stage. Infinite Emotions.",
    date: "9th October, 10:00 AM | Reg by 7th Oct",
    color: "from-blue-600 to-blue-900",
    shadow: "shadow-blue-500/30",
    icon: Drama,
  }
];

const ShowcaseCards = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 relative z-10 min-h-[80vh] flex items-center">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="text-center mb-10 md:mb-16 pt-8 md:pt-12">
          <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-white mb-4">
            Three Stages. <span className="text-gold-500">Three Stories.</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg font-light px-4 md:px-0">
            Choose your stage and witness the grandest cultural showcases of the year.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => navigate(event.route)}
              className={`relative group cursor-pointer h-80 rounded-2xl overflow-hidden glass-card transition-all duration-500 hover:scale-105 hover:z-20 hover:shadow-2xl ${event.shadow}`}
            >
              {/* Card Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${event.color} opacity-20 group-hover:opacity-40 transition-opacity duration-500 mix-blend-overlay`} />

              {/* Content */}
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col items-center justify-center text-center z-10">
                <div className="transform translate-y-3 group-hover:translate-y-0 transition-transform duration-500 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-sm mb-6 group-hover:scale-110 group-hover:border-white/30 group-hover:bg-white/10 transition-all duration-500 shadow-xl">
                    <event.icon className="w-7 h-7 text-white/70 group-hover:text-white transition-colors duration-500" />
                  </div>
                  
                  <span className="text-gold-500 text-xs md:text-sm font-bold tracking-widest uppercase mb-2 block">
                    {event.category}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
                    {event.title}
                  </h3>
                  
                  <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500 overflow-hidden">
                    <p className="text-gray-300 font-light mb-4 text-sm md:text-base px-2">
                      {event.desc}
                    </p>
                    <span className="inline-block bg-white/10 backdrop-blur-md border border-white/10 rounded-full px-4 py-2 text-[10px] md:text-xs font-bold uppercase tracking-widest text-gold-400">
                      {event.date}
                    </span>
                  </div>
                </div>
              </div>

              {/* Decorative borders */}
              <div className="absolute inset-4 border border-white/10 rounded-xl group-hover:border-white/30 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShowcaseCards;
