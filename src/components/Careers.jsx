import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Careers = () => {
  const { t } = useTranslation();

  return (
    <section id="careers" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            {t('careers.title1')} <span className="text-primary-600 dark:text-primary-500">{t('careers.title2')}</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-24 h-1 bg-primary-500 mx-auto rounded-full"
          ></motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 md:p-12 text-center border border-gray-100 dark:border-gray-700"
        >
          <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">
            {t('careers.openings')}
          </h3>
          <div className="p-8 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-dashed border-gray-300 dark:border-gray-600">
            <p className="text-lg text-gray-600 dark:text-gray-300">
              {t('careers.noOpenings')}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Careers;
