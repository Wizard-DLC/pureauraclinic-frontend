'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';

interface ImageOption {
  id: string;
  src: string;
  alt: string;
  description: string;
}

interface ImageSelectorProps {
  images: ImageOption[];
  currentImageId: string;
  onImageSelect: (imageId: string) => void;
  className?: string;
  aspectRatio?: 'square' | 'landscape' | 'portrait';
  size?: 'sm' | 'md' | 'lg';
  showSelector?: boolean;
}

const ImageSelector: React.FC<ImageSelectorProps> = ({
  images,
  currentImageId,
  onImageSelect,
  className = '',
  aspectRatio = 'landscape',
  size = 'md',
  showSelector = true
}) => {
  const [showOptions, setShowOptions] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(
    images.findIndex(img => img.id === currentImageId) || 0
  );

  const currentImage = images[currentIndex];

  const sizeClasses = {
    sm: 'h-32 w-48',
    md: 'h-48 w-72', 
    lg: 'h-64 w-96'
  };

  const aspectClasses = {
    square: 'aspect-square',
    landscape: 'aspect-video',
    portrait: 'aspect-[3/4]'
  };

  const nextImage = () => {
    const newIndex = (currentIndex + 1) % images.length;
    setCurrentIndex(newIndex);
    onImageSelect(images[newIndex].id);
  };

  const prevImage = () => {
    const newIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
    onImageSelect(images[newIndex].id);
  };

  const selectImage = (index: number) => {
    setCurrentIndex(index);
    onImageSelect(images[index].id);
    setShowOptions(false);
  };

  return (
    <div className={`relative group ${className}`}>
      {/* Main Image Display */}
      <div className={`relative ${sizeClasses[size]} ${aspectClasses[aspectRatio]} rounded-xl overflow-hidden bg-gray-100`}>
        <Image
          src={currentImage.src}
          alt={currentImage.alt}
          fill
          className="object-cover transition-all duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
        {/* Navigation Arrows */}
        {showSelector && images.length > 1 && (
          <div className="absolute inset-0 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            <button
              onClick={prevImage}
              className="ml-2 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-all duration-200 pointer-events-auto"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextImage}
              className="mr-2 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-all duration-200 pointer-events-auto"
              aria-label="Next image"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Image Counter */}
        {showSelector && images.length > 1 && (
          <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/50 text-white text-xs rounded-md">
            {currentIndex + 1} / {images.length}
          </div>
        )}

        {/* Options Button */}
        {showSelector && images.length > 1 && (
          <button
            onClick={() => setShowOptions(!showOptions)}
            className="absolute top-2 right-2 p-2 bg-pink-500 hover:bg-pink-600 text-white rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100"
            aria-label="Select image"
          >
            <Check className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Image Description */}
      {showSelector && (
        <div className="mt-2">
          <p className="text-sm text-gray-600 text-center">{currentImage.description}</p>
        </div>
      )}

      {/* Image Options Grid */}
      {showSelector && showOptions && (
        <div className="absolute top-full left-0 right-0 mt-2 z-10 bg-white rounded-xl shadow-lg border border-gray-200 p-4">
          <h4 className="text-sm font-medium text-gray-900 mb-3">Choose Image:</h4>
          <div className="grid grid-cols-3 gap-2">
            {images.map((image, index) => (
              <button
                key={image.id}
                onClick={() => selectImage(index)}
                className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                  index === currentIndex 
                    ? 'border-pink-500 shadow-md' 
                    : 'border-gray-200 hover:border-pink-300'
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  sizes="150px"
                />
                {index === currentIndex && (
                  <div className="absolute inset-0 bg-pink-500/20 flex items-center justify-center">
                    <Check className="w-6 h-6 text-pink-600" />
                  </div>
                )}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowOptions(false)}
            className="mt-3 w-full py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors duration-200"
          >
            Close
          </button>
        </div>
      )}

      {/* Thumbnail Navigation */}
      {showSelector && images.length > 1 && (
        <div className="flex justify-center mt-3 space-x-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => selectImage(index)}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                index === currentIndex 
                  ? 'bg-pink-500' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Select image ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageSelector;