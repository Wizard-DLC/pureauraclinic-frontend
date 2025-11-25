'use client';

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Camera, X, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { allClinicImages, imageCategories } from '../../lib/imageConfig';
import ImageSelector from './ImageSelector';

const Gallery = () => {
  const { t } = useTranslation();
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [filter, setFilter] = useState<'all' | 'branding' | 'interior' | 'products'>('all');
  const [featuredImage, setFeaturedImage] = useState(allClinicImages[0]?.id || '');

  // Filter images based on category
  const filteredImages = filter === 'all' 
    ? allClinicImages 
    : allClinicImages.filter(img => img.category === filter);

  const categories = [
    { id: 'all', name: t('gallery.all'), count: allClinicImages.length },
    { id: 'branding', name: t('gallery.branding'), count: allClinicImages.filter(img => img.category === 'branding').length },
    { id: 'interior', name: t('gallery.interior'), count: allClinicImages.filter(img => img.category === 'interior').length },
    { id: 'products', name: t('gallery.products'), count: allClinicImages.filter(img => img.category === 'products').length }
  ];

  const openModal = (index: number) => {
    setSelectedImageIndex(index);
  };

  const closeModal = () => {
    setSelectedImageIndex(null);
  };

  const nextImage = () => {
    if (selectedImageIndex !== null) {
      const displayedImages = filteredImages.slice(0, 6);
      setSelectedImageIndex((selectedImageIndex + 1) % displayedImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImageIndex !== null) {
      const displayedImages = filteredImages.slice(0, 6);
      setSelectedImageIndex(selectedImageIndex === 0 ? displayedImages.length - 1 : selectedImageIndex - 1);
    }
  };

  return (
    <section id="gallery" className="py-20 px-4 bg-white">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full flex items-center justify-center">
              <Camera className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-gray-800">
              {t('gallery.title')}
            </h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('gallery.subtitle')}
          </p>
        </div>

        {/* Featured Image Selector */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
{t('common.featuredImagePreview')}
          </h3>
          <div className="flex justify-center">
            <ImageSelector
              images={allClinicImages}
              currentImageId={featuredImage}
              onImageSelect={setFeaturedImage}
              aspectRatio="landscape"
              size="lg"
              showSelector={true}
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setFilter(category.id as any)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                filter === category.id
                  ? 'bg-pink-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>

        {/* Gallery Grid - Limited to 2 rows (6 images) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.slice(0, 6).map((image, index) => (
            <div
              key={image.id}
              className="group relative aspect-video bg-gray-100 rounded-xl overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300"
              onClick={() => openModal(index)}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300">
                <div className="absolute bottom-4 left-4 right-4 text-white transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <h3 className="font-semibold text-lg mb-1">{image.alt}</h3>
                  <p className="text-sm text-gray-200">{image.description}</p>
                </div>
              </div>

              {/* Category Badge */}
              <div className="absolute top-4 right-4 px-3 py-1 bg-pink-500 text-white text-xs font-medium rounded-full capitalize">
                {image.category}
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filteredImages.slice(0, 6).length === 0 && (
          <div className="text-center py-12">
            <Camera className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No images found</h3>
            <p className="text-gray-500">Try selecting a different category</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedImageIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center">
          <div className="relative w-full h-full flex items-center justify-center p-4">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full z-10"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation Buttons */}
            {filteredImages.slice(0, 6).length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-6 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-6 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            {/* Image */}
            <div className="relative max-w-4xl max-h-[80vh] w-full h-full">
              <Image
                src={filteredImages.slice(0, 6)[selectedImageIndex].src}
                alt={filteredImages.slice(0, 6)[selectedImageIndex].alt}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </div>

            {/* Image Info */}
            <div className="absolute bottom-6 left-6 right-6 text-center">
              <h3 className="text-white text-xl font-semibold mb-2">
                {filteredImages.slice(0, 6)[selectedImageIndex].alt}
              </h3>
              <p className="text-gray-300 text-sm">
                {filteredImages.slice(0, 6)[selectedImageIndex].description}
              </p>
              <div className="mt-2 text-gray-400 text-sm">
                {selectedImageIndex + 1} / {filteredImages.slice(0, 6).length}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;