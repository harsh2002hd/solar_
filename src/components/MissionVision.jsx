import React from 'react';
import { motion } from 'framer-motion';
import { FaBullseye, FaEye } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const MissionVision = () => {
  const { t } = useTranslation();
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-8 md:p-12 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-primary-100 dark:bg-primary-900/30 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative z-10 flex flex-col items-start space-y-4">
              <div className="p-4 bg-primary-100 dark:bg-primary-900/50 text-primary-600 dark:text-primary-400 rounded-2xl">
                <FaBullseye className="text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{t('mission.missionTitle')}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                {t('mission.missionDesc')}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-8 md:p-12 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-secondary-100 dark:bg-secondary-900/30 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative z-10 flex flex-col items-start space-y-4">
              <div className="p-4 bg-secondary-100 dark:bg-secondary-900/50 text-secondary-600 dark:text-secondary-400 rounded-2xl">
                <FaEye className="text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{t('mission.visionTitle')}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                {t('mission.visionDesc')}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
