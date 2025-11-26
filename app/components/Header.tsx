'use client';

import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe, Phone, MapPin } from 'lucide-react';
import Image from 'next/image';

const Header = () => {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    if (lng === 'ar') {
      document.documentElement.setAttribute('dir', 'rtl');
    } else {
      document.documentElement.setAttribute('dir', 'ltr');
    }
  };

  const navigateToSection = (sectionId: string) => {
    // Check if we're on the home page
    const currentPath = typeof window !== 'undefined' ? window.location.pathname : '/';
    
    if (currentPath === '/') {
      // We're on home page, scroll to section
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // We're on another page, navigate to home page with section
      if (sectionId === 'home') {
        window.location.href = '/';
      } else {
        window.location.href = `/#${sectionId}`;
      }
    }
    setIsMenuOpen(false);
  };

  const isRTL = i18n.language === 'ar';

  return (
    <>
      {/* Top Bar */}
      <div className="bg-pink-600 text-white py-2 px-4">
        <div className="container mx-auto flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Phone size={14} />
              <span>+31 6 84664822</span>
            </div>
            <div className="hidden md:flex items-center space-x-2">
              <MapPin size={14} />
              <span>Almere Centrum, Netherlands</span>
            </div>
          </div>
          
          {/* Language Selector */}
          <div className="flex items-center space-x-2">
            <Globe size={14} />
            <select
              value={i18n.language}
              onChange={(e) => changeLanguage(e.target.value)}
              className="bg-transparent border-none text-white text-sm focus:outline-none cursor-pointer"
            >
              <option value="nl" className="text-black">NL</option>
              <option value="en" className="text-black">EN</option>
              <option value="ar" className="text-black">عربي</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-pink-100' 
          : 'bg-white/80 backdrop-blur-sm'
      }`}>
        <nav className="container mx-auto px-4 py-1">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              {/* Pure Aura Clinic Logo */}
              <div className="relative w-52 h-24">
                <Image
                  src="/Logo-2.png"
                  alt="Pure Aura Clinic Logo"
                  fill
                  className="object-contain"
                  sizes="208px"
                  priority
                />
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => navigateToSection('home')}
                className="text-gray-700 hover:text-pink-600 transition-colors duration-200 font-medium"
              >
                {t('nav.home')}
              </button>
              <button
                onClick={() => navigateToSection('about')}
                className="text-gray-700 hover:text-pink-600 transition-colors duration-200 font-medium"
              >
                {t('nav.about')}
              </button>
              <button
                onClick={() => navigateToSection('services')}
                className="text-gray-700 hover:text-pink-600 transition-colors duration-200 font-medium"
              >
                {t('nav.services')}
              </button>
              <a
                href="/reviews"
                className="text-gray-700 hover:text-pink-600 transition-colors duration-200 font-medium"
              >
                {t('nav.reviews')}
              </a>
              <button
                onClick={() => navigateToSection('gallery')}
                className="text-gray-700 hover:text-pink-600 transition-colors duration-200 font-medium"
              >
                {t('nav.gallery')}
              </button>
              <button
                onClick={() => navigateToSection('contact')}
                className="text-gray-700 hover:text-pink-600 transition-colors duration-200 font-medium"
              >
                {t('nav.contact')}
              </button>
              <button
                onClick={() => navigateToSection('booking')}
                className="btn-primary"
              >
                {t('nav.booking')}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
            <div className="container mx-auto py-1 px-4 space-y-1">
              <button
                onClick={() => navigateToSection('home')}
                className="block w-full text-left py-2 text-gray-700 hover:text-pink-600 transition-colors duration-200 font-medium"
              >
                {t('nav.home')}
              </button>
              <button
                onClick={() => navigateToSection('about')}
                className="block w-full text-left py-2 text-gray-700 hover:text-pink-600 transition-colors duration-200 font-medium"
              >
                {t('nav.about')}
              </button>
              <button
                onClick={() => navigateToSection('services')}
                className="block w-full text-left py-2 text-gray-700 hover:text-pink-600 transition-colors duration-200 font-medium"
              >
                {t('nav.services')}
              </button>
              <a
                href="/reviews"
                className="block w-full text-left py-2 text-gray-700 hover:text-pink-600 transition-colors duration-200 font-medium"
              >
                {t('nav.reviews')}
              </a>
              <button
                onClick={() => navigateToSection('gallery')}
                className="block w-full text-left py-2 text-gray-700 hover:text-pink-600 transition-colors duration-200 font-medium"
              >
                {t('nav.gallery')}
              </button>
              <button
                onClick={() => navigateToSection('contact')}
                className="block w-full text-left py-2 text-gray-700 hover:text-pink-600 transition-colors duration-200 font-medium"
              >
                {t('nav.contact')}
              </button>
              <button
                onClick={() => navigateToSection('booking')}
                className="btn-primary w-full mt-4"
              >
                {t('nav.booking')}
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;