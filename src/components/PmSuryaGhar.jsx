import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const PmSuryaGhar = () => {
  const { t } = useTranslation();
  const steps = [
    t('pmSurya.step1'),
    t('pmSurya.step2'),
    t('pmSurya.step3'),
    t('pmSurya.step4'),
    t('pmSurya.step5'),
    t('pmSurya.step6'),
    t('pmSurya.step7')
  ];

  return (
    <section className="py-20 bg-primary-50 dark:bg-gray-800">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-2xl">
          
          <div className="w-full lg:w-1/2 p-8 md:p-12 lg:p-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
                {t('pmSurya.title1')} <span className="text-primary-600 dark:text-primary-500">{t('pmSurya.title2')}</span>
              </h2>
              <div className="w-20 h-1 bg-accent-500 rounded-full mb-6"></div>
              <p className="text-gray-600 dark:text-gray-300 text-lg mb-8 leading-relaxed">
                {t('pmSurya.desc')}
              </p>

              <div className="space-y-4">
                {steps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <FaCheckCircle className="text-primary-500 text-xl mt-1 flex-shrink-0" />
                    <p className="text-gray-700 dark:text-gray-200 font-medium">{step}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="w-full lg:w-1/2 h-full min-h-[400px] lg:min-h-full relative">
            <img
              src="/images/pm_surya.png"
              alt="Homeowner discussing solar installation"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent dark:from-gray-900 hidden lg:block"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PmSuryaGhar;
