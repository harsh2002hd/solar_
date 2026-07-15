import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const AboutUs = () => {
  const { t } = useTranslation();
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/about_company.png"
                alt="Khushi Solar Panel Company"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 border-4 border-primary-500 rounded-2xl opacity-20 pointer-events-none"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2 space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white">
              {t('about.title1')} <span className="text-primary-600 dark:text-primary-500">{t('about.title2')}</span>
            </h2>
            <div className="w-20 h-1 bg-accent-500 rounded-full"></div>
            
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              {t('about.p1')}
            </p>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              {t('about.p2')}
            </p>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              {t('about.p3')}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
