import React from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiCalendar, FiPhone, FiShield, FiHeart, FiUsers, FiAward } = FiIcons;

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-gradient-to-br from-neutral-light via-white to-secondary-color/20 pt-24">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary-color/5 rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-secondary-color/10 rounded-full"></div>
        <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-luxury-gold/5 rounded-full"></div>
        <motion.div
          className="absolute top-40 right-[15%] w-6 h-6 rounded-full bg-luxury-gold/30"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        ></motion.div>
        <motion.div
          className="absolute bottom-32 left-[20%] w-4 h-4 rounded-full bg-primary-color/30"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        ></motion.div>
      </div>

      <div className="container relative z-10">
        <div className="grid  grid-cols-1 lg:grid-cols-2 gap-48 jitems-center">
          {/* Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-6">
              <motion.div
                className="inline-flex items-center space-x-2 bg-secondary-color/30 px-4 py-2 rounded-full text-sm font-medium text-primary-color"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <SafeIcon icon={FiShield} className="w-4 h-4" />
                <span>Premium Care</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-dark leading-tight">
                  Expert Dermatology Care in{' '}
                  <span className="text-primary-color">Ludhiana</span>
                </h1>
                <div className="h-1 w-24 bg-luxury-gold mt-6 mb-6 rounded-full"></div>
              </motion.div>

              <motion.p
                className="text-lg sm:text-xl text-text-light max-w-xl leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Advanced dermatological treatments with a philosophy of safety-first care. 
                Welcoming all patients with compassionate, inclusive medical excellence.
              </motion.p>
            </div>

            {/* Trust Indicators */}
            <motion.div
              className="flex flex-wrap gap-4 text-sm"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center space-x-2 bg-white/80 backdrop-blur px-4 py-2 rounded-full shadow-md">
                <SafeIcon icon={FiUsers} className="w-5 h-5 text-primary-color" />
                <span>2,000+ Happy Patients</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/80 backdrop-blur px-4 py-2 rounded-full shadow-md">
                <SafeIcon icon={FiHeart} className="w-5 h-5 text-primary-color" />
                <span>24/7 Premium Support</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/80 backdrop-blur px-4 py-2 rounded-full shadow-md">
                <SafeIcon icon={FiAward} className="w-5 h-5 text-luxury-gold" />
                <span>Award-Winning Care</span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <motion.a
                href="#contact"
                className="btn btn-primary text-lg w-full sm:w-auto text-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <SafeIcon icon={FiCalendar} className="w-5 h-5" />
                Book Consultation
              </motion.a>
              <motion.a
                href="tel:+919876543210"
                className="btn btn-secondary text-lg w-full sm:w-auto text-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <SafeIcon icon={FiPhone} className="w-5 h-5" />
                Call Now
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
<div className="relative inline-block  p-4 rounded-3xl overflow-hidden">
  {/* Gold frame accent */}
  <div className="absolute inset-0 border-2 border-luxury-gold/20 rounded-3xl pointer-events-none"></div>

  <img
    src="dr-image.png"
    alt="Modern dermatology clinic interior"
    className="h-[32rem] w-auto object-cover rounded-3xl shadow-2xl"
  />
</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;