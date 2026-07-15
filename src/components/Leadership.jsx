import React from 'react';
import { motion } from 'framer-motion';
import { FaUserTie } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const Leadership = () => {
  const { t } = useTranslation();
  const leaders = [
    {
      name: 'Mr. Yogesh Nandwana',
      role: t('leadership.yogeshRole'),
      description: t('leadership.yogeshDesc'),
    },
    {
      name: 'Mr. Rajkumar Nandwana',
      role: t('leadership.rajRole'),
      description: t('leadership.rajDesc'),
    }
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
            {t('leadership.title1')} <span className="text-primary-600 dark:text-primary-500">{t('leadership.title2')}</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-accent-500 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {leaders.map((leader, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-gray-50 dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group flex flex-col"
            >
              <div className="h-64 sm:h-80 overflow-hidden relative bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                <FaUserTie className="text-9xl text-gray-400 dark:text-gray-500 group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              </div>
              <div className="p-6 md:p-8 text-center relative z-10 bg-white dark:bg-gray-800 flex-grow">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-1">{leader.name}</h3>
                <p className="text-primary-600 dark:text-primary-400 font-medium mb-4">{leader.role}</p>
                <p className="text-gray-600 dark:text-gray-300">
                  {leader.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leadership;
