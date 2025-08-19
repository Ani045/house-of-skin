import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiX, FiChevronLeft, FiChevronRight, FiFilter } = FiIcons;

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = [
    { id: 'all', name: 'All Results' },
    { id: 'acne', name: 'Acne Treatment' },
    { id: 'aesthetic', name: 'Aesthetic Procedures' },
    { id: 'pigmentation', name: 'Pigmentation' },
    { id: 'antiaging', name: 'Anti-Aging' }
  ];

  const galleryItems = [
    {
      id: 1,
      category: 'acne',
      title: 'Acne Treatment Results',
      description: '6-month treatment program',
      beforeImage: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      afterImage: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 2,
      category: 'aesthetic',
      title: 'Botox Treatment',
      description: 'Forehead lines reduction',
      beforeImage: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      afterImage: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 3,
      category: 'pigmentation',
      title: 'Melasma Treatment',
      description: '4-month laser therapy',
      beforeImage: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      afterImage: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 4,
      category: 'antiaging',
      title: 'Skin Rejuvenation',
      description: 'Chemical peel series',
      beforeImage: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      afterImage: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 5,
      category: 'acne',
      title: 'Severe Acne Recovery',
      description: '8-month comprehensive treatment',
      beforeImage: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      afterImage: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 6,
      category: 'aesthetic',
      title: 'Dermal Fillers',
      description: 'Cheek enhancement',
      beforeImage: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      afterImage: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <section id="gallery" className="section bg-white">
      <div className="container">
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
          <h2 className="section-title">Before & After Gallery</h2>
          <p className="section-subtitle">
            Witness the transformative results achieved through our expert 
            dermatological treatments and personalized care approaches.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-3 sm:px-6 py-2 sm:py-3 rounded-full text-sm font-medium transition-all ${
                selectedCategory === category.id
                  ? 'bg-primary-color text-white shadow-lg'
                  : 'bg-white text-text-dark hover:bg-primary-color/10 border border-neutral-medium'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <SafeIcon icon={FiFilter} className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1 sm:mr-2" />
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          layout
        >
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                className="luxury-card group cursor-pointer overflow-hidden p-0 relative"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                onClick={() => setSelectedImage(item)}
                layout
              >
                {/* Gold corner accents */}
                <div className="absolute top-0 left-0 w-6 sm:w-8 h-6 sm:h-8 border-t-2 border-l-2 border-luxury-gold/40 rounded-tl-lg"></div>
                <div className="absolute top-0 right-0 w-6 sm:w-8 h-6 sm:h-8 border-t-2 border-r-2 border-luxury-gold/40 rounded-tr-lg"></div>
                <div className="absolute bottom-0 left-0 w-6 sm:w-8 h-6 sm:h-8 border-b-2 border-l-2 border-luxury-gold/40 rounded-bl-lg"></div>
                <div className="absolute bottom-0 right-0 w-6 sm:w-8 h-6 sm:h-8 border-b-2 border-r-2 border-luxury-gold/40 rounded-br-lg"></div>
                
                <div className="space-y-4">
                  {/* Before/After Images */}
                  <div className="relative overflow-hidden rounded-t-xl">
                    <div className="grid grid-cols-2">
                      {/* Before */}
                      <div className="relative">
                        <img
                          src={item.beforeImage}
                          alt="Before treatment"
                          className="w-full h-24 sm:h-32 md:h-36 object-cover"
                        />
                        <div className="absolute bottom-2 left-2 bg-black/70 text-white px-1 sm:px-2 py-0.5 sm:py-1 rounded text-xs font-medium">
                          Before
                        </div>
                      </div>
                      
                      {/* After */}
                      <div className="relative">
                        <img
                          src={item.afterImage}
                          alt="After treatment"
                          className="w-full h-24 sm:h-32 md:h-36 object-cover"
                        />
                        <div className="absolute bottom-2 right-2 bg-primary-color text-white px-1 sm:px-2 py-0.5 sm:py-1 rounded text-xs font-medium">
                          After
                        </div>
                      </div>
                    </div>
                    
                    {/* Diagonal divider */}
                    <div className="absolute top-0 left-1/2 h-full w-0.5 bg-white transform -translate-x-1/2 rotate-12"></div>
                  </div>

                  {/* Content */}
                  <div className="p-3 sm:p-4 space-y-2">
                    <h3 className="font-semibold text-text-dark group-hover:text-primary-color transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-text-light">
                      {item.description}
                    </p>
                    {/* <div className="pt-2">
                      <span className="inline-flex items-center space-x-1 text-luxury-gold text-sm font-medium">
                        <span>View Details</span>
                        <motion.span 
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >→</motion.span>
                      </span>
                    </div> */}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-auto"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="flex items-center justify-between p-4 sm:p-6 border-b border-neutral-medium">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-text-dark">
                      {selectedImage.title}
                    </h3>
                    <p className="text-text-light">
                      {selectedImage.description}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="w-8 h-8 sm:w-10 sm:h-10 bg-neutral-light rounded-full flex items-center justify-center hover:bg-neutral-medium transition-colors"
                  >
                    <SafeIcon icon={FiX} className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </div>

                {/* Modal Content */}
                <div className="p-4 sm:p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    <div className="space-y-3">
                      <h4 className="font-semibold text-text-dark">Before Treatment</h4>
                      <div className="relative border-2 border-luxury-gold/20 p-1 rounded-xl">
                        <img
                          src={selectedImage.beforeImage}
                          alt="Before treatment"
                          className="w-full h-48 sm:h-56 md:h-64 object-cover rounded-lg"
                        />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <h4 className="font-semibold text-text-dark">After Treatment</h4>
                      <div className="relative border-2 border-luxury-gold/20 p-1 rounded-xl">
                        <img
                          src={selectedImage.afterImage}
                          alt="After treatment"
                          className="w-full h-48 sm:h-56 md:h-64 object-cover rounded-lg"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 sm:mt-8 text-center">
                    <motion.a
                      href="#contact"
                      className="btn btn-gold"
                      onClick={() => setSelectedImage(null)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Book Similar Treatment
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Privacy Notice */}
        <motion.div
          className="mt-12 text-center text-xs sm:text-sm text-text-light bg-neutral-light p-4 rounded-xl border border-luxury-gold/10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p>
            All images are used with patient consent and follow medical privacy guidelines. 
            Individual results may vary based on skin type and condition.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;