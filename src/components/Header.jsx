import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiPhone, FiMail, FiMenu, FiX, FiInstagram, FiFacebook, FiLinkedin } = FiIcons;

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Treatments', href: '#treatments' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white shadow-lg' 
          : 'bg-white/90 backdrop-blur-sm'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Top bar with social and contact */}
      <div className={`bg-primary-color/95 text-white transition-all duration-300 ${
        isScrolled ? 'hidden' : 'block'
      }`}>
        <div className="container py-2">
          <div className="flex justify-between items-center text-xs">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1.5">
                <SafeIcon icon={FiPhone} className="w-3 h-3" />
                <span>+91 82735 00120</span>
              </div>
              <div className="hidden md:flex items-center space-x-1.5">
                <SafeIcon icon={FiMail} className="w-3 h-3" />
                <span>pmatharoo14@gmail.com</span>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <a href="https://www.instagram.com/drparwaaz.md/" className="hover:text-luxury-gold transition-colors">
                <SafeIcon icon={FiInstagram} className="w-3.5 h-3.5" />
              </a>
              <a href="https://www.facebook.com/people/The-House-Of-Skin/100094217356449/" className="hover:text-luxury-gold transition-colors">
                <SafeIcon icon={FiFacebook} className="w-3.5 h-3.5" />
              </a>
              <a href="https://www.linkedin.com/company/the-house-of-skin" className="hover:text-luxury-gold transition-colors">
                <SafeIcon icon={FiLinkedin} className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main header with proper padding */}
      <div className="container py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
 <motion.div
  className="flex items-center space-x-3 flex-shrink-0"
  initial={{ opacity: 0, x: -20 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.5, delay: 0.2 }}
>
  <div className="relative">
    <img
      src="house-of-skin-logo.webp"
      alt="House of Skin Logo"
      className="h-10 sm:h-12 w-auto object-contain"
    />
  </div>
</motion.div>

          {/* Desktop Navigation - moved to center */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                className="text-text-dark hover:text-primary-color transition-colors font-medium relative"
                whileHover={{ y: -2 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {item.name}
                <motion.span
                  className="absolute -bottom-1 left-0 w-0 h-0.5 bg-luxury-gold"
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                ></motion.span>
              </motion.a>
            ))}
          </nav>

          {/* Contact Info & CTA - moved to right */}
          <div className="hidden lg:flex items-center">
            <motion.a
              href="#contact"
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Book Consultation
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-primary-color"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <SafeIcon icon={isMobileMenuOpen ? FiX : FiMenu} className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden mt-3 pb-4 border-t border-neutral-medium"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <nav className="flex flex-col space-y-2 mt-3">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-text-dark hover:text-primary-color transition-colors py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <div className="flex flex-col space-y-2 pt-3 border-t border-neutral-medium">
                <div className="flex items-center space-x-2 text-sm text-text-light">
                  <SafeIcon icon={FiPhone} className="w-4 h-4" />
                  <span>+91 98765 43210</span>
                </div>
                <a href="#contact" className="btn btn-primary w-full text-center">
                  Book Consultation
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;