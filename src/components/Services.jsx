import React from 'react';
import { motion } from 'framer-motion';
import { FaHome, FaBuilding, FaIndustry, FaTractor } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const Services = () => {
  const { t } = useTranslation();
  const services = [
    {
      title: t('services.resTitle'),
      description: t('services.resDesc'),
      icon: <FaHome />,
      image: '/images/service_residential.png',
      color: 'bg-blue-500'
    },
    {
      title: t('services.comTitle'),
      description: t('services.comDesc'),
      icon: <FaBuilding />,
      image: '/images/service_commercial.png',
      color: 'bg-primary-500'
    },
    {
      title: t('services.indTitle'),
      description: t('services.indDesc'),
      icon: <FaIndustry />,
      image: '/images/service_industrial.png',
      color: 'bg-accent-500'
    },
    {
      title: t('services.agrTitle'),
      description: t('services.agrDesc'),
      icon: <FaTractor />,
      image: '/images/service_agricultural.png',
      color: 'bg-green-600'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4"
          >
            {t('services.title1')} <span className="text-primary-600 dark:text-primary-500">{t('services.title2')}</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-accent-500 mx-auto rounded-full"
          ></motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          >
            {t('services.desc')}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute top-4 right-4 ${service.color} text-white p-3 rounded-full shadow-lg z-10`}>
                  <div className="text-xl">{service.icon}</div>
                </div>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-500 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-3">
                  {service.description}
                </p>
                <button className="text-primary-600 dark:text-primary-400 font-semibold flex items-center hover:text-primary-800 dark:hover:text-primary-300 transition-colors">
                  {t('services.learnMore')} 
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
