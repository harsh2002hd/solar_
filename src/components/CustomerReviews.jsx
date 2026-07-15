import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { FaStar, FaQuoteLeft, FaGoogle } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import 'swiper/css';
import 'swiper/css/pagination';

const CustomerReviews = () => {
  const { t } = useTranslation();
  const reviews = [
    {
      id: 1,
      name: 'Ramesh Sharma',
      location: 'Kota',
      text: 'Khushi Solar Panel provided excellent service. The team was highly professional and the installation of our 5kW system was seamless. Highly recommend!',
      rating: 5,
      image: 'https://ui-avatars.com/api/?name=Ramesh+Sharma&background=0D8ABC&color=fff',
    },
    {
      id: 2,
      name: 'Sunita Verma',
      location: 'Bundi',
      text: 'We are very happy with the solar water pump installed at our farm. It works perfectly and is saving us a lot on diesel costs. Great work by the team.',
      rating: 5,
      image: 'https://ui-avatars.com/api/?name=Sunita+Verma&background=22c55e&color=fff',
    },
    {
      id: 3,
      name: 'Vikram Singh',
      location: 'Jhalawar',
      text: 'Transparent pricing and timely completion. They helped us with all the PM Surya Ghar documentation as well. Truly a reliable solar company.',
      rating: 5,
      image: 'https://ui-avatars.com/api/?name=Vikram+Singh&background=eab308&color=fff',
    },
    {
      id: 4,
      name: 'Meena Gupta',
      location: 'Kota',
      text: 'From the first site survey to the final handover, the experience was top-notch. Quality products and neat installation.',
      rating: 5,
      image: 'https://ui-avatars.com/api/?name=Meena+Gupta&background=ef4444&color=fff',
    }
  ];

  return (
    <section id="reviews" className="py-20 bg-primary-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4"
          >
            {t('reviews.title1')} <span className="text-primary-600 dark:text-primary-500">{t('reviews.title2')}</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-accent-500 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="max-w-5xl mx-auto">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            className="pb-16"
          >
            {reviews.map((review) => (
              <SwiperSlide key={review.id}>
                <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 h-full flex flex-col">
                  <FaQuoteLeft className="text-primary-200 dark:text-primary-900/50 text-4xl mb-4" />
                  <p className="text-gray-600 dark:text-gray-300 italic flex-grow mb-6">"{review.text}"</p>
                  
                  <div className="flex items-center gap-4 mt-auto">
                    <img
                      src={review.image}
                      alt={review.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-primary-500"
                    />
                    <div>
                      <h4 className="font-bold text-gray-800 dark:text-white">{review.name}</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{review.location}</p>
                      <div className="flex text-accent-500 text-sm mt-1">
                        {[...Array(review.rating)].map((_, i) => (
                          <FaStar key={i} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <div className="inline-flex items-center gap-3 bg-white dark:bg-gray-800 px-6 py-3 rounded-full shadow-md border border-gray-100 dark:border-gray-700">
              <FaGoogle className="text-blue-500 text-2xl" />
              <div className="text-left">
                <div className="text-sm font-semibold text-gray-800 dark:text-white">{t('reviews.exc')}</div>
                <div className="flex text-accent-500 text-xs">
                  <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                </div>
              </div>
              <div className="text-gray-500 dark:text-gray-400 text-sm border-l border-gray-200 dark:border-gray-600 pl-3 ml-1">
                {t('reviews.based')}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;
