import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiAward, FiShield, FiUsers, FiClock, FiTrendingUp, FiHeart, FiPlus, FiMinus, FiArrowRight } = FiIcons;

const WhyChooseUs = () => {
  const [expandedFeature, setExpandedFeature] = useState(null);

  const toggleFeature = (index) => {
    if (expandedFeature === index) {
      setExpandedFeature(null);
    } else {
      setExpandedFeature(index);
    }
  };

  const features = [
    {
      icon: FiAward,
      title: 'Advanced Facilities',
      description: 'State-of-the-art dermatology equipment and modern treatment facilities for optimal patient care.',
      image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      details: 'Our clinic is equipped with the latest medical-grade technology, including laser systems, diagnostic tools, and treatment rooms designed for maximum comfort and efficacy. All equipment undergoes rigorous maintenance and sterilization protocols to ensure patient safety.'
    },
    {
      icon: FiShield,
      title: 'Expert Credentials',
      description: 'Board-certified dermatologist with extensive experience in clinical and aesthetic treatments.',
      image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      details: 'Our lead dermatologist has completed specialized training at top medical institutions and holds multiple certifications in advanced dermatological procedures. The entire medical team regularly participates in continuing education to stay at the forefront of skin health innovations.'
    },
    {
      icon: FiUsers,
      title: 'Inclusive Care',
      description: 'Welcoming environment for all demographics with personalized treatment approaches.',
      image: 'https://images.unsplash.com/photo-1571844307880-751c6d86f3f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      details: 'We recognize that every patient has unique skin concerns and needs. Our treatments are customized to address diverse skin types, tones, and conditions. Our staff is trained in cultural competency to ensure respectful care for everyone who visits our clinic.'
    },
    {
      icon: FiHeart,
      title: 'Safety-First Philosophy',
      description: 'Primum Non Nocere - our commitment to "Do No Harm" guides every treatment decision.',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      details: 'Before recommending any treatment, we conduct thorough consultations and assessments to determine the most appropriate and lowest-risk options. We follow strict safety protocols and only use products and techniques with established safety profiles and clinical evidence.'
    },
    {
      icon: FiClock,
      title: '24/7 Premium Support',
      description: 'Round-the-clock availability for urgent consultations and post-treatment care.',
      image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      details: 'Our dedicated support team is available day and night to address urgent concerns or questions. For post-procedure care, patients receive detailed instructions and direct contact information for their treating physician to ensure continuous care and monitoring.'
    },
    {
      icon: FiTrendingUp,
      title: 'Proven Results',
      description: 'Track record of successful treatments with high patient satisfaction rates.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      details: 'We maintain detailed records of treatment outcomes and regularly survey patients about their experiences. Our satisfaction metrics consistently exceed industry standards, with over 95% of patients reporting they would recommend our services to friends and family.'
    }
  ];

  const stats = [
    { number: '2,000+', label: 'Happy Patients' },
    { number: '4+', label: 'Years Experience' },
    { number: '20+', label: 'Treatment Types' },
    { number: '90%', label: 'Satisfaction Rate' }
  ];

  return (
    <section className="section bg-gradient-to-b from-white via-neutral-light to-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-color/5 rounded-full transform translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary-color/10 rounded-full transform -translate-x-1/3 translate-y-1/3"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-px bg-luxury-gold/20"></div>

      <div className="container relative z-10">
        <motion.div
          className="text-center mb-16"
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
          <h2 className="section-title">Why Choose House of Skin</h2>
          <p className="section-subtitle">
            Experience the difference of patient-centered dermatology care with our 
            commitment to excellence, safety, and inclusive treatment approaches.
          </p>
        </motion.div>

        {/* Featured Image Showcase */}
        <motion.div 
          className="relative w-full h-64 sm:h-96 mb-16 rounded-3xl overflow-hidden shadow-xl border border-luxury-gold/20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img 
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Premium dermatology care" 
            className="w-full h-full object-cover"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-primary-color/80 to-transparent flex flex-col justify-end p-6 sm:p-10">
            <motion.div 
              className="max-w-3xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                Excellence in Dermatology
              </h3>
              <p className="text-white/90 text-base sm:text-lg mb-6">
                Our commitment to exceptional care has made us the preferred choice for patients seeking 
                comprehensive skin health solutions delivered with compassion and expertise.
              </p>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                <motion.div 
                  className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-white border border-white/30"
                  whileHover={{ scale: 1.05 }}
                >
                  <SafeIcon icon={FiShield} className="w-4 h-4 inline mr-2" />
                  Safety First
                </motion.div>
                <motion.div 
                  className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-white border border-white/30"
                  whileHover={{ scale: 1.05 }}
                >
                  <SafeIcon icon={FiAward} className="w-4 h-4 inline mr-2" />
                  Award-Winning Care
                </motion.div>
                <motion.div 
                  className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-white border border-white/30"
                  whileHover={{ scale: 1.05 }}
                >
                  <SafeIcon icon={FiUsers} className="w-4 h-4 inline mr-2" />
                  Patient-Centered
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Features Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className={`bg-white rounded-2xl overflow-hidden shadow-lg border transition-all duration-300 ${
                expandedFeature === index ? 'border-luxury-gold scale-[1.02]' : 'border-neutral-medium hover:border-luxury-gold/30'
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div 
                className="flex cursor-pointer"
                onClick={() => toggleFeature(index)}
              >
                {/* Image Section - Only visible when expanded */}
                <AnimatePresence>
                  {expandedFeature === index && (
                    <motion.div 
                      className="w-1/3 hidden sm:block"
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: '33.333%' }}
                      exit={{ opacity: 0, width: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="h-full relative">
                        <img 
                          src={feature.image} 
                          alt={feature.title} 
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-primary-color/60 to-transparent"></div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                {/* Content */}
                <div className={`p-5 sm:p-6 flex-1 flex items-center ${expandedFeature === index ? 'bg-gradient-to-br from-white to-neutral-light' : ''}`}>
                  <div className="flex items-start space-x-4 w-full">
                    {/* Icon */}
                    <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0">
                      <div className={`w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-primary-color to-secondary-color rounded-xl flex items-center justify-center transition-transform duration-300 ${expandedFeature === index ? 'scale-110' : ''}`}>
                        <SafeIcon icon={feature.icon} className="w-6 h-6 text-white" />
                      </div>
                      <motion.div 
                        className="absolute -inset-1 border border-luxury-gold/30 rounded-xl rotate-12 opacity-0"
                        animate={{ opacity: expandedFeature === index ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                      ></motion.div>
                    </div>
                    
                    {/* Text Content */}
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h3 className={`text-lg sm:text-xl font-semibold transition-colors duration-300 ${expandedFeature === index ? 'text-primary-color' : 'text-text-dark'}`}>
                          {feature.title}
                        </h3>
                        <button className="w-6 h-6 rounded-full flex items-center justify-center bg-neutral-light text-primary-color">
                          <SafeIcon icon={expandedFeature === index ? FiMinus : FiPlus} className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-text-light text-sm sm:text-base mt-1">
                        {feature.description}
                      </p>
                      
                      {/* Expanded Content */}
                      <AnimatePresence>
                        {expandedFeature === index && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="pt-4 mt-4 border-t border-neutral-medium">
                              <p className="text-text-dark text-sm">
                                {feature.details}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Statistics */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 mt-20 pt-16 border-t border-neutral-medium relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          {/* Gold accent line */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-12 py-2 rounded-full border border-luxury-gold/20">
            <div className="h-1 w-24 bg-gradient-to-r from-luxury-gold/30 via-luxury-gold to-luxury-gold/30 rounded-full"></div>
          </div>

          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center relative group"
              whileHover={{ y: -8 }}
            >
              <div className="bg-white p-6 rounded-xl shadow-lg border border-neutral-medium group-hover:border-luxury-gold/30 transition-colors relative z-10">
                <motion.div
                  className="text-3xl sm:text-4xl font-bold gold-gradient mb-2"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  {stat.number}
                </motion.div>
                <div className="text-text-light font-medium">
                  {stat.label}
                </div>
              </div>
              
              {/* Decorative background circle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-luxury-gold/5 blur-xl group-hover:bg-luxury-gold/10 transition-colors"></div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.a
            href="#contact"
            className="btn btn-primary text-lg px-10 py-4 shadow-xl inline-flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Experience the Difference</span>
            <SafeIcon icon={FiArrowRight} className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;