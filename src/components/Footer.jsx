import React from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiPhone, FiMail, FiMapPin, FiClock, FiFacebook, FiInstagram, FiTwitter, FiLinkedin, FiHeart, FiShield } = FiIcons;

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Treatments', href: '#treatments' },
    { name: 'About Us', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' }
  ];

  const treatments = [
    { name: 'Acne Treatment', href: '#treatments' },
    { name: 'Anti-Aging', href: '#treatments' },
    { name: 'Chemical Peels', href: '#treatments' },
    { name: 'Laser Therapy', href: '#treatments' },
    { name: 'Botox & Fillers', href: '#treatments' }
  ];

  const socialLinks = [
    { icon: FiFacebook, href: 'https://www.facebook.com/people/The-House-Of-Skin/100094217356449/', name: 'Facebook' },
    { icon: FiInstagram, href: 'https://www.facebook.com/people/The-House-Of-Skin/100094217356449/', name: 'Instagram' },
    // { icon: FiTwitter, href: 'https://twitter.com', name: 'Twitter' },
    { icon: FiLinkedin, href: 'https://www.linkedin.com/company/the-house-of-skin', name: 'LinkedIn' }
  ];

  return (
    <footer className="bg-gradient-to-br from-text-dark to-primary-color text-white relative">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -bottom-10 right-10 w-64 h-64 bg-white/5 rounded-full"></div>
        <div className="absolute top-20 left-20 w-32 h-32 bg-luxury-gold/5 rounded-full"></div>
      </div>
      
      <div className="container py-8 lg:py-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Clinic Info */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="space-y-4">
  <div className="relative">
<div className="md:w-full md:h-16 w-16 h-16  flex items-center justify-start overflow-hidden">
  <img
    src="house-of-skin-logo.webp"
    alt="House of Skin Logo"
    className="h-full object-contain object-left"
  />
</div>
    {/* Gold accent */}
    {/* <div className="absolute -inset-1 border border-luxury-gold/40 rounded-lg rotate-45 pointer-events-none"></div> */}
  </div>

              
              <p className="text-white/80 text-sm leading-relaxed">
              Advanced dermatological treatments with a philosophy of safety-first care. Welcoming all patients with compassionate, inclusive medical excellence.
              </p>
            </div>

            {/* Philosophy Badge */}
            {/* <motion.div
              className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-xs sm:text-sm border border-luxury-gold/30"
              whileHover={{ scale: 1.05 }}
            >
              <SafeIcon icon={FiShield} className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>Premium care</span>
            </motion.div> */}

            <div className="space-y-2 sm:space-y-3">
              <h5 className="font-medium text-sm sm:text-base">Follow Us</h5>
              <div className="flex space-x-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 sm:w-10 sm:h-10 bg-white/10 rounded-full flex items-center justify-center text-white/80 hover:text-luxury-gold hover:bg-white/20 transition-all border border-luxury-gold/30"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={social.name}
                  >
                    <SafeIcon icon={social.icon} className="w-4 h-4 sm:w-5 sm:h-5" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-base sm:text-lg font-semibold relative inline-block">
              Quick Links
              <div className="absolute bottom-0 left-0 w-full h-px bg-luxury-gold/60"></div>
            </h4>
            <nav className="space-y-2 sm:space-y-3">
              {quickLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  className="block text-white/80 hover:text-luxury-gold transition-colors text-sm"
                  whileHover={{ x: 5 }}
                >
                  {link.name}
                </motion.a>
              ))}
            </nav>
          </motion.div>

          {/* Treatments */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-base sm:text-lg font-semibold relative inline-block">
              Our Treatments
              <div className="absolute bottom-0 left-0 w-full h-px bg-luxury-gold/60"></div>
            </h4>
            <nav className="space-y-2 sm:space-y-3">
              {treatments.map((treatment, index) => (
                <motion.a
                  key={index}
                  href={treatment.href}
                  className="block text-white/80 hover:text-luxury-gold transition-colors text-sm"
                  whileHover={{ x: 5 }}
                >
                  {treatment.name}
                </motion.a>
              ))}
            </nav>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-base sm:text-lg font-semibold relative inline-block">
              Contact Info
              <div className="absolute bottom-0 left-0 w-full h-px bg-luxury-gold/60"></div>
            </h4>
            <div className="space-y-3 sm:space-y-4">
              <motion.a
                href="tel:+918273500120"
                className="flex items-center space-x-3 text-white/80 hover:text-luxury-gold transition-colors group text-sm"
                whileHover={{ x: 5 }}
              >
                <SafeIcon icon={FiPhone} className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
                <span>+91 82735 00120</span>
              </motion.a>
              
              <motion.a
                href="mailto:pmatharoo14@gmail.com"
                className="flex items-center space-x-3 text-white/80 hover:text-luxury-gold transition-colors group text-sm"
                whileHover={{ x: 5 }}
              >
                <SafeIcon icon={FiMail} className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
                <span>pmatharoo14@gmail.com</span>
              </motion.a>
              
              <motion.div
                className="flex items-start space-x-3 text-white/80 text-sm"
                whileHover={{ x: 5 }}
              >
                <SafeIcon icon={FiMapPin} className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5" />
                <div>
                  <p>Kiran Hospital, Gill Rd, Opp. Janta Nagar Chowk,</p>
                  <p>Dasmesh Nagar, Ludhiana, Punjab 141003</p>
                </div>
              </motion.div>
              
              <motion.div
                className="flex items-start space-x-3 text-white/80 text-sm"
                whileHover={{ x: 5 }}
              >
                <SafeIcon icon={FiClock} className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5" />
                <div>
                  <p>Mon-Sat: 9:00 AM - 7:00 PM</p>
                  <p>Sun: 10:00 AM - 4:00 PM</p>
                </div>
              </motion.div>
            </div>

            {/* Social Links */}
            
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          className="border-t border-luxury-gold/30 mt-8 sm:mt-12 pt-6 sm:pt-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-white/80 text-xs sm:text-sm">
              <p>© 2024 House of Skin. All rights reserved.</p>
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 sm:gap-x-6 text-xs sm:text-sm text-white/80">
              <motion.a 
                href="#" 
                className="hover:text-luxury-gold transition-colors"
                whileHover={{ y: -2 }}
              >
                Privacy Policy
              </motion.a>
              <motion.a 
                href="#" 
                className="hover:text-luxury-gold transition-colors"
                whileHover={{ y: -2 }}
              >
                Terms of Service
              </motion.a>
              <motion.a 
                href="#" 
                className="hover:text-luxury-gold transition-colors"
                whileHover={{ y: -2 }}
              >
                Medical Disclaimer
              </motion.a>
            </div>

            {/* Made with Love */}
            <motion.div
              className="flex items-center space-x-1 sm:space-x-2 text-white/80 text-xs sm:text-sm"
              whileHover={{ scale: 1.05 }}
            >
              <span>Made with</span>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <SafeIcon icon={FiHeart} className="w-3 h-3 sm:w-4 sm:h-4 text-luxury-gold" />
              </motion.div>
              <span>by Branding Pioneers</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;