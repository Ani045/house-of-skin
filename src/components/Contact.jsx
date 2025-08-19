import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiPhone, FiMail, FiMapPin, FiClock, FiCalendar, FiSend, FiUser, FiMessageSquare } = FiIcons;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    preferredDate: '',
    preferredTime: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will contact you soon.');
  };

  const contactInfo = [
    {
      icon: FiPhone,
      title: 'Phone',
      details: ['+91 82735 00120'],
      action: 'tel:+918273500120'
    },
    {
      icon: FiMail,
      title: 'Email',
      details: ['pmatharoo14@gmail.com'],
      action: 'mailto:pmatharoo14@gmail.com'
    },
    {
      icon: FiMapPin,
      title: 'Address',
      details: ['Kiran Hospital, Gill Rd, Opp. Janta Nagar Chowk, Dasmesh Nagar, Ludhiana, Punjab 141003'],
      action: 'https://maps.app.goo.gl/Tf7b8wF6tyqrngpdA'
    },
    {
      icon: FiClock,
      title: 'Hours',
      details: ['Mon-Sat: 9:00 AM - 7:00 PM', 'Sun: 10:00 AM - 4:00 PM'],
      action: null
    }
  ];

  const services = [
    'Acne Treatment',
    'Anti-Aging Procedures',
    'Chemical Peels',
    'Laser Therapy',
    'Botox & Fillers',
    'Hair Restoration',
    'Pigmentation Treatment',
    'General Consultation',
    'Virtual Consultation'
  ];

  return (
    <section id="contact" className="section bg-gradient-to-br from-neutral-light to-white relative">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-10 -right-10 w-64 h-64 rounded-full bg-primary-color/5"></div>
        <div className="absolute bottom-20 left-10 w-32 h-32 rounded-full bg-luxury-gold/5"></div>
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
          <h2 className="section-title">Book Your Consultation</h2>
          <p className="section-subtitle">
            Ready to start your skin transformation journey? Contact us today to schedule your personalized consultation with our expert dermatologist.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Contact Information */}
          <motion.div
            className="space-y-6 sm:space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-4 sm:space-y-6">
              <h3 className="text-xl sm:text-2xl font-bold text-text-dark mb-4 sm:mb-6 flex items-center">
                <span className="mr-2">Get in Touch</span>
                <div className="h-px flex-1 bg-gradient-to-r from-luxury-gold/60 to-transparent"></div>
              </h3>

              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  className="luxury-card group cursor-pointer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 8 }}
                  onClick={() => info.action && window.open(info.action, '_blank')}
                >
                  <div className="flex items-start space-x-4">
                    <motion.div
                      className="relative w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0"
                      whileHover={{ rotate: 5 }}
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-primary-color to-secondary-color rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <SafeIcon icon={info.icon} className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      </div>
                      {/* Gold accent */}
                      <div className="absolute -inset-1 border border-luxury-gold/30 rounded-xl rotate-12 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </motion.div>

                    <div className="flex-1">
                      <h4 className="text-base sm:text-lg font-semibold text-text-dark group-hover:text-primary-color transition-colors mb-1 sm:mb-2">
                        {info.title}
                      </h4>
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-text-light text-xs sm:text-sm">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Map Placeholder */}
            {/* <motion.div
              className="bg-neutral-light rounded-2xl h-48 sm:h-64 overflow-hidden shadow-lg border border-luxury-gold/10"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="w-full h-full bg-gradient-to-br from-primary-color/20 to-secondary-color/20 flex items-center justify-center">
                <div className="text-center space-y-3">
                  <SafeIcon icon={FiMapPin} className="w-8 h-8 sm:w-12 sm:h-12 text-primary-color mx-auto" />
                  <div>
                    <h4 className="font-semibold text-text-dark">House of Skin</h4>
                    <p className="text-text-light text-xs sm:text-sm">Civil Lines, Ludhiana</p>
                  </div>
                  <motion.button
                    className="btn btn-gold btn-sm shadow-md text-xs sm:text-sm"
                    whileHover={{ scale: 1.05 }}
                    onClick={() => window.open('https://maps.google.com', '_blank')}
                  >
                    Get Directions
                  </motion.button>
                </div>
              </div>
            </motion.div> */}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="luxury-card shadow-xl relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {/* Gold corner accents */}
            <div className="absolute top-0 left-0 w-12 h-12 sm:w-16 sm:h-16 border-t-2 border-l-2 border-luxury-gold/30 rounded-tl-xl"></div>
            <div className="absolute bottom-0 right-0 w-12 h-12 sm:w-16 sm:h-16 border-b-2 border-r-2 border-luxury-gold/30 rounded-br-xl"></div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 relative z-10">
              <h3 className="text-xl sm:text-2xl font-bold text-text-dark mb-4 sm:mb-6 flex items-center">
                <span className="mr-2">Book Appointment</span>
                <div className="h-px flex-1 bg-gradient-to-r from-luxury-gold/60 to-transparent"></div>
              </h3>

              {/* Personal Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs sm:text-sm font-medium text-text-dark">Full Name *</label>
                  <div className="relative">
                    <SafeIcon icon={FiUser} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-light w-4 h-4 sm:w-5 sm:h-5" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full pl-8 sm:pl-10 pr-4 py-2 sm:py-3 border border-neutral-medium focus:border-luxury-gold rounded-lg focus:ring-2 focus:ring-luxury-gold/30 focus:border-luxury-gold transition-colors text-sm"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs sm:text-sm font-medium text-text-dark">Phone Number *</label>
                  <div className="relative">
                    <SafeIcon icon={FiPhone} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-light w-4 h-4 sm:w-5 sm:h-5" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full pl-8 sm:pl-10 pr-4 py-2 sm:py-3 border border-neutral-medium focus:border-luxury-gold rounded-lg focus:ring-2 focus:ring-luxury-gold/30 focus:border-luxury-gold transition-colors text-sm"
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-medium text-text-dark">Email Address *</label>
                <div className="relative">
                  <SafeIcon icon={FiMail} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-light w-4 h-4 sm:w-5 sm:h-5" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full pl-8 sm:pl-10 pr-4 py-2 sm:py-3 border border-neutral-medium focus:border-luxury-gold rounded-lg focus:ring-2 focus:ring-luxury-gold/30 focus:border-luxury-gold transition-colors text-sm"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
              </div>

              {/* Service Selection */}
              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-medium text-text-dark">Treatment Interest</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 sm:py-3 border border-neutral-medium focus:border-luxury-gold rounded-lg focus:ring-2 focus:ring-luxury-gold/30 focus:border-luxury-gold transition-colors text-sm"
                >
                  <option value="">Select a treatment</option>
                  {services.map((service, index) => (
                    <option key={index} value={service}>{service}</option>
                  ))}
                </select>
              </div>

              {/* Appointment Preferences */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs sm:text-sm font-medium text-text-dark">Preferred Date</label>
                  <div className="relative">
                    <SafeIcon icon={FiCalendar} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-light w-4 h-4 sm:w-5 sm:h-5" />
                    <input
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleInputChange}
                      className="w-full pl-8 sm:pl-10 pr-4 py-2 sm:py-3 border border-neutral-medium focus:border-luxury-gold rounded-lg focus:ring-2 focus:ring-luxury-gold/30 focus:border-luxury-gold transition-colors text-sm"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs sm:text-sm font-medium text-text-dark">Preferred Time</label>
                  <div className="relative">
                    <SafeIcon icon={FiClock} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-light w-4 h-4 sm:w-5 sm:h-5" />
                    <select
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleInputChange}
                      className="w-full pl-8 sm:pl-10 pr-4 py-2 sm:py-3 border border-neutral-medium focus:border-luxury-gold rounded-lg focus:ring-2 focus:ring-luxury-gold/30 focus:border-luxury-gold transition-colors text-sm"
                    >
                      <option value="">Select time</option>
                      <option value="9:00 AM">9:00 AM</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="2:00 PM">2:00 PM</option>
                      <option value="3:00 PM">3:00 PM</option>
                      <option value="4:00 PM">4:00 PM</option>
                      <option value="5:00 PM">5:00 PM</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-medium text-text-dark">Additional Message</label>
                <div className="relative">
                  <SafeIcon icon={FiMessageSquare} className="absolute left-3 top-3 text-text-light w-4 h-4 sm:w-5 sm:h-5" />
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full pl-8 sm:pl-10 pr-4 py-2 sm:py-3 border border-neutral-medium focus:border-luxury-gold rounded-lg focus:ring-2 focus:ring-luxury-gold/30 focus:border-luxury-gold transition-colors resize-none text-sm"
                    placeholder="Tell us about your skin concerns or any specific questions..."
                  ></textarea>
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                className="btn btn-gold w-full justify-center text-base sm:text-lg py-3 sm:py-4 shadow-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <SafeIcon icon={FiSend} className="w-4 h-4 sm:w-5 sm:h-5" />
                Send Message & Book Consultation
              </motion.button>

              {/* Privacy Note */}
              <p className="text-xs text-text-light text-center">
                By submitting this form, you agree to our privacy policy. We will contact you within 24 hours to confirm your appointment.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;