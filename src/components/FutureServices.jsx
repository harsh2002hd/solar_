import React from 'react';
import { motion } from 'framer-motion';
import { FaBatteryFull, FaProjectDiagram, FaTools, FaChargingStation, FaSolarPanel } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const FutureServices = () => {
  const { t } = useTranslation();
  const futureItems = [
    { title: t('future.item1'), icon: <FaBatteryFull /> },
    { title: t('future.item2'), icon: <FaProjectDiagram /> },
    { title: t('future.item3'), icon: <FaTools /> },
    { title: t('future.item4'), icon: <FaChargingStation /> },
    { title: t('future.item5'), icon: <FaSolarPanel /> },
  ];

  return (
    <section className="py-20 relative overflow-hidden bg-gray-900 text-white">
      <div className="absolute inset-0 z-0">
        <img
          src="/images/future_energy.png"
          alt="Future of renewable energy"
          className="w-full h-full object-cover opacity-20 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-primary-900/40"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/3">
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold mb-6"
            >
              {t('future.title1')} <br />
              <span className="text-primary-500 text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">
                {t('future.title2')}
              </span>
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-24 h-1 bg-accent-500 rounded-full mb-6"
            ></motion.div>
            <motion.p
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-300 text-lg leading-relaxed"
            >
              {t('future.desc')}
            </motion.p>
          </div>

          <div className="lg:w-2/3 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {futureItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl flex items-center gap-4 hover:bg-white/20 transition-colors group cursor-pointer"
                >
                  <div className="p-3 bg-primary-500/20 text-primary-400 rounded-lg group-hover:scale-110 transition-transform group-hover:bg-primary-500 group-hover:text-white">
                    <div className="text-2xl">{item.icon}</div>
                  </div>
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FutureServices;
