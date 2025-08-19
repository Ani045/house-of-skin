import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiGift, FiClock, FiStar, FiArrowRight, FiCheck } = FiIcons;

const SeasonalOffer = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 15,
    hours: 8,
    minutes: 30,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const offers = [
    {
      title: 'Winter Skin Revival Package',
      originalPrice: '₹25,000',
      discountedPrice: '₹18,000',
      discount: '28% OFF',
      description: 'Complete skin rejuvenation with chemical peels, hydrafacial, and vitamin infusion therapy.',
      features: ['3 Chemical Peels', 'Hydrafacial Treatment', 'Vitamin C Infusion', 'Free Consultation']
    },
    {
      title: 'Anti-Aging Combo',
      originalPrice: '₹35,000',
      discountedPrice: '₹24,500',
      discount: '30% OFF',
      description: 'Advanced anti-aging treatment combining Botox, dermal fillers, and skin tightening.',
      features: ['Botox Treatment', 'Dermal Fillers', 'RF Skin Tightening', '6-Month Follow-up']
    },
    {
      title: 'Acne Complete Care',
      originalPrice: '₹20,000',
      discountedPrice: '₹14,000',
      discount: '30% OFF',
      description: 'Comprehensive acne treatment program with laser therapy and customized skincare.',
      features: ['Laser Acne Treatment', 'Custom Skincare Kit', 'Monthly Check-ups', 'Diet Consultation']
    }
  ];

  return (
    <section className="section bg-gradient-to-br from-primary-color/5 via-luxury-cream to-secondary-color/10 relative">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-primary-color/10"></div>
        <div className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-secondary-color/20"></div>
        <div className="absolute top-1/3 left-1/3 w-32 h-32 rounded-full bg-luxury-gold/5"></div>
      </div>
      
      <div className="container relative z-10">
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center space-x-2 bg-primary-color text-white px-4 py-2 rounded-full text-sm font-medium mb-4 shadow-lg"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            <SafeIcon icon={FiGift} className="w-4 h-4" />
            <span>Limited Time Offer</span>
          </motion.div>
          
          <motion.div 
            className="w-16 h-1 bg-luxury-gold mx-auto mb-6"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          />
          
          <h2 className="section-title">Winter Special Packages</h2>
          <p className="section-subtitle">
            Take advantage of our exclusive seasonal offers designed to help your skin 
            look its best during the winter months. Limited time only!
          </p>
        </motion.div>

        {/* Countdown Timer */}
        <motion.div
          className="bg-white rounded-2xl p-4 sm:p-6 shadow-xl mb-8 sm:mb-12 max-w-2xl mx-auto border border-luxury-gold/20 relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {/* Gold corner accents */}
          <div className="absolute top-0 left-0 w-8 sm:w-12 h-8 sm:h-12 border-t-2 border-l-2 border-luxury-gold/30 rounded-tl-2xl"></div>
          <div className="absolute bottom-0 right-0 w-8 sm:w-12 h-8 sm:h-12 border-b-2 border-r-2 border-luxury-gold/30 rounded-br-2xl"></div>
          
          <div className="text-center space-y-3 sm:space-y-4">
            <div className="flex items-center justify-center space-x-2 text-primary-color">
              <SafeIcon icon={FiClock} className="w-4 sm:w-5 h-4 sm:h-5" />
              <span className="font-semibold">Offer Ends In:</span>
            </div>
            
            <div className="grid grid-cols-4 gap-2 sm:gap-4">
              {Object.entries(timeLeft).map(([unit, value]) => (
                <motion.div
                  key={unit}
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="bg-gradient-to-r from-primary-color to-primary-color/80 text-white text-lg sm:text-2xl font-bold py-2 sm:py-3 px-1 sm:px-2 rounded-lg mb-1 sm:mb-2 shadow-lg">
                    {value.toString().padStart(2, '0')}
                  </div>
                  <div className="text-xs sm:text-sm text-text-light capitalize">
                    {unit}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-8 sm:mb-12">
          {offers.map((offer, index) => (
            <motion.div
              key={index}
              className="luxury-card group cursor-pointer relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
            >
              {/* Discount Badge */}
              <motion.div
                className="absolute -top-3 -right-3 bg-gradient-to-r from-luxury-gold to-luxury-gold/80 text-text-dark px-3 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-bold transform rotate-12 shadow-lg"
                whileHover={{ rotate: 0 }}
              >
                {offer.discount}
              </motion.div>

              <div className="space-y-4 sm:space-y-6">
                {/* Header */}
                <div className="space-y-2 sm:space-y-3">
                  <h3 className="text-lg sm:text-xl font-bold text-text-dark group-hover:text-primary-color transition-colors">
                    {offer.title}
                  </h3>
                  <p className="text-text-light text-sm">
                    {offer.description}
                  </p>
                </div>

                {/* Pricing */}
                <div className="space-y-1 sm:space-y-2">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl sm:text-3xl font-bold gold-gradient">
                      {offer.discountedPrice}
                    </span>
                    <span className="text-base sm:text-lg text-text-light line-through">
                      {offer.originalPrice}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-green-600 font-medium">
                    Save ₹{parseInt(offer.originalPrice.replace('₹', '').replace(',', '')) - parseInt(offer.discountedPrice.replace('₹', '').replace(',', ''))}
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-2 sm:space-y-3">
                  <h4 className="font-semibold text-text-dark">Package Includes:</h4>
                  <ul className="space-y-1.5 sm:space-y-2">
                    {offer.features.map((feature, featureIndex) => (
                      <motion.li
                        key={featureIndex}
                        className="flex items-center space-x-2 text-xs sm:text-sm text-text-dark"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: (index * 0.1) + (featureIndex * 0.05) }}
                        viewport={{ once: true }}
                      >
                        <div className="w-4 sm:w-5 h-4 sm:h-5 bg-luxury-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <SafeIcon icon={FiCheck} className="w-2.5 sm:w-3 h-2.5 sm:h-3 text-luxury-gold" />
                        </div>
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <motion.a
                  href="#contact"
                  className="btn btn-gold w-full justify-center shadow-lg text-sm sm:text-base"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Book This Package
                  <SafeIcon icon={FiArrowRight} className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Terms & Conditions */}
        <motion.div
          className="text-center text-xs sm:text-sm text-text-light glass-effect p-4 sm:p-6 rounded-xl border border-luxury-gold/20 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="mb-2">
            <strong>Terms & Conditions:</strong> Offers valid until the countdown expires. 
            Cannot be combined with other promotions. Book consultation to discuss suitability.
          </p>
          <p>
            Package prices include all mentioned treatments. Additional treatments may incur extra charges.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SeasonalOffer;