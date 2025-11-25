'use client';

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Shield, Sparkles, Heart, CheckCircle } from 'lucide-react';
import Image from 'next/image';

const About = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: Shield,
      title: t('about.features.womenOnly'),
      description: t('about.features.hijabFriendly')
    },
    {
      icon: Sparkles,
      title: t('about.features.naturalProducts'),
      description: t('about.features.naturalImprovement')
    },
    {
      icon: Heart,
      title: t('about.features.personalizedCare'),
      description: t('about.features.peacefulAtmosphere')
    }
  ];

  const achievements = [
    t('common.achievements.womenOnly'),
    t('common.achievements.hijabFriendly'), 
    t('common.achievements.naturalProducts'),
    t('common.achievements.islamicCompliant')
  ];

  return (
    <section id="about" className="section bg-white">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-5xl font-display font-bold text-gray-800">
                {t('about.title')}
              </h2>
              <p className="text-xl text-pink-600 font-medium mb-4">
                {t('about.subtitle')}
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                {t('about.description')}
              </p>
            </div>

            {/* Features */}
            <div className="space-y-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex items-start space-x-4 group">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-pink-100 group-hover:bg-pink-500 rounded-xl flex items-center justify-center transition-all duration-300">
                        <Icon className="w-6 h-6 text-pink-600 group-hover:text-white transition-colors duration-300" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-pink-500 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{achievement}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Images */}
          <div className="relative">
            {/* Fixed About Image - IMG-20251030-WA0004.jpg */}
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/clinic-photos/IMG-20251030-WA0004.jpg"
                alt="Pure Aura Clinic Luxury Interior - Pink Velvet Seating Area"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-8 -right-8 bg-white rounded-2xl shadow-xl p-6 max-w-xs">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">{t('common.premiumProducts')}</h4>
                  <p className="text-sm text-gray-600">{t('common.highQualityIngredients')}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{t('common.satisfactionRate')}</span>
                <span className="text-2xl font-bold text-pink-600">98%</span>
              </div>
            </div>

            {/* Background Elements */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-pink-200/50 rounded-full blur-xl"></div>
            <div className="absolute top-1/3 -right-12 w-32 h-32 bg-cream-200/50 rounded-full blur-xl"></div>
            <div className="absolute -bottom-12 left-1/3 w-20 h-20 bg-rose-200/50 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;