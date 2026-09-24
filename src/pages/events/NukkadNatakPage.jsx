import NukkadNatak from "../../components/Events/NukkadNatak";
import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

const NukkadNatakPage = () => {
  return (
    <main className="relative min-h-screen bg-obsidian-900 overflow-hidden pt-24">
      {/* Dynamic Flowing Red Chunni (Diagonal SVG Wave) */}
      <svg
        className="absolute inset-0 w-full h-full object-cover opacity-60 z-0 mix-blend-screen"
        preserveAspectRatio="none"
        viewBox="0 0 1440 1024"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M-200,0 C200,300 500,100 800,500 C1100,900 1300,700 1600,1024 L0,1024 Z"
          fill="url(#chunniGradient)"
          className="animate-pulse duration-10000"
        />
        <path
          d="M-100,-100 C300,100 600,-100 900,300 C1200,700 1400,500 1700,900 L-100,1024 Z"
          fill="url(#chunniGradient2)"
          opacity="0.5"
        />
        <defs>
          <linearGradient id="chunniGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#991b1b" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#7f1d1d" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="chunniGradient2" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#dc2626" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#b91c1c" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Subtle Chalk/Dust Texture */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/concrete-wall.png')] opacity-20 z-0 mix-blend-overlay pointer-events-none" />

      {/* Back button */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 mb-4">
        <Link to="/events" className="inline-flex items-center gap-2 text-gray-400 hover:text-gold-500 transition-colors uppercase tracking-widest text-sm font-bold">
          <ChevronLeft className="w-5 h-5" /> Back to Events
        </Link>
      </div>

      <div className="relative z-10 pb-24">
        <NukkadNatak />
      </div>
    </main>
  );
};

export default NukkadNatakPage;
