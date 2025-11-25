'use client';

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Clock, Euro, Droplets, Zap, Sparkles, Shield, ArrowRight, Heart, Star, Users } from 'lucide-react';
import { servicesData, getServicesByCategory } from '../../lib/servicesData';

const Services = () => {
  const { t, i18n } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState('facials');
  const [hoveredService, setHoveredService] = useState<string | null>(null);

  const categories = [
    { id: 'facials', name: 'Facials', icon: Droplets, color: 'from-pink-400 to-pink-500' },
    { id: 'teenage', name: 'Teen Treatments', icon: Star, color: 'from-rose-400 to-rose-500' },
    { id: 'waxing', name: 'Waxing', icon: Sparkles, color: 'from-pink-500 to-pink-600' },
    { id: 'massage', name: 'Massage', icon: Heart, color: 'from-rose-500 to-rose-600' },
    { id: 'addon', name: 'Add-ons', icon: Zap, color: 'from-pink-600 to-pink-700' }
  ];

  const currentServices = getServicesByCategory(selectedCategory);

  const getServiceName = (service: any) => {
    switch (i18n.language) {
      case 'nl': return service.nameNL;
      case 'ar': return service.nameAR;
      default: return service.name;
    }
  };

  const getServiceDescription = (service: any) => {
    switch (i18n.language) {
      case 'nl': return service.descriptionNL;
      case 'ar': return service.descriptionAR;
      default: return service.description;
    }
  };

  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="section bg-gradient-to-br from-pink-50 via-cream-50 to-rose-50">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-gray-800">
              {t('services.title')}
            </h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            {t('common.servicesSubtitle')}
          </p>

          {/* Special Notice */}
          <div className="bg-pink-100 border border-pink-200 rounded-xl p-6 max-w-4xl mx-auto mb-8">
            <div className="flex items-center justify-center space-x-2 mb-3">
              <Shield className="w-5 h-5 text-pink-600" />
              <h3 className="text-lg font-semibold text-gray-800">{t('common.importantNotice')}</h3>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed">
              {t('common.importantNoticeText')}
            </p>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? `bg-gradient-to-r ${category.color} text-white shadow-lg scale-105`
                    : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {currentServices.map((service) => (
            <div
              key={service.id}
              className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden ${
                hoveredService === service.id ? 'scale-105' : ''
              }`}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
            >
              <div className="p-6">
                {/* Service Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {getServiceName(service)}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{service.duration} min</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Euro className="w-4 h-4" />
                        <span className="font-semibold text-pink-600">
                          {service.price === 0 ? 'Free' : `€${service.price.toFixed(2)}`}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Service Description */}
                <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                  {getServiceDescription(service)}
                </p>

                {/* Features */}
                {service.features && (
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {service.features.slice(0, 3).map((feature, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-pink-100 text-pink-700 text-xs font-medium rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Special Note */}
                {service.specialNote && (
                  <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-yellow-800 text-xs font-medium">
                      {service.specialNote}
                    </p>
                  </div>
                )}

                {/* Book Button */}
                <button
                  onClick={scrollToBooking}
                  className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-medium py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2 group"
                >
                  <span>{t('common.bookThisTreatment')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Free Consultation CTA */}
        <div className="bg-gradient-to-r from-pink-500 to-pink-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">{t('common.notSureWhichTreatment')}</h3>
          <p className="text-pink-100 mb-6 max-w-2xl mx-auto">
            {t('common.freeConsultationText')}
          </p>
          <button
            onClick={scrollToBooking}
            className="bg-white text-pink-600 font-bold py-3 px-8 rounded-xl hover:bg-pink-50 transition-all duration-200 inline-flex items-center space-x-2"
          >
            <span>{t('common.bookFreeSkinAnalysis')}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* General Conditions Notice */}
        <div className="mt-12 bg-gray-50 rounded-xl p-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-4">{t('common.generalConditions')}</h4>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-600">
            <div>
              <h5 className="font-semibold text-gray-800 mb-2">{t('common.appointments')}</h5>
              <ul className="space-y-1">
                <li>• {t('common.appointmentRules.rule1')}</li>
                <li>• {t('common.appointmentRules.rule2')}</li>
                <li>• {t('common.appointmentRules.rule3')}</li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold text-gray-800 mb-2">{t('common.clinicRulesTitle')}</h5>
              <ul className="space-y-1">
                <li>• {t('common.clinicRules.rule1')}</li>
                <li>• {t('common.clinicRules.rule2')}</li>
                <li>• {t('common.clinicRules.rule3')}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;