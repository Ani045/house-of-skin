import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiActivity, FiStar, FiZap, FiVideo, FiArrowRight, FiCheck, FiChevronRight } = FiIcons;

const TreatmentsOverview = () => {
  const [activeTab, setActiveTab] = useState(0);

  const treatments = [
    {
      icon: FiActivity,
      title: 'Clinical Dermatology',
      description: 'Comprehensive medical treatment for skin conditions, disorders, and diseases.',
      services: [
        'Acne Treatment',
        'Eczema Care',
        'Psoriasis Management',
        'Skin Cancer Screening'
      ],
      image: 'Clinical -ermatology.png',
      color: ' from-primary-color to-primary-color/90'
    },
    {
      icon: FiStar,
      title: 'Aesthetic Treatments',
      description: 'Advanced cosmetic procedures for skin enhancement and anti-aging.',
      services: [
        'Botox & Fillers',
        'Chemical Peels',
        'Laser Therapy',
        'Microneedling'
      ],
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-primary-color to-primary-color/90'
    },
    {
      icon: FiZap,
      title: 'Specialized Services',
      description: 'Unique treatment solutions tailored to specific skin concerns.',
      services: [
        'Hair Restoration',
        'Scar Treatment',
        'Pigmentation Therapy',
        'Mole Removal'
      ],
      image: 'Specialized-Services.png',
      color: 'from-primary-color to-primary-color/90'
    },
    {
      icon: FiVideo,
      title: 'Virtual Consultations',
      description: 'Convenient online consultations for follow-ups and initial assessments.',
      services: [
        'Online Diagnosis',
        'Treatment Follow-up',
        'Skincare Guidance',
        'Emergency Consults'
      ],
      image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-primary-color to-primary-color/90'
    }
  ];

  return (
    <section id="treatments" className="section bg-gradient-to-br from-white via-luxury-cream/30 to-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-10 w-32 h-32 rounded-full bg-secondary-color/10"></div>
        <div className="absolute top-20 left-20 w-16 h-16 rounded-full bg-primary-color/5"></div>
        <div className="absolute bottom-20 right-1/4 w-24 h-24 rounded-full bg-luxury-gold/5"></div>
        <div className="absolute -bottom-10 -left-10 w-80 h-80 rounded-full bg-primary-color/5"></div>
      </div>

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
          <h2 className="section-title">Our Treatment Services</h2>
          <p className="section-subtitle">
            Comprehensive dermatology solutions combining medical expertise with 
            aesthetic excellence for all your skin health needs.
          </p>
        </motion.div>

        {/* Treatment Tabs */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
          {/* Tab Navigation - Vertical for large screens, Horizontal for small screens */}
          <motion.div 
            className="lg:w-1/3 w-full overflow-x-auto pb-4 lg:pb-0 flex lg:flex-col gap-3 sm:gap-4"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {treatments.map((treatment, index) => (
              <motion.button
                key={index}
                className={`flex items-center p-4 sm:p-5 rounded-2xl shadow-md border transition-all duration-300 min-w-[200px] sm:min-w-0 ${
                  activeTab === index 
                    ? 'bg-gradient-to-r from-primary-color to-primary-color/90 text-white border-primary-color/50' 
                    : 'bg-white hover:bg-primary-color/5 text-text-dark border-neutral-medium'
                }`}
                onClick={() => setActiveTab(index)}
                whileHover={{ x: activeTab === index ? 0 : 8 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4 flex-shrink-0 bg-gradient-to-r ${
                  activeTab === index ? 'from-white/20 to-white/10' : treatment.color
                }`}>
                  <SafeIcon 
                    icon={treatment.icon} 
                    className={`w-6 h-6 ${activeTab === index ? 'text-white' : 'text-white'}`} 
                  />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-sm sm:text-base">{treatment.title}</h3>
                  <p className={`text-xs truncate max-w-xs ${activeTab === index ? 'text-white/80' : 'text-text-light'}`}>
                    {treatment.description.substring(0, 25)}...
                  </p>
                </div>
                {activeTab === index && (
                  <SafeIcon 
                    icon={FiChevronRight} 
                    className="w-5 h-5 ml-auto lg:block hidden" 
                  />
                )}
              </motion.button>
            ))}
          </motion.div>

          {/* Treatment Content */}
          <motion.div 
            className="lg:w-2/3 w-full"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <AnimatePresence mode="wait">
              {treatments.map((treatment, index) => (
                activeTab === index && (
                  <motion.div
                    key={index}
                    className="bg-white rounded-3xl overflow-hidden shadow-xl border border-luxury-gold/20"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    {/* Image */}
                    <div className="relative h-56 sm:h-72 overflow-hidden">
                      <img 
                        src={treatment.image} 
                        alt={treatment.title} 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                        <div className="p-6 sm:p-8">
                          <motion.div 
                            className="inline-flex items-center space-x-2 bg-luxury-gold/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-medium mb-2 shadow-lg"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.3 }}
                          >
                            <SafeIcon icon={treatment.icon} className="w-3 h-3" />
                            <span>Premium Care</span>
                          </motion.div>
                          <h3 className="text-xl sm:text-2xl font-bold text-white">{treatment.title}</h3>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 sm:p-8">
                      <p className="text-text-light mb-6">{treatment.description}</p>
                      
                      <h4 className="font-semibold text-text-dark mb-4">Our Services Include:</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
                        {treatment.services.map((service, serviceIndex) => (
                          <motion.div
                            key={serviceIndex}
                            className="flex items-center space-x-3 p-3 rounded-lg bg-neutral-light border border-neutral-medium group hover:border-luxury-gold/40 transition-colors"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 + serviceIndex * 0.1 }}
                            whileHover={{ y: -2, backgroundColor: 'rgba(212, 175, 55, 0.05)' }}
                          >
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-gradient-to-r ${treatment.color}`}>
                              <SafeIcon icon={FiCheck} className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-text-dark font-medium">{service}</span>
                          </motion.div>
                        ))}
                      </div>
                      
                      {/* CTA */}
                      <motion.a
                        href="#contact"
                        className="inline-flex items-center space-x-2 btn btn-primary w-full sm:w-auto justify-center sm:justify-start"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span>Book {treatment.title}</span>
                        <SafeIcon icon={FiArrowRight} className="w-4 h-4" />
                      </motion.a>
                    </div>
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <motion.a
            href="#contact"
            className="btn btn-gold text-lg px-10 py-4 shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Book Your Consultation Today
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default TreatmentsOverview;