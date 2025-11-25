'use client';

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Star, Award, Users, Calendar } from 'lucide-react';
import Image from 'next/image';

const Hero = () => {
  const { t } = useTranslation();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative py-20 px-4 overflow-hidden">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <p className="text-lg text-pink-600 font-medium">
                {t('hero.welcomeText')}
              </p>
              <h1 className="text-5xl lg:text-6xl font-display font-bold text-gray-800 leading-tight">
                {t('hero.title')}
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                {t('hero.subtitle')}
              </p>
              
              {/* Key Features */}
              <div className="flex flex-wrap gap-4 pt-4">
                <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full text-sm font-medium">
                  {t('common.womenOnlySalon')}
                </span>
                <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full text-sm font-medium">
                  {t('common.hijabFriendlyEnv')}
                </span>
                <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full text-sm font-medium">
                  {t('common.naturalProducts')}
                </span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection('booking')}
                className="btn-primary text-lg px-8 py-4"
              >
                {t('hero.cta')}
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="btn-secondary text-lg px-8 py-4"
              >
                {t('hero.cta_secondary')}
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-pink-100 rounded-full mb-2 mx-auto">
                  <Star className="w-6 h-6 text-pink-600" />
                </div>
                <div className="text-2xl font-bold text-gray-800">5.0</div>
                <div className="text-sm text-gray-600">Google Reviews</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-pink-100 rounded-full mb-2 mx-auto">
                  <Users className="w-6 h-6 text-pink-600" />
                </div>
                <div className="text-2xl font-bold text-gray-800">500+</div>
                <div className="text-sm text-gray-600">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-pink-100 rounded-full mb-2 mx-auto">
                  <Award className="w-6 h-6 text-pink-600" />
                </div>
                <div className="text-2xl font-bold text-gray-800">3+</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-pink-100 rounded-full mb-2 mx-auto">
                  <Calendar className="w-6 h-6 text-pink-600" />
                </div>
                <div className="text-2xl font-bold text-gray-800">24/7</div>
                <div className="text-sm text-gray-600">Booking Available</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-slide-up">
            <div className="relative z-10">
              {/* Fixed Hero Image - IMG-20251030-WA0007.jpg */}
              <div className="aspect-[4/5] rounded-3xl shadow-2xl overflow-hidden">
                <Image
                  src="/clinic-photos/IMG-20251030-WA0007.jpg"
                  alt="Pure Aura Clinic Interior - Professional Beauty Salon"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>

              {/* Floating Elements */}
              <button
                onClick={() => scrollToSection('booking')}
                className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-r from-pink-400 to-pink-500 rounded-full shadow-xl flex items-center justify-center animate-pulse hover:scale-110 transition-all duration-300 cursor-pointer"
              >
                <Star className="w-8 h-8 text-white" />
              </button>
              
              <button
                onClick={() => scrollToSection('booking')}
                className="absolute -bottom-6 -left-6 w-32 h- bg-white rounded-2xl shadow-xl p-4 hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-gray-700">{t('common.availableNow')}</span>
                </div>
                <div className="text-xs text-gray-500 mt-1">{t('common.bookYourTreatment')}</div>
              </button>
            </div>

            {/* Background Decorations */}
            <div className="absolute top-10 right-10 w-20 h-20 bg-pink-200/50 rounded-full blur-xl"></div>
            <div className="absolute bottom-10 left-10 w-32 h-32 bg-cream-200/50 rounded-full blur-xl"></div>
            <div className="absolute top-1/2 -right-10 w-16 h-16 bg-rose-200/50 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1000 1000" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
              <circle cx="25" cy="25" r="2" fill="currentColor" className="text-pink-500" />
            </pattern>
          </defs>
          <rect width="1000" height="1000" fill="url(#dots)" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;