import React from 'react';
import { motion } from 'framer-motion';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-scroll';
import { useTranslation } from 'react-i18next';

const Hero = () => {
  const { t } = useTranslation();
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 pb-16">
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero_solar.png"
          alt="Rooftop solar panels during sunrise"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/60 to-gray-900/40"></div>
      </div>

      <div className="container mx-auto px-4 z-10 text-center md:text-left flex flex-col items-center md:items-start text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-block bg-primary-600/90 backdrop-blur-sm text-sm md:text-base font-semibold px-4 py-2 rounded-full mb-6"
        >
          {t('hero.badge')}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight"
        >
          {t('hero.title1')} <br className="hidden md:block" />
          <span className="text-accent-500">{t('hero.title2')}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-200 max-w-2xl mb-8"
        >
          {t('hero.desc')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap gap-4 justify-center md:justify-start"
        >
          <Link
            to="contact"
            smooth={true}
            duration={500}
            className="cursor-pointer bg-primary-600 hover:bg-primary-500 text-white px-8 py-3 rounded-full font-semibold transition-all shadow-lg hover:shadow-primary-600/50 flex items-center"
          >
            {t('hero.quoteBtn')}
          </Link>
          <a
            href="tel:+919667744774"
            className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-3 rounded-full font-semibold transition-all flex items-center gap-2"
          >
            <FaPhoneAlt /> {t('hero.callBtn')}
          </a>
          <a
            href="https://wa.me/919667744774"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-400 text-white px-8 py-3 rounded-full font-semibold transition-all flex items-center gap-2 shadow-lg hover:shadow-green-500/50"
          >
            <FaWhatsapp className="text-xl" /> {t('hero.waBtn')}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl"
        >
          {[
            t('hero.highlight1'),
            t('hero.highlight2'),
            t('hero.highlight3')
          ].map((item, index) => (
            <div key={index} className="glass-card py-4 px-6 text-center text-white border-white/20 bg-black/50 backdrop-blur-md rounded-xl shadow-lg">
              <h3 className="font-semibold text-lg">{item}</h3>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
