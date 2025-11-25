'use client';

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Star, StarHalf, User, Calendar, Award } from 'lucide-react';

interface Review {
  id: string;
  name: string;
  rating: number;
  title: string;
  content: string;
  service?: string;
  isFeature: boolean;
  createdAt: string;
}

// Mock data for demonstration
const mockReviews: Review[] = [
  {
    id: '1',
    name: 'Lia',
    rating: 5,
    title: 'Fantastische ervaring!',
    content: 'Werd heel vriendelijk ontvangen. Zeer deskundige dame.',
    service: 'HydraFacial',
    isFeature: true,
    createdAt: '2025-10-15'
  },
  {
    id: '2',
    name: 'Annique',
    rating: 5,
    title: 'Professional and welcoming',
    content: 'Was een fijne behandeling door een kundige schoonheidsspecialiste',
    service: 'Anti-Aging Treatment',
    isFeature: true,
    createdAt: '2025-09-18'
  },
  {
    id: '3',
    name: 'Emma Johnson',
    rating: 4,
    title: 'Hele lieve meid ',
    content: 'Hele lieve meid met haar leuke kleine eigen spot, womens only.',
    service: 'Chemical Peel',
    isFeature: false,
    createdAt: '2025-10-08'
  },
  {
    id: '4',
    name: 'Anita',
    rating: 5,
    title: 'Uitstekende service',
    content: 'Assalaamu Alaikoem zusters Ik heb bij Reha een anti aging gezichtsbehandeling gehad. Ik heb het als zeer prettig ervaren. Ze legde van tevoren uit wat ze ging doen en welke producten ze gebruikte. Ik heb ook advies gekregen over welke producten goed zijn voor mijn huidtype na een huidanalyse. Een zeer tevreden klant en hoop gauw weer een afspraak te maken. Salaam Anita.',
    service: 'Signature Facial',
    isFeature: true,
    createdAt: '2025-10-22'
  },
  {
    id: '5',
    name: 'Sarah',
    rating: 5,
    title: 'Clean and professional',
    content: 'Wederom een heerlijke behandeling! Ik kom inmiddels al een tijd bij deze salon en de behandeling blijft standaard van hoge kwaliteit. Dankjewel Reha (:.',
    service: 'Advanced Skincare',
    isFeature: false,
    createdAt: '2025-10-20'
  }
];

const Reviews = ({ showFeaturedOnly = false, maxReviews = 0 }: { showFeaturedOnly?: boolean; maxReviews?: number }) => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'rating-high' | 'rating-low'>('newest');

  const renderStars = (rating: number, size: 'sm' | 'lg' = 'sm') => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className={`${iconSize} fill-yellow-400 text-yellow-400`} />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <StarHalf key="half" className={`${iconSize} fill-yellow-400 text-yellow-400`} />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className={`${iconSize} text-gray-300`} />
      );
    }

    return <div className="flex items-center space-x-1">{stars}</div>;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('nl-NL', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getFilteredAndSortedReviews = () => {
    let filteredReviews = showFeaturedOnly 
      ? mockReviews.filter(review => review.isFeature)
      : mockReviews;

    if (filter) {
      filteredReviews = filteredReviews.filter(review => review.rating === filter);
    }

    // Sort reviews
    filteredReviews.sort((a, b) => {
      switch (sortBy) {
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'rating-high':
          return b.rating - a.rating;
        case 'rating-low':
          return a.rating - b.rating;
        case 'newest':
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });

    return maxReviews > 0 ? filteredReviews.slice(0, maxReviews) : filteredReviews;
  };

  const reviews = getFilteredAndSortedReviews();
  const averageRating = mockReviews.reduce((sum, review) => sum + review.rating, 0) / mockReviews.length;

  return (
    <section className={`${showFeaturedOnly ? 'py-12' : 'section'} bg-white`}>
      <div className="container">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-gray-800 mb-4">
            {showFeaturedOnly ? t('reviews.featuredReviews') : t('reviews.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
            {t('reviews.subtitle')}
          </p>
          
          {/* Average Rating Display */}
          <div className="flex items-center justify-center space-x-4 mb-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-800 mb-2">
                {averageRating.toFixed(1)}
              </div>
              {renderStars(averageRating, 'lg')}
              <div className="text-sm text-gray-600 mt-2">
                {mockReviews.length} reviews
              </div>
            </div>
          </div>

          {/* Write Review Button */}
          <a
            href="/reviews"
            className="btn-primary inline-flex items-center space-x-2"
          >
            <Award className="w-5 h-5" />
            <span>{t('reviews.writeReview')}</span>
          </a>
        </div>

        {/* Filters and Sorting (only on main reviews page) */}
        {!showFeaturedOnly && (
          <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center space-x-4">
              <label className="text-sm font-medium text-gray-700">
                {t('reviews.filterByRating')}:
              </label>
              <select
                value={filter || ''}
                onChange={(e) => setFilter(e.target.value ? parseInt(e.target.value) : null)}
                className="form-select text-sm"
              >
                <option value="">All Ratings</option>
                <option value="5">5 {t('reviews.stars')}</option>
                <option value="4">4 {t('reviews.stars')}</option>
                <option value="3">3 {t('reviews.stars')}</option>
                <option value="2">2 {t('reviews.stars')}</option>
                <option value="1">1 {t('reviews.stars')}</option>
              </select>
            </div>
            
            <div className="flex items-center space-x-4">
              <label className="text-sm font-medium text-gray-700">
                {t('reviews.sortBy')}:
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="form-select text-sm"
              >
                <option value="newest">{t('reviews.newest')}</option>
                <option value="oldest">{t('reviews.oldest')}</option>
                <option value="rating-high">{t('reviews.highestRated')}</option>
                <option value="rating-low">{t('reviews.lowestRated')}</option>
              </select>
            </div>
          </div>
        )}

        {/* Reviews Grid */}
        {reviews.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div key={review.id} className="card group hover:shadow-2xl">
                {/* Review Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-pink-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{review.name}</h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(review.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                  {review.isFeature && (
                    <div className="bg-gradient-to-r from-pink-500 to-pink-600 text-white text-xs px-2 py-1 rounded-full">
                      Featured
                    </div>
                  )}
                </div>

                {/* Rating */}
                <div className="mb-3">
                  {renderStars(review.rating)}
                </div>

                {/* Review Content */}
                <div className="mb-4">
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">
                    {review.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {review.content}
                  </p>
                </div>

                {/* Service */}
                {review.service && (
                  <div className="pt-4 border-t border-gray-100">
                    <span className="text-sm text-pink-600 bg-pink-50 px-3 py-1 rounded-full">
                      {review.service}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Star className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">{t('reviews.noReviews')}</p>
          </div>
        )}

        {/* Show More Link */}
        {showFeaturedOnly && mockReviews.length > 3 && (
          <div className="text-center mt-12">
            <a
              href="/reviews"
              className="btn-secondary inline-flex items-center space-x-2"
            >
              <span>{t('reviews.allReviews')}</span>
              <span>({mockReviews.length})</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default Reviews;