'use client';

import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Star, Send, Check, X } from 'lucide-react';
import '../../lib/i18n';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Reviews from '../components/Reviews';

interface ReviewForm {
  name: string;
  email: string;
  rating: number;
  title: string;
  content: string;
  service: string;
}

const ReviewsPage = () => {
  const { t, i18n } = useTranslation();
  const [mounted, setMounted] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const [formData, setFormData] = useState<ReviewForm>({
    name: '',
    email: '',
    rating: 5,
    title: '',
    content: '',
    service: ''
  });

  const services = [
    { id: '', name: 'Select a service (optional)' },
    { id: 'facial', name: t('services.facial') },
    { id: 'skincare', name: t('services.skincare') },
    { id: 'antiaging', name: t('services.antiaging') },
    { id: 'acne', name: t('services.acne') },
    { id: 'hydrafacial', name: t('services.hydrafacial') },
    { id: 'chemical', name: t('services.chemical') }
  ];

  useEffect(() => {
    setMounted(true);
    // Set RTL for Arabic
    if (i18n.language === 'ar') {
      document.documentElement.setAttribute('dir', 'rtl');
    } else {
      document.documentElement.setAttribute('dir', 'ltr');
    }
  }, [i18n.language]);

  const renderStars = (rating: number, interactive: boolean = false) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <button
          key={i}
          type="button"
          onClick={interactive ? () => setFormData(prev => ({ ...prev, rating: i })) : undefined}
          className={`${interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'} transition-transform duration-200`}
          disabled={!interactive}
        >
          <Star 
            className={`w-8 h-8 ${
              i <= rating 
                ? 'fill-yellow-400 text-yellow-400' 
                : 'text-gray-300 hover:text-yellow-400'
            }`}
          />
        </button>
      );
    }
    return <div className="flex items-center space-x-1">{stars}</div>;
  };

  const validateForm = () => {
    const newErrors = [];
    
    if (!formData.name.trim()) newErrors.push('Name is required');
    if (!formData.email.trim()) newErrors.push('Email is required');
    if (!formData.title.trim()) newErrors.push('Review title is required');
    if (!formData.content.trim()) newErrors.push('Review content is required');
    if (formData.rating < 1 || formData.rating > 5) newErrors.push('Rating is required');
    
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.push('Email is invalid');
    }
    
    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Reset form after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setShowForm(false);
        setFormData({
          name: '',
          email: '',
          rating: 5,
          title: '',
          content: '',
          service: ''
        });
      }, 5000);
    }, 1500);
  };

  const handleInputChange = (field: keyof ReviewForm, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors([]);
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-cream-50 to-rose-50 flex items-center justify-center">
        <div className="animate-pulse">
          <div className="w-16 h-16 bg-pink-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-xl">P</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 via-cream-50 to-rose-50">
      <Header />
      
      {/* Hero Section */}
      <section id="reviews-hero" className="py-20 px-4 bg-gradient-to-r from-pink-100 to-cream-100">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl lg:text-6xl font-display font-bold text-gray-800 mb-6">
            {t('reviews.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            {t('reviews.subtitle')}
          </p>
          
          {/* Write Review CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => setShowForm(!showForm)}
              className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2"
            >
              <Star className="w-6 h-6" />
              <span>{t('reviews.writeReview')}</span>
            </button>
            
            <div className="flex items-center space-x-2 text-gray-600">
              <span className="text-sm">Scroll down to see all reviews</span>
            </div>
          </div>
        </div>
      </section>

      {/* Review Form */}
      {showForm && (
        <section className="py-16 px-4 bg-white border-b">
          <div className="container mx-auto max-w-2xl">
            {isSubmitted ? (
              <div className="text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-display font-bold text-gray-800 mb-4">
                  {t('reviews.success')}
                </h3>
                <p className="text-gray-600">
                  We appreciate your feedback and will review your submission shortly.
                </p>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-3xl font-display font-bold text-gray-800">
                    {t('reviews.writeReview')}
                  </h2>
                  <button
                    onClick={() => setShowForm(false)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
                  >
                    <X className="w-6 h-6 text-gray-600" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name and Email */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('reviews.name')} *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="form-input"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('reviews.email')} *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="form-input"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  {/* Rating */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-4">
                      {t('reviews.rating')} *
                    </label>
                    <div className="flex items-center space-x-4">
                      {renderStars(formData.rating, true)}
                      <span className="text-lg font-medium text-gray-700">
                        {formData.rating}/5 {t('reviews.stars')}
                      </span>
                    </div>
                  </div>

                  {/* Service */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('reviews.service')}
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => handleInputChange('service', e.target.value)}
                      className="form-select"
                    >
                      {services.map(service => (
                        <option key={service.id} value={service.id}>
                          {service.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Review Title */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('reviews.reviewTitle')} *
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => handleInputChange('title', e.target.value)}
                      className="form-input"
                      placeholder="Give your review a title..."
                    />
                  </div>

                  {/* Review Content */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('reviews.reviewContent')} *
                    </label>
                    <textarea
                      value={formData.content}
                      onChange={(e) => handleInputChange('content', e.target.value)}
                      className="form-textarea min-h-[120px]"
                      placeholder="Tell us about your experience..."
                    />
                  </div>

                  {/* Errors */}
                  {errors.length > 0 && (
                    <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                      <p className="text-red-600 font-medium mb-2">{t('reviews.error')}</p>
                      <ul className="list-disc list-inside text-red-600 text-sm">
                        {errors.map((error, index) => (
                          <li key={index}>{error}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 px-8 rounded-xl font-medium text-lg transition-all duration-200 flex items-center justify-center space-x-2 ${
                      isSubmitting
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 hover:shadow-lg'
                    } text-white`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>{t('reviews.submit')}</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Reviews Display */}
      <Reviews showFeaturedOnly={false} />
      
      <Footer />
    </main>
  );
};

export default ReviewsPage;