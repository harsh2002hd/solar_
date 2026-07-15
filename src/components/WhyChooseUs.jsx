import React from 'react';
import { motion } from 'framer-motion';
import { FaAward, FaUsers, FaMedal, FaCogs, FaMoneyBillWave, FaClock, FaHeadset, FaSmile } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const WhyChooseUs = () => {
  const { t } = useTranslation();
  const reasons = [
    { title: t('whyUs.gov'), icon: <FaAward />, desc: t('whyUs.govDesc') },
    { title: t('whyUs.pro'), icon: <FaUsers />, desc: t('whyUs.proDesc') },
    { title: t('whyUs.high'), icon: <FaMedal />, desc: t('whyUs.highDesc') },
    { title: t('whyUs.cust'), icon: <FaCogs />, desc: t('whyUs.custDesc') },
    { title: t('whyUs.trans'), icon: <FaMoneyBillWave />, desc: t('whyUs.transDesc') },
    { title: t('whyUs.time'), icon: <FaClock />, desc: t('whyUs.timeDesc') },
    { title: t('whyUs.rel'), icon: <FaHeadset />, desc: t('whyUs.relDesc') },
    { title: t('whyUs.foc'), icon: <FaSmile />, desc: t('whyUs.focDesc') },
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4"
          >
            {t('whyUs.title1')} <span className="text-primary-600 dark:text-primary-500">{t('whyUs.title2')}</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-accent-500 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center group"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 rounded-full flex items-center justify-center text-2xl group-hover:bg-primary-500 group-hover:text-white transition-colors duration-300">
                {reason.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">{reason.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
