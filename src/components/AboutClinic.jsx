import React from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiShield, FiHeart, FiTarget, FiStar, FiAward, FiUsers } = FiIcons;

const AboutClinic = () => {
  const values = [
    {
      icon: FiShield,
      title: 'Do No Harm Philosophy',
      description: 'Our foundation principle of Primum Non Nocere guides every treatment decision.'
    }, 
    {
      icon: FiUsers,
      title: 'Inclusive Excellence',
      description: 'Welcoming all patients with personalized care that respects individual needs.'
    },
    {
      icon: FiHeart,
      title: 'Patient-First Approach',
      description: 'Your satisfaction and well-being are our highest priorities in every interaction.'
    },
    {
      icon: FiTarget,
      title: 'Authentic Beauty',
      description: 'Enhancing natural beauty while promoting self-acceptance and confidence.'
    }
  ];

  return (
    <section id="about" className="section bg-gradient-to-br from-primary-color/5 to-secondary-color/10 relative">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-luxury-gold/5"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-primary-color/5"></div>
        <div className="absolute top-1/3 left-1/3 w-32 h-32 rounded-full bg-secondary-color/10"></div>
      </div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            className="space-y-6 sm:space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-4 sm:space-y-6">
              <motion.div
                className="inline-flex items-center space-x-2 bg-primary-color/10 px-4 py-2 rounded-full text-sm font-medium text-primary-color"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
              >
                <SafeIcon icon={FiAward} className="w-4 h-4" />
                <span>Excellence in Dermatology</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-text-dark leading-tight">
                  About House of Skin
                </h2>
                <div className="h-1 w-24 bg-luxury-gold mt-4 sm:mt-6 mb-4 sm:mb-6 rounded-full"></div>
              </motion.div>

              <p className="text-base sm:text-lg text-text-light leading-relaxed">
                At House of Skin, we believe that exceptional dermatological care begins with understanding and respecting each patient's unique needs. Our clinic is built on the timeless medical principle of "Primum Non Nocere" - Do No Harm.
              </p>

              <p className="text-text-light leading-relaxed">
                We combine advanced medical expertise with a compassionate approach, creating an inclusive environment where beauty comes from within and authentic self-acceptance is celebrated. Every treatment is carefully tailored to enhance your natural beauty while prioritizing your safety and well-being.
              </p>
            </div>

            {/* Mission Statement */}
            <motion.div
              className="glass-effect p-4 sm:p-6 rounded-2xl border border-luxury-gold/20 shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-3 mb-2 sm:mb-3">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-luxury-gold/20 rounded-full flex items-center justify-center">
                  <SafeIcon icon={FiShield} className="w-3 h-3 sm:w-4 sm:h-4 text-luxury-gold" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-primary-color">Our Mission</h3>
              </div>
              <p className="text-text-dark leading-relaxed">
                To provide world-class dermatological care that honors the principle of "Do No Harm" while delivering exceptional results that enhance both skin health and patient confidence.
              </p>
            </motion.div>
          </motion.div>

          {/* Values Grid */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  className="luxury-card group cursor-pointer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 8 }}
                >
                  <div className="flex items-start space-x-4">
                    <motion.div
                      className="relative w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0"
                      whileHover={{ rotate: 5 }}
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-primary-color to-secondary-color rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <SafeIcon icon={value.icon} className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      </div>
                      {/* Gold accent */}
                      <div className="absolute -inset-1 border border-luxury-gold/30 rounded-xl rotate-12 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </motion.div>

                    <div className="flex-1">
                      <h4 className="text-base sm:text-lg font-semibold text-text-dark group-hover:text-primary-color transition-colors mb-1 sm:mb-2">
                        {value.title}
                      </h4>
                      <p className="text-text-light text-xs sm:text-sm leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutClinic;