import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const PartnerLogos = () => {
  const { t } = useTranslation();

  const partners = [
    { name: 'Waaree', id: 'waaree' },
    { name: 'Adani Solar', id: 'adani' },
    { name: 'Tata Power Solar', id: 'tatapower' },
    { name: 'Vikram Solar', id: 'vikram' },
    { name: 'Havells', id: 'havells' },
    { name: 'Luminous', id: 'luminous' }
  ];

  // Duplicate the array for a seamless infinite loop
  const infinitePartners = [...partners, ...partners];

  return (
    <section className="py-12 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-800 dark:text-white"
        >
          {t('partners.title')}
        </motion.h2>
        
        <div className="relative flex overflow-hidden w-full group py-4">
          <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
            {infinitePartners.map((partner, index) => (
              <div
                key={index}
                className="flex items-center justify-center space-x-2 md:space-x-4 w-max min-w-[180px] md:min-w-[220px] h-16 md:h-20 bg-white dark:bg-gray-700 rounded-lg shadow-md border border-gray-100 dark:border-gray-600 mx-3 md:mx-6 shrink-0 px-4 md:px-6 transition-transform hover:scale-105"
              >
                <img 
                  src={`/images/logos/${partner.id}.png`} 
                  alt={`${partner.name} logo`} 
                  className="max-h-10 md:max-h-12 max-w-[60px] md:max-w-[80px] object-contain"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <span className="font-bold text-gray-800 dark:text-gray-100 text-xs md:text-base leading-tight text-left">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnerLogos;
