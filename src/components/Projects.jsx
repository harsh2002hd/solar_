import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Projects = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('All');

  const categories = [t('projects.all'), t('projects.residential'), t('projects.commercial'), t('projects.agricultural')];

  const portfolio = [
    {
      id: 1,
      title: '5kW Rooftop System',
      category: t('projects.residential'),
      location: 'Talwandi, Kota',
      capacity: '5kW',
      date: 'March 2024',
      image: '/images/service_residential.png',
    },
    {
      id: 2,
      title: 'Commercial Plaza Solar',
      category: t('projects.commercial'),
      location: 'Indra Vihar, Kota',
      capacity: '50kW',
      date: 'January 2024',
      image: '/images/service_commercial.png',
    },
    {
      id: 3,
      title: 'Solar Water Pump',
      category: t('projects.agricultural'),
      location: 'Baran District',
      capacity: '7.5 HP',
      date: 'November 2023',
      image: '/images/service_agricultural.png',
    },
    {
      id: 4,
      title: 'Factory Solar Plant',
      category: t('projects.commercial'),
      location: 'DCM Area, Kota',
      capacity: '100kW',
      date: 'August 2023',
      image: '/images/service_industrial.png',
    },
  ];

  const filteredProjects = filter === t('projects.all') ? portfolio : portfolio.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4"
          >
            {t('projects.title1')} <span className="text-primary-600 dark:text-primary-500">{t('projects.title2')}</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-accent-500 mx-auto rounded-full mb-8"
          ></motion.div>
          
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat, index) => (
              <button
                key={index}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  filter === cat
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 shadow-sm'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur text-sm font-semibold px-3 py-1 rounded-full text-primary-600 dark:text-primary-400">
                    {project.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2 group-hover:text-primary-600 transition-colors">
                    {project.title}
                  </h3>
                  <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
                    <div>
                      <span className="text-gray-500 dark:text-gray-400 block">{t('projects.loc')}</span>
                      <span className="font-semibold text-gray-800 dark:text-gray-200">{project.location}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400 block">{t('projects.cap')}</span>
                      <span className="font-semibold text-gray-800 dark:text-gray-200">{project.capacity}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-gray-500 dark:text-gray-400 block">{t('projects.date')}</span>
                      <span className="font-semibold text-gray-800 dark:text-gray-200">{project.date}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
