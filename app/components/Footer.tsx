'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Instagram, Facebook, Youtube, Music, Heart, Shield, Award } from 'lucide-react';
import Image from 'next/image';

const Footer = () => {
  const { t } = useTranslation();

  const quickLinks = [
    { name: t('nav.home'), href: '#home' },
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.services'), href: '#services' },
    { name: t('nav.reviews'), href: '/reviews' },
    { name: t('nav.gallery'), href: '#gallery' },
    { name: t('nav.contact'), href: '#contact' }
  ];

  const services = [
    t('services.facial'),
    t('services.skincare'),
    t('services.antiaging'),
    t('services.acne'),
    t('services.hydrafacial'),
    t('services.chemical')
  ];

  const socialLinks = [
    {
      icon: Instagram,
      name: 'Instagram',
      url: 'https://instagram.com/pureauraclinic.nl',
      color: 'hover:text-pink-500'
    },
    {
      icon: Facebook,
      name: 'Facebook',
      url: 'https://facebook.com/pureauraclinic.nl',
      color: 'hover:text-blue-500'
    },
    {
      icon: Youtube,
      name: 'YouTube',
      url: 'https://youtube.com/@pureauraclinic.nl',
      color: 'hover:text-red-500'
    },
    {
      icon: Music,
      name: 'TikTok',
      url: 'https://tiktok.com/@pureauraclinic.nl',
      color: 'hover:text-black'
    }
  ];

  const handleLinkClick = (href: string) => {
    if (href.startsWith('#')) {
      const sectionId = href.replace('#', '');
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.location.href = href;
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-gray-800">
        <div className="container py-12">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-display font-bold mb-4">
              Stay Updated with Beauty Tips & Offers
            </h3>
            <p className="text-gray-400 mb-8">
              Subscribe to our newsletter for exclusive beauty tips, treatment updates, and special offers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-medium rounded-xl transition-all duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
          {/* Company Info */}
     <div className="lg:col-span-1">
            <div className="flex items-center justify-start mb-1">
              <div className="relative w-96 h-20">
                <Image
                  src="/Logo-2.png"
                  alt="Pure Aura Clinic Logo"
                  fill
                  className="object-contain"
                  sizes="384px"
                />
              </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Experience luxury beauty treatments with personalized care. We're dedicated to enhancing your natural beauty through advanced skincare and wellness treatments.
            </p>
            
            {/* Certifications */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <Shield className="w-4 h-4 text-pink-500" />
                <span>ISO Certified Clinic</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <Award className="w-4 h-4 text-pink-500" />
                <span>Award-winning Service</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <Heart className="w-4 h-4 text-pink-500" />
                <span>500+ Happy Clients</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">{t('common.quickLinks')}</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => handleLinkClick('#booking')}
                  className="text-pink-400 hover:text-pink-300 transition-colors duration-200 font-medium"
                >
                  {t('nav.booking')}
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">{t('common.ourServices')}</h4>
            <ul className="space-y-3">
              {services.slice(0, 5).map((service, index) => (
                <li key={index}>
                  <button
                    onClick={() => handleLinkClick('#services')}
                    className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {service}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => handleLinkClick('#services')}
                  className="text-pink-400 hover:text-pink-300 transition-colors duration-200 text-sm font-medium"
                >
                  {t('common.viewAllServices')} →
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">{t('common.contactInfo')}</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-pink-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-400 text-sm">
                    Schoutstraat 29<br />
                    1315EV Almere Stad<br />
                    Netherlands
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-pink-500 flex-shrink-0" />
                <a href="tel:+31684664822" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">
                  +31 6 84664822
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-pink-500 flex-shrink-0" />
                <a href="mailto:info@pureauraclinic.nl" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">
                  info@pureauraclinic.nl
                </a>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="mt-6">
              <h5 className="text-sm font-semibold text-gray-300 mb-3">{t('common.operatingHours')}</h5>
              <div className="space-y-1 text-sm text-gray-400">
                <p>Mon - Fri: 9:00 - 18:00</p>
                <p>Saturday: 10:00 - 16:00</p>
                <p>Sunday: Closed</p>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-6">
              <h5 className="text-sm font-semibold text-gray-300 mb-3">{t('common.followUs')}</h5>
              <div className="flex space-x-3">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 transition-all duration-200 hover:scale-110 ${social.color} hover:bg-gray-700`}
                      aria-label={social.name}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-6">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Pure Aura Clinic. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <button className="text-gray-400 hover:text-white transition-colors duration-200">
                Privacy Policy
              </button>
              <button className="text-gray-400 hover:text-white transition-colors duration-200">
                Terms of Service
              </button>
              <button className="text-gray-400 hover:text-white transition-colors duration-200">
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Contact Banner */}
      <div className="bg-gradient-to-r from-pink-600 to-pink-700 py-3">
        <div className="container">
          <div className="text-center">
            <p className="text-white text-sm">
              <Phone className="w-4 h-4 inline mr-2" />
              24/7 Emergency Contact: +31 6 84664822
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;