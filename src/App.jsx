import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import { FORM_LINKS } from './config/forms';

// Pages
import Home from './pages/Home';
import EventsHub from './pages/EventsHub';
import GalleryPage from './pages/GalleryPage';
import NukkadNatakPage from './pages/events/NukkadNatakPage';
import FilmyNightHub from './pages/events/FilmyNightHub';
import GotTalentPage from './pages/events/GotTalentPage';
import BollywoodCosplayPage from './pages/events/BollywoodCosplayPage';
import MonoactPage from './pages/events/MonoactPage';
import RegistrationPage from './pages/RegistrationPage';

function App() {
  const PAGE_DOWN = false;

  if (PAGE_DOWN) {
    return (
      <div className="relative min-h-screen bg-obsidian-900 text-white font-body selection:bg-gold-500/30 selection:text-gold-200 flex flex-col items-center justify-center p-6 text-center">
        <ParticleBackground />
        <div className="z-10 max-w-2xl bg-obsidian-800/80 backdrop-blur-md p-8 rounded-2xl border border-white/10 shadow-2xl">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-gold-500 mb-6">We'll be back soon!</h1>
          <p className="text-xl text-gray-300 mb-8">
            The website is currently maintained. Meanwhile, register for the events below!
          </p>

          <div className="space-y-4">
            <a href={FORM_LINKS.talent} target="_blank" rel="noopener noreferrer" className="block w-full bg-white/5 hover:bg-white/10 border border-white/10 p-4 rounded-xl transition-all flex flex-col md:flex-row items-center justify-between">
              <h3 className="text-xl font-bold text-gold-400 mb-2 md:mb-0">Got Talent</h3>
              <span className="inline-block bg-gold-600 text-obsidian-900 font-bold px-6 py-2 rounded-full text-sm">Register Here</span>
            </a>

            <a href={FORM_LINKS.cosplay} target="_blank" rel="noopener noreferrer" className="block w-full bg-white/5 hover:bg-white/10 border border-white/10 p-4 rounded-xl transition-all flex flex-col md:flex-row items-center justify-between">
              <h3 className="text-xl font-bold text-gold-400 mb-2 md:mb-0">Bollywood Cosplay</h3>
              <span className="inline-block bg-gold-600 text-obsidian-900 font-bold px-6 py-2 rounded-full text-sm">Register Here</span>
            </a>

            <a href={FORM_LINKS.monoact} target="_blank" rel="noopener noreferrer" className="block w-full bg-white/5 hover:bg-white/10 border border-white/10 p-4 rounded-xl transition-all flex flex-col md:flex-row items-center justify-between">
              <h3 className="text-xl font-bold text-gold-400 mb-2 md:mb-0">Monoact Competition</h3>
              <span className="inline-block bg-gold-600 text-obsidian-900 font-bold px-6 py-2 rounded-full text-sm">Register Here</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-obsidian-900 text-white font-body selection:bg-gold-500/30 selection:text-gold-200 flex flex-col">
      <ParticleBackground />
      <Navbar />

      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<RegistrationPage />} />
          <Route path="/events" element={<EventsHub />} />
          <Route path="/events/nukkad-natak" element={<NukkadNatakPage />} />
          <Route path="/events/filmy-night" element={<FilmyNightHub />} />
          <Route path="/events/filmy-night/got-talent" element={<GotTalentPage />} />
          <Route path="/events/filmy-night/bollywood-cosplay" element={<BollywoodCosplayPage />} />
          <Route path="/events/monoact" element={<MonoactPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;
