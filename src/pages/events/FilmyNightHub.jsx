import FilmyNight from "../../components/Events/FilmyNight";
import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

const FilmyNightHub = () => {
  return (
    <main className="relative min-h-screen bg-obsidian-900 pt-24 overflow-hidden">
      {/* 35mm Film Reel Perforations Background */}
      <div className="absolute inset-y-0 left-0 w-8 md:w-16 border-r border-white/10 flex flex-col justify-around py-10 gap-4 opacity-30 z-0">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="w-4 h-6 md:w-8 md:h-10 mx-auto bg-black rounded-sm border border-white/20" />
        ))}
      </div>
      <div className="absolute inset-y-0 right-0 w-8 md:w-16 border-l border-white/10 flex flex-col justify-around py-10 gap-4 opacity-30 z-0">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="w-4 h-6 md:w-8 md:h-10 mx-auto bg-black rounded-sm border border-white/20" />
        ))}
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 mb-4 md:px-24">
        <Link to="/events" className="inline-flex items-center gap-2 text-gray-400 hover:text-gold-500 transition-colors uppercase tracking-widest text-sm font-bold">
          <ChevronLeft className="w-5 h-5" /> Back to Events
        </Link>
      </div>

      <div className="relative z-10 md:px-16 pb-24">
        <FilmyNight />
      </div>
    </main>
  );
};

export default FilmyNightHub;
