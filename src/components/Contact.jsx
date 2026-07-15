import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaWhatsapp, FaFileContract, FaIdCard } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const Contact = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for contacting Khushi Solar Panel. We will get back to you shortly.');
    setFormData({ name: '', phone: '', email: '', service: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4"
          >
            {t('contact.title1')} <span className="text-primary-600 dark:text-primary-500">{t('contact.title2')}</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-accent-500 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 space-y-8"
          >
            <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700 h-full">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">{t('contact.info')}</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 rounded-full flex items-center justify-center flex-shrink-0 text-xl">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200">Head Office</h4>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">B-161, RK Puram, Kota Raj.</p>
                    
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200 mt-3">Branch</h4>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">Rawatbhatta main road, nayaganv kota, Raj.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 rounded-full flex items-center justify-center flex-shrink-0 text-xl">
                    <FaPhoneAlt />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200">{t('contact.phone')}</h4>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">+91 9667744774</p>
                    <p className="text-gray-600 dark:text-gray-400">+91 8619118467</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 rounded-full flex items-center justify-center flex-shrink-0 text-xl">
                    <FaEnvelope />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200">{t('contact.email')}</h4>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">info@khushisolarpanel.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 rounded-full flex items-center justify-center flex-shrink-0 text-xl">
                    <FaIdCard />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200">GSTIN</h4>
                    <p className="text-gray-600 dark:text-gray-400 mt-1 uppercase">08ARBPN9229N3Z4</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 rounded-full flex items-center justify-center flex-shrink-0 text-xl">
                    <FaFileContract />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200">License No.</h4>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">15592</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-xl overflow-hidden h-64 bg-gray-200 dark:bg-gray-700 relative">
                <iframe 
                  src="https://maps.google.com/maps?q=B-161,%20RK%20Puram,%20Kota%20Raj&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps Location"
                  className="absolute inset-0"
                ></iframe>
              </div>

              <div className="mt-8 flex gap-4">
                <a href="tel:+919667744774" className="flex-1 bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-full font-semibold transition-colors flex items-center justify-center gap-2">
                  <FaPhoneAlt /> {t('contact.call')}
                </a>
                <a href="https://wa.me/919667744774" target="_blank" rel="noopener noreferrer" className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-full font-semibold transition-colors flex items-center justify-center gap-2">
                  <FaWhatsapp className="text-xl" /> {t('contact.wa')}
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">{t('contact.reqQuote')}</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">{t('contact.yName')}</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow"
                    placeholder="John Doe"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">{t('contact.yPhone')}</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow"
                      placeholder="+91"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">{t('contact.email')}</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">{t('contact.sReq')}</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow"
                  >
                    <option value="" disabled>Select a service</option>
                    <option value="Residential">Residential Rooftop Solar</option>
                    <option value="Commercial">Commercial Rooftop Solar</option>
                    <option value="Industrial">Industrial Solar Plant</option>
                    <option value="Agricultural">Agricultural Solar Pump</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">{t('contact.msg')}</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow"
                    placeholder="Tell us about your requirements..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary-600 hover:bg-primary-700 text-white py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-primary-600/30"
                >
                  {t('contact.submit')}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
