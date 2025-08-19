import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiStar, FiChevronLeft, FiChevronRight, FiQuote } = FiIcons;

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Priya Sharma',
      age: 28,
      treatment: 'Acne Treatment',
      rating: 5,
      text: "Dr. and the team at House of Skin completely transformed my skin. Their 'Do No Harm' approach gave me confidence that I was in safe hands. The results exceeded my expectations!",
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      name: 'Rajesh Kumar',
      age: 45,
      treatment: 'Psoriasis Management',
      rating: 5,
      text: "After years of struggling with psoriasis, I finally found relief at House of Skin. The personalized treatment plan and compassionate care made all the difference.",
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      name: 'Anita Patel',
      age: 35,
      treatment: 'Anti-Aging Treatment',
      rating: 5,
      text: "The aesthetic treatments here are top-notch. I love how they enhanced my natural beauty without making me look artificial. Truly professional and caring staff.",
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      name: 'Vikram Singh',
      age: 32,
      treatment: 'Hair Restoration',
      rating: 5,
      text: "The hair restoration treatment gave me back my confidence. The team was supportive throughout the entire process and the results speak for themselves.",
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      name: 'Meera Gupta',
      age: 29,
      treatment: 'Pigmentation Therapy',
      rating: 5,
      text: "My pigmentation issues were bothering me for years. The treatment at House of Skin was gentle yet effective. I'm so happy with my clearer, more even skin tone.",
      image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section className="section bg-gradient-to-br from-luxury-cream to-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-primary-color/5"></div>
        <div className="absolute bottom-40 right-20 w-80 h-80 rounded-full bg-secondary-color/10"></div>
        <div className="absolute top-40 right-1/3 w-6 h-6 rounded-full bg-luxury-gold/20"></div>
        <div className="absolute top-1/2 left-1/4 w-4 h-4 rounded-full bg-primary-color/20"></div>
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
            className="w-16 h-1 bg-luxury-gold mx-auto mb-6"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          />
          <h2 className="section-title">Patient Success Stories</h2>
          <p className="section-subtitle">
            Hear from our satisfied patients who have experienced the 
            exceptional care and transformative results at House of Skin.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main Testimonial */}
          <div className="relative bg-white rounded-3xl p-6 sm:p-8 md:p-12 shadow-xl overflow-hidden border border-luxury-gold/20">
            {/* Gold corner accents */}
            <div className="absolute top-0 left-0 w-12 sm:w-16 h-12 sm:h-16 border-t-2 border-l-2 border-luxury-gold/30 rounded-tl-3xl"></div>
            <div className="absolute bottom-0 right-0 w-12 sm:w-16 h-12 sm:h-16 border-b-2 border-r-2 border-luxury-gold/30 rounded-br-3xl"></div>
            
            {/* Quote Icon */}
            <motion.div
              className="absolute top-6 right-6 text-luxury-gold/30 hidden sm:block"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              <SafeIcon icon={FiQuote} className="w-12 h-12 sm:w-16 sm:h-16" />
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                className="space-y-4 sm:space-y-6"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
              >
                {/* Rating */}
                <div className="flex justify-center space-x-1">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <SafeIcon icon={FiStar} className="w-5 h-5 sm:w-6 sm:h-6 text-luxury-gold fill-current" />
                    </motion.div>
                  ))}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-lg sm:text-xl md:text-2xl text-text-dark leading-relaxed text-center font-medium italic">
                  "{testimonials[currentIndex].text}"
                </blockquote>

                {/* Patient Info */}
                <div className="flex items-center justify-center space-x-4 pt-4 sm:pt-6">
                  <motion.div
                    className="relative w-12 h-12 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-luxury-gold/30 p-0.5"
                    whileHover={{ scale: 1.1 }}
                  >
                    <img
                      src={testimonials[currentIndex].image}
                      alt={testimonials[currentIndex].name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </motion.div>
                  <div className="text-center">
                    <h4 className="font-semibold text-text-dark text-base sm:text-lg">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-text-light text-xs sm:text-sm">
                      Age {testimonials[currentIndex].age} • {testimonials[currentIndex].treatment}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center space-x-4 mt-6 sm:mt-8">
            <motion.button
              onClick={prevTestimonial}
              className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-primary-color hover:bg-primary-color hover:text-white transition-colors border border-luxury-gold/20"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <SafeIcon icon={FiChevronLeft} className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.button>
            
            <motion.button
              onClick={nextTestimonial}
              className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-primary-color hover:bg-primary-color hover:text-white transition-colors border border-luxury-gold/20"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <SafeIcon icon={FiChevronRight} className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-4 sm:mt-6">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-luxury-gold' : 'bg-neutral-medium'
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;