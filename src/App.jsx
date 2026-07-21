import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FaWhatsapp } from 'react-icons/fa';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import MissionVision from './components/MissionVision';
import Leadership from './components/Leadership';
import Services from './components/Services';
import FutureServices from './components/FutureServices';
import WhyChooseUs from './components/WhyChooseUs';
import PmSuryaGhar from './components/PmSuryaGhar';
import Projects from './components/Projects';
import Gallery from './components/Gallery';
import CustomerReviews from './components/CustomerReviews';
import Careers from './components/Careers';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PartnerLogos from './components/PartnerLogos';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'hi' : 'en';
    i18n.changeLanguage(newLang);
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="font-sans antialiased text-gray-800 bg-gray-50 dark:bg-gray-900 dark:text-gray-100 min-h-screen">
      <Navbar />
      
      {/* Floating Toggles */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <a 
          href="https://wa.me/919667744774"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform text-2xl"
          aria-label="WhatsApp Us"
        >
          <FaWhatsapp />
        </a>
        <button 
          onClick={toggleLanguage}
          className="bg-primary-600 dark:bg-primary-500 text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center font-bold hover:scale-110 transition-transform"
          aria-label="Toggle Language"
        >
          {i18n.language === 'en' ? 'HI' : 'EN'}
        </button>
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className="bg-gray-800 dark:bg-white text-white dark:text-gray-900 w-12 h-12 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
          aria-label="Toggle Dark Mode"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>

      <main>
        <Hero />
        <PartnerLogos />
        <AboutUs />
        <MissionVision />
        <Leadership />
        <Services />
        <FutureServices />
        <WhyChooseUs />
        <PmSuryaGhar />
        <Projects />
        <Gallery />
        <CustomerReviews />
        <Careers />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
