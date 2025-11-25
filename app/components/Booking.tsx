'use client';

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Calendar from 'react-calendar';
import { Clock, User, Mail, Phone, MessageSquare, Calendar as CalendarIcon, Check } from 'lucide-react';
import 'react-calendar/dist/Calendar.css';

interface BookingForm {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: Date | null;
  time: string;
  message: string;
}

const Booking = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState<BookingForm>({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: null,
    time: '',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const services = [
    // Free consultation
    { id: 'free-skin-analysis', name: 'Free Skin Analysis', price: 0, duration: 15 },
    
    // Facials
    { id: 'custom-facial-75', name: 'Custom Facial - 75 min', price: 120, duration: 75 },
    { id: 'custom-facial-60', name: 'Custom Facial - 60 min', price: 99, duration: 60 },
    { id: 'quick-facial', name: 'Quick Facial', price: 65, duration: 45 },
    { id: 'clarity-facial', name: 'Clarity Facial', price: 80, duration: 75 },
    { id: 'pregnancy-glow', name: 'Pregnancy Glow Facial', price: 72.50, duration: 60 },
    { id: 'age-with-grace', name: 'Age with Grace', price: 95, duration: 60 },
    { id: 'back-facial', name: 'Back Facial', price: 50, duration: 30 },
    { id: 'esse-experience', name: 'Esse Experience', price: 120, duration: 75 },
    
    // Teen Treatments
    { id: 'teen-glow', name: 'Teen Glow Facial', price: 40, duration: 30 },
    { id: 'teen-clarity', name: 'Teen Clarity Facial', price: 60, duration: 45 },
    
    // Waxing
    { id: 'face-wax', name: 'Face Wax', price: 15, duration: 15 },
    { id: 'combi-face-wax', name: 'Combi Face Wax', price: 22, duration: 30 },
    
    // Massage
    { id: 'relaxing-massage', name: 'Relaxing Massage (face, neck, shoulders)', price: 45, duration: 30 },
    
    // Add-ons
    { id: 'dermaplaning', name: 'Dermaplaning', price: 30, duration: 15 },
    { id: 'nano-infusion', name: 'Nano Infusion', price: 40, duration: 15 },
    { id: 'microneedling', name: 'Microneedling', price: 60, duration: 30 },
    { id: 'extra-ampul', name: 'Extra Esse Ampul', price: 15, duration: 5 },
    { id: 'scalp-high-frequency', name: 'Scalp High Frequency', price: 15, duration: 15 }
  ];

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
  ];

  const validateForm = () => {
    const newErrors = [];
    
    if (!formData.name.trim()) newErrors.push('Name is required');
    if (!formData.email.trim()) newErrors.push('Email is required');
    if (!formData.phone.trim()) newErrors.push('Phone is required');
    if (!formData.service) newErrors.push('Service is required');
    if (!formData.date) newErrors.push('Date is required');
    if (!formData.time) newErrors.push('Time is required');
    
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
    
    try {
      // Import API client dynamically to avoid SSR issues
      const { apiClient } = await import('../../lib/api');
      
      const bookingData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        service: selectedService?.name || formData.service,
        date: formData.date?.toLocaleDateString() || '',
        time: formData.time,
        message: formData.message || ''
      };

      const response = await apiClient.createBooking(bookingData);

      if (response.success) {
        setIsSubmitted(true);
        // Reset form after 5 seconds
        setTimeout(() => {
          setIsSubmitted(false);
          setFormData({
            name: '',
            email: '',
            phone: '',
            service: '',
            date: null,
            time: '',
            message: ''
          });
        }, 5000);
      } else {
        throw new Error(response.message || 'Booking failed');
      }
    } catch (error: any) {
      console.error('Booking error:', error);
      setErrors([error.message || 'Er is een fout opgetreden. Probeer het opnieuw of bel ons op +31 6 84664822']);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof BookingForm, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors([]);
  };

  const selectedService = services.find(s => s.id === formData.service);

  if (isSubmitted) {
    return (
      <section id="booking" className="section bg-white">
        <div className="container">
          <div className="max-w-md mx-auto text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-2xl font-display font-bold text-gray-800 mb-4">
              {t('booking.form.success')}
            </h3>
            <p className="text-gray-600 mb-6">
              We'll contact you shortly to confirm your appointment details.
            </p>
            {selectedService && (
              <div className="bg-gray-50 rounded-xl p-4 text-left">
                <h4 className="font-semibold mb-2">{t('common.appointmentSummary')}:</h4>
                <div className="space-y-1 text-sm text-gray-600">
                  <p><strong>Service:</strong> {selectedService.name}</p>
                  <p><strong>Date:</strong> {formData.date?.toLocaleDateString()}</p>
                  <p><strong>Time:</strong> {formData.time}</p>
                  <p><strong>Duration:</strong> {selectedService.duration} minutes</p>
                  <p><strong>Price:</strong> €{selectedService.price}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="section bg-gradient-to-br from-pink-50 to-cream-50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-gray-800 mb-4">
            {t('booking.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('booking.subtitle')}
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <form onSubmit={handleSubmit} className="grid lg:grid-cols-2 gap-12">
            {/* Form Fields */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-2xl font-display font-bold text-gray-800 mb-6">
                  {t('common.personalInformation')}
                </h3>
                
                <div className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <User className="w-4 h-4 inline mr-2" />
                      {t('booking.form.name')}
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="form-input"
                      placeholder="John Doe"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Mail className="w-4 h-4 inline mr-2" />
                      {t('booking.form.email')}
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="form-input"
                      placeholder="john@example.com"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Phone className="w-4 h-4 inline mr-2" />
                      {t('booking.form.phone')}
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="form-input"
                      placeholder="+31 6 1234 5678"
                    />
                  </div>

                  {/* Service */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('booking.form.service')}
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => handleInputChange('service', e.target.value)}
                      className="form-select"
                    >
                      <option value="">Select a service...</option>
                      {services.map(service => (
                        <option key={service.id} value={service.id}>
                          {service.name} - €{service.price} ({service.duration} min)
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <MessageSquare className="w-4 h-4 inline mr-2" />
                      {t('booking.form.message')}
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      className="form-textarea"
                      placeholder="Any special requests or questions..."
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Calendar and Time Selection */}
            <div className="space-y-6">
              {/* Calendar */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-2xl font-display font-bold text-gray-800 mb-6">
                  <CalendarIcon className="w-6 h-6 inline mr-2" />
                  {t('booking.form.date')}
                </h3>
                <Calendar
                  onChange={(date) => handleInputChange('date', date)}
                  value={formData.date}
                  minDate={new Date()}
                  maxDate={new Date(Date.now() + 90 * 24 * 60 * 60 * 1000)} // 90 days from now
                  className="w-full"
                  tileDisabled={({ date }) => {
                    const day = date.getDay();
                    return day === 0; // Disable Sundays
                  }}
                />
              </div>

              {/* Time Slots */}
              {formData.date && (
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h3 className="text-2xl font-display font-bold text-gray-800 mb-6">
                    <Clock className="w-6 h-6 inline mr-2" />
                    {t('booking.form.time')}
                  </h3>
                  <div className="grid grid-cols-3 gap-3">
                    {timeSlots.map(slot => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => handleInputChange('time', slot)}
                        className={`py-3 px-4 rounded-xl border-2 transition-all duration-200 ${
                          formData.time === slot
                            ? 'border-pink-500 bg-pink-50 text-pink-600 font-medium'
                            : 'border-gray-200 hover:border-pink-300 hover:bg-pink-50'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Summary */}
              {selectedService && formData.date && formData.time && (
                <div className="bg-pink-50 rounded-2xl border-2 border-pink-200 p-6">
                  <h4 className="text-lg font-display font-bold text-gray-800 mb-4">
                    {t('common.appointmentSummary')}
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Service:</span>
                      <span className="font-medium">{selectedService.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-medium">{formData.date.toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Time:</span>
                      <span className="font-medium">{formData.time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium">{selectedService.duration} minutes</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold text-pink-600 pt-2 border-t border-pink-200">
                      <span>Total:</span>
                      <span>€{selectedService.price}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="lg:col-span-2">
              {errors.length > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
                  <p className="text-red-600 font-medium mb-2">Please fix the following errors:</p>
                  <ul className="list-disc list-inside text-red-600 text-sm">
                    {errors.map((error, index) => (
                      <li key={index}>{error}</li>
                    ))}
                  </ul>
                </div>
              )}
              
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 px-8 rounded-xl font-medium text-lg transition-all duration-200 ${
                  isSubmitting
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 hover:shadow-lg'
                } text-white`}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                    <span>Processing...</span>
                  </div>
                ) : (
                  t('booking.form.submit')
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Booking;