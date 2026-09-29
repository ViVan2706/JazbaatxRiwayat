import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const InstagramIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const YoutubeIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-obsidian-900 border-t border-white/10 pt-16 pb-8 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-10 md:mb-12">

          {/* Brand & Intro */}
          <div>
            <div className="flex items-center mb-4">
              <div className="flex flex-col items-center">
                <span className="font-display font-bold text-xl md:text-2xl tracking-wider text-white leading-none">RIWAYAT</span>
                <span className="text-[7px] md:text-[9px] text-gray-400 font-light tracking-[0.15em] leading-none mt-1 w-full text-center whitespace-nowrap">THE SANSKRITI OF</span>
                <span className="text-[7px] md:text-[9px] text-gray-400 font-light tracking-[0.15em] leading-none mt-0.5 w-full text-center whitespace-nowrap">IIITDMJ</span>
              </div>
              <span className="text-gold-500 mx-2 font-display font-bold text-xl md:text-2xl">×</span>
              <span className="font-display font-bold text-xl md:text-2xl tracking-wider text-white leading-none">JAZBAAT</span>
            </div>
            <p className="text-gray-400 font-light text-sm md:text-base leading-relaxed mb-6">
              A Celebration of Stories, Cinema & Unfiltered Performance. The official cultural showcase and competition portal by Jazbaat, The Dramatics Society of IIITDM Jabalpur.
            </p>
            <div className="flex gap-3 md:gap-4">
              <a href="https://www.instagram.com/jazbaat_dc/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 md:w-10 md:h-10 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-gold-500 hover:border-gold-500/50 transition-colors">
                <InstagramIcon className="w-4 h-4 md:w-5 md:h-5" />
              </a>
              <a href="https://www.youtube.com/@jazbaatiiitdmj" target="_blank" rel="noopener noreferrer" className="w-8 h-8 md:w-10 md:h-10 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-gold-500 hover:border-gold-500/50 transition-colors">
                <YoutubeIcon className="w-4 h-4 md:w-5 md:h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-white mb-6 uppercase tracking-widest text-sm">Stages</h4>
            <ul className="space-y-4">
              <li><Link to="/events/filmy-night/got-talent" className="text-gray-400 hover:text-gold-500 transition-colors font-light">IIIT's Got Talent</Link></li>
              <li><Link to="/events/filmy-night/filmy-cosplay" className="text-gray-400 hover:text-gold-500 transition-colors font-light">Filmy Cosplay</Link></li>
              <li><Link to="/events/monoact" className="text-gray-400 hover:text-gold-500 transition-colors font-light">Monoact Competition</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-white mb-6 uppercase tracking-widest text-sm">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-400 font-light">
                <MapPin className="w-5 h-5 text-gold-500 shrink-0" />
                <span>IIITDM Jabalpur Campus, Dumna</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 font-light">
                <Mail className="w-5 h-5 text-gold-500 shrink-0" />
                <a href="mailto:jazbaat@iiitdmj.ac.in" className="hover:text-gold-500 transition-colors">jazbaat@iiitdmj.ac.in</a>
              </li>
              <li className="flex items-start gap-3 text-gray-400 font-light pt-2">
                <Phone className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-2">
                  <span>Vivan R V: <a href="tel:9962227066" className="hover:text-gold-500 transition-colors">9962227066</a></span>
                  <span>Tanisha Tikadar: <a href="tel:9650140033" className="hover:text-gold-500 transition-colors">96501 40033</a></span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm font-light text-center md:text-left">
            &copy; {new Date().getFullYear()} Jazbaat, IIITDM Jabalpur. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm font-light text-center md:text-right">
            Designed & Developed by Jazbaat
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
