import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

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
