# 🌸 Pure Aura Clinic - Frontend

A beautiful, multilingual React website for Pure Aura Clinic, an Islamic women-only beauty salon specializing in natural and probiotic skincare treatments.

![Pure Aura Clinic](./public/images/IMG-20251030-WA0003.jpg)

## ✨ Features

- 🌍 **Multilingual Support**: Dutch, English, and Arabic with RTL support
- 📱 **Responsive Design**: Mobile-first approach with Tailwind CSS
- 🎨 **Beautiful UI**: Light pink/rose theme with elegant animations
- 📅 **Booking System**: Interactive calendar and time slot selection
- ⭐ **Review System**: Client reviews with approval workflow
- 📧 **Contact Forms**: Multiple contact points with validation
- 🖼️ **Image Gallery**: Professional clinic photography showcase
- 🕌 **Islamic Values**: Respectful design for Muslim women clientele

## 🛠️ Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Internationalization**: react-i18next
- **Calendar**: react-calendar
- **Icons**: Lucide React
- **Build**: Static export for shared hosting

## 🚀 Quick Start

### Development
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

### Production Build
```bash
# Build for production
npm run build

# Files will be in /out directory
# Upload /out contents to your web hosting
```

## 📁 Project Structure

```
├── app/
│   ├── components/          # React components
│   │   ├── Hero.tsx        # Hero section with booking CTA
│   │   ├── Services.tsx    # Treatment services grid
│   │   ├── Booking.tsx     # Appointment booking form
│   │   ├── Reviews.tsx     # Client reviews display
│   │   ├── Contact.tsx     # Contact information & forms
│   │   └── Footer.tsx      # Site footer with navigation
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Homepage
├── lib/
│   ├── i18n.ts            # Internationalization config
│   └── api.ts             # API client for backend
├── public/
│   ├── images/            # Clinic photos and assets
│   └── locales/           # Translation files
└── next.config.js         # Next.js configuration
```

## 🌐 Deployment

### Hostnet.nl Shared Hosting

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Upload files**:
   - Upload contents of `/out` folder to `public_html/`
   - Ensure `index.html` is in the root directory

3. **Configure environment**:
   - Copy `.env.example` to `.env`
   - Update `NEXT_PUBLIC_API_URL` with your backend URL

### Environment Variables

```bash
# Backend API URL (required)
NEXT_PUBLIC_API_URL=https://your-backend.onrender.com

# For development
# NEXT_PUBLIC_API_URL=http://localhost:5000
```

## 🎯 Services & Treatments

### Facial Treatments
- **Free Skin Analysis** (15 min) - €0
- **Custom Facial 75 min** - €120
- **Custom Facial 60 min** - €99
- **Quick Facial** - €65
- **Clarity Facial** - €80
- **Pregnancy Glow Facial** - €72.50
- **Age with Grace** - €95
- **Back Facial** - €50
- **Esse Experience** - €120

### Teen Treatments
- **Teen Glow Facial** - €40
- **Teen Clarity Facial** - €60

### Additional Services
- **Face Wax** - €15
- **Combi Face Wax** - €22
- **Relaxing Massage** - €45
- **Dermaplaning** - €30
- **Microneedling** - €60

## 🌍 Languages

- **Dutch** (Primary): Complete translations for Dutch market
- **English**: International accessibility
- **Arabic**: RTL support for Arabic-speaking clients

## 📞 Contact Information

**Pure Aura Clinic**
- 📍 Schoutstraat 29, 1315EV Almere Stad, Netherlands
- 📱 +31 6 84664822
- 📧 info@pureaura.clinic
- 🌐 www.pureauraclinic.nl

## 🎨 Brand Guidelines

### Colors
- **Primary Pink**: #ec4899 (pink-500)
- **Light Pink**: #fce7f3 (pink-100)
- **Cream**: #fef7ed (orange-50)
- **Text**: #1f2937 (gray-800)

### Typography
- **Headings**: Font Display (Elegant serif)
- **Body**: Inter (Clean sans-serif)

## 🤝 Contributing

This is a client project. For maintenance and updates, please contact the development team.

## 📄 License

Private project for Pure Aura Clinic. All rights reserved.

---

**🤖 Generated with [Claude Code](https://claude.ai/code)**

For technical support or inquiries about this website, please contact the development team.