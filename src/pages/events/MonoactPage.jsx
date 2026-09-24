import Monoact from "../../components/Events/Monoact";
import { Link } from "react-router-dom";
import { ChevronLeft, Smile, Frown } from "lucide-react";

const MonoactPage = () => {
  return (
    <main className="relative min-h-screen bg-black overflow-hidden pt-24">
      {/* Prominent Radial Gradient Spotlight from Top Center */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-full max-w-4xl h-[120%] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/20 via-white/5 to-transparent mix-blend-screen" />
        
        {/* Subtle Theatrical Masks in Corners */}
        <div className="absolute top-32 left-10 opacity-5 rotate-[-15deg]">
          <Smile className="w-48 h-48 text-white" strokeWidth={1} />
        </div>
        <div className="absolute bottom-10 right-10 opacity-5 rotate-[15deg]">
          <Frown className="w-48 h-48 text-white" strokeWidth={1} />
        </div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 mb-4">
        <Link to="/events" className="inline-flex items-center gap-2 text-gray-500 hover:text-white transition-colors uppercase tracking-widest text-sm font-bold">
          <ChevronLeft className="w-5 h-5" /> Back to Events
        </Link>
      </div>

      <div className="relative z-10 pb-24">
        <Monoact />
      </div>
    </main>
  );
};

export default MonoactPage;
