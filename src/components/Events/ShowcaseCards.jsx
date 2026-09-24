import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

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
  },
  {
    id: "filmy-night",
    route: "/events/filmy-night",
    title: "Filmy Night",
    category: "Got Talent & Cosplay",
    desc: "Step into the spotlight. Lights, Camera, Jazbaat.",
    date: "8th October, 6:00 PM | Reg by 5th Oct",
    color: "from-gold-400 to-gold-700",
    shadow: "shadow-gold-500/30",
  },
  {
    id: "monoact",
    route: "/events/monoact",
    title: "The Soliloquy Stage",
    category: "Monoact Competition",
    desc: "One Actor. One Stage. Infinite Emotions.",
    date: "9th October, 10:00 AM | Reg by 5th Oct",
    color: "from-gray-500 to-obsidian-800",
    shadow: "shadow-white/20",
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
              className={`relative group cursor-pointer h-96 rounded-2xl overflow-hidden glass-card transition-all duration-500 hover:scale-105 hover:z-20 hover:shadow-2xl ${event.shadow}`}
            >
              {/* Card Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${event.color} opacity-20 group-hover:opacity-40 transition-opacity duration-500 mix-blend-overlay`} />
              
              {/* Content */}
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-gold-500 text-xs md:text-sm font-bold tracking-widest uppercase mb-2 block">
                    {event.category}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-3">
                    {event.title}
                  </h3>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    <p className="text-gray-300 font-light mb-2">
                      {event.desc}
                    </p>
                    <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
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
