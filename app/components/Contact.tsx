'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Youtube, Music } from 'lucide-react';

const Contact = () => {
  const { t } = useTranslation();

  const contactInfo = [
    {
      icon: MapPin,
      title: t('contact.address'),
      details: [
        'Schoutstraat 29',
        '1315EV Almere Stad',
        'Netherlands'
      ],
      link: 'https://maps.google.com?q=Schoutstraat+29+Almere'
    },
    {
      icon: Phone,
      title: t('contact.phone'),
      details: ['+31 6 84664822'],
      link: 'tel:+31684664822'
    },
    {
      icon: Mail,
      title: t('contact.email'),
      details: ['info@pureauraclinic.nl'],
      link: 'mailto:info@pureauraclinic.nl'
    },
    {
      icon: Clock,
      title: t('contact.hours'),
      details: [
        'Mon - Fri: 9:00 - 18:00',
        'Saturday: 10:00 - 16:00',
        'Sunday: Closed'
      ]
    }
  ];

  const socialLinks = [
    {
      icon: Instagram,
      name: 'Instagram',
      url: 'https://instagram.com/pureauraclinic.nl',
      color: 'hover:text-pink-600'
    },
    {
      icon: Facebook,
      name: 'Facebook',
      url: 'https://facebook.com/pureauraclinic.nl',
      color: 'hover:text-blue-600'
    },
    {
      icon: Youtube,
      name: 'YouTube',
      url: 'https://youtube.com/@pureauraclinic.nl',
      color: 'hover:text-red-600'
    },
    {
      icon: Music,
      name: 'TikTok',
      url: 'https://tiktok.com/@pureauraclinic.nl',
      color: 'hover:text-black'
    }
  ];

  return (
    <section id="contact" className="section bg-white">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div>
            <div className="mb-12">
              <h2 className="text-4xl lg:text-5xl font-display font-bold text-gray-800 mb-4">
                {t('contact.title')}
              </h2>
              <p className="text-xl text-gray-600 mb-4">
                {t('common.contactSubtitle')}
              </p>
              <div className="bg-pink-50 border border-pink-200 rounded-xl p-4">
                <h3 className="font-semibold text-gray-800 mb-2">{t('common.ourLocation')}</h3>
                <p className="text-sm text-gray-700">
                  {t('common.locationDescription')}
                </p>
              </div>
            </div>

            <div className="space-y-8">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div key={index} className="flex items-start space-x-4 group">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-pink-100 group-hover:bg-pink-500 rounded-xl flex items-center justify-center transition-all duration-300">
                        <Icon className="w-6 h-6 text-pink-600 group-hover:text-white transition-colors duration-300" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">
                        {info.title}
                      </h3>
                      <div className="space-y-1">
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-gray-600">
                            {info.link && idx === 0 ? (
                              <a 
                                href={info.link}
                                className="hover:text-pink-600 transition-colors duration-200"
                                target={info.icon === MapPin ? '_blank' : undefined}
                                rel={info.icon === MapPin ? 'noopener noreferrer' : undefined}
                              >
                                {detail}
                              </a>
                            ) : (
                              detail
                            )}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Social Media */}
            <div className="mt-12">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">Follow Us</h3>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 transition-all duration-200 hover:scale-110 ${social.color}`}
                      aria-label={social.name}
                    >
                      <Icon className="w-6 h-6" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Call to Action */}
            <div className="mt-12 bg-gradient-to-r from-pink-50 to-cream-50 rounded-2xl p-8 border border-pink-100">
              <h3 className="text-2xl font-display font-bold text-gray-800 mb-4">
                {t('common.readyToTransform')}
              </h3>
              <p className="text-gray-600 mb-6">
                {t('common.bookAppointmentToday')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#booking"
                  className="btn-primary text-center"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Book Online
                </a>
                <a
                  href="tel:+31684664822"
                  className="btn-secondary text-center"
                >
                  Call Now
                </a>
                <a
                  href="https://wa.me/31684664822"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-6 rounded-xl transition-all duration-200 text-center"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div>
            <div className="sticky top-24">
              {/* Map Container */}
              <div className="bg-gradient-to-br from-pink-100 to-cream-100 rounded-2xl shadow-lg overflow-hidden">
                <div className="aspect-video bg-gray-200 relative">
                  {/* Map Placeholder */}
                  <div className="w-full h-full bg-gradient-to-br from-pink-200 to-cream-200 flex items-center justify-center">
                    <div className="text-center text-gray-600">
                      <MapPin className="w-16 h-16 text-pink-500 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-gray-800 mb-2">Pure Aura Clinic</h3>
                      <p className="text-lg">Amsterdam, Netherlands</p>
                      <p className="text-sm mt-2">Interactive map will be loaded here</p>
                    </div>
                  </div>
                  
                  {/* Map Overlay Info */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Pure Aura Clinic</h4>
                    <p className="text-sm text-gray-600 mb-2">Schoutstraat 29, 1315EV Almere Stad</p>
                    <a
                      href="https://maps.google.com?q=Schoutstraat+29+Almere"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-pink-600 hover:text-pink-700 text-sm font-medium"
                    >
                      View on Google Maps →
                    </a>
                  </div>
                </div>
              </div>

              {/* Getting There Info */}
              <div className="mt-8 bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">{t('common.howToFindUs')}</h3>
                <div className="space-y-4 text-sm text-gray-600">
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">🚊 {t('common.publicTransport')}</h4>
                    <p>{t('common.publicTransportDesc')}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">🚗 {t('common.byCar')}</h4>
                    <p>{t('common.byCarDesc')}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">🚴 {t('common.bicycle')}</h4>
                    <p>{t('common.bicycleDesc')}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">🏢 {t('common.building')}</h4>
                    <p>{t('common.buildingDesc')}</p>
                  </div>
                </div>
              </div>

              {/* Emergency Contact */}
              <div className="mt-6 bg-pink-50 border border-pink-200 rounded-xl p-4">
                <h4 className="font-medium text-pink-800 mb-2">{t('common.contactViaWhatsApp')}</h4>
                <p className="text-sm text-pink-700 mb-3">
                  {t('common.whatsappDescription')}
                </p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <a
                    href="tel:+31684664822"
                    className="inline-flex items-center text-pink-600 hover:text-pink-700 font-medium text-sm"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    +31 6 84664822
                  </a>
                  <a
                    href="https://wa.me/31684664822"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-green-600 hover:text-green-700 font-medium text-sm"
                  >
                    <span className="w-4 h-4 mr-2">💬</span>
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;