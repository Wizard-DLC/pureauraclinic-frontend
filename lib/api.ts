// API configuration for connecting to backend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// API client with error handling
class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    const url = `${this.baseUrl}/api${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || 'API request failed');
      }

      return data;
    } catch (error) {
      console.error(`API Error (${endpoint}):`, error);
      throw error;
    }
  }

  // Booking methods
  async createBooking(bookingData: {
    name: string;
    email: string;
    phone: string;
    service: string;
    date: string;
    time: string;
    message?: string;
  }) {
    return this.request('/bookings', {
      method: 'POST',
      body: JSON.stringify(bookingData),
    });
  }

  async getBookings() {
    return this.request('/bookings');
  }

  // Review methods
  async getReviews() {
    return this.request('/reviews');
  }

  async getFeaturedReviews() {
    return this.request('/reviews/featured');
  }

  async getReviewStats() {
    return this.request('/reviews/stats');
  }

  async createReview(reviewData: {
    name: string;
    email: string;
    rating: number;
    title: string;
    content: string;
    service?: string;
  }) {
    return this.request('/reviews', {
      method: 'POST',
      body: JSON.stringify(reviewData),
    });
  }

  // Contact methods
  async sendContactMessage(contactData: {
    name: string;
    email: string;
    subject?: string;
    message: string;
    phone?: string;
  }) {
    return this.request('/contact', {
      method: 'POST',
      body: JSON.stringify(contactData),
    });
  }

  async subscribeNewsletter(data: {
    email: string;
    name?: string;
  }) {
    return this.request('/contact/newsletter', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Health check
  async healthCheck() {
    return this.request('/health');
  }
}

// Export API client instance
export const apiClient = new ApiClient(API_BASE_URL);

// Export types for TypeScript
export interface BookingData {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  message?: string;
}

export interface ReviewData {
  name: string;
  email: string;
  rating: number;
  title: string;
  content: string;
  service?: string;
}

export interface ContactData {
  name: string;
  email: string;
  subject?: string;
  message: string;
  phone?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}