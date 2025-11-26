import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      // Navigation
      nav: {
        home: 'Home',
        about: 'About',
        services: 'Services',
        booking: 'Book Appointment',
        contact: 'Contact',
        gallery: 'Gallery',
        reviews: 'Reviews'
      },
      // Hero Section
      hero: {
        title: 'Pure Beauty, Pure You',
        subtitle: 'A place where you can completely relax in a busy world. Located in the heart of Almere Centrum, just 2 minutes walk from the station.',
        cta: 'Book Your Treatment',
        cta_secondary: 'View Services',
        welcomeText: 'Welcome to Pure Aura Clinic'
      },
      // About Section
      about: {
        title: 'Why Choose Pure Aura Clinic?',
        description: 'At Pure Aura Clinic, we believe that true beauty comes from within and that you deserve to be pampered in a calm, safe environment. Every treatment is a combination of relaxation and results.',
        subtitle: 'Women-only salon • Hijab-friendly • Natural skin improvement',
        features: {
          womenOnly: 'Women-only salon',
          hijabFriendly: 'Hijab-proof: privacy and comfort',
          naturalProducts: '100% natural & probiotic brands',
          personalizedCare: 'Treatments tailored to your skin type',
          peacefulAtmosphere: 'Rest, privacy and comfort are central',
          naturalImprovement: 'Specialized in natural skin improvement'
        }
      },
      // Services
      services: {
        title: 'Our Services',
        facial: 'Facial Treatments',
        facialDesc: 'Deep cleansing, hydrating, and rejuvenating facial treatments',
        skincare: 'Advanced Skincare',
        skincareDesc: 'Professional skincare solutions for all skin types',
        antiaging: 'Anti-Aging',
        antiagingDesc: 'Revolutionary treatments to reduce signs of aging',
        acne: 'Acne Treatment',
        acneDesc: 'Effective solutions for acne-prone skin',
        hydrafacial: 'HydraFacial',
        hydrafacialDesc: 'Deep cleansing and hydrating facial treatment',
        chemical: 'Chemical Peels',
        chemicalDesc: 'Professional chemical peels for skin renewal'
      },
      // Gallery
      gallery: {
        title: 'Our Gallery',
        subtitle: 'Explore our beautiful clinic space and professional treatments',
        all: 'All',
        branding: 'Branding',
        interior: 'Interior',
        products: 'Products'
      },
      // Booking
      booking: {
        title: 'Book Your Appointment',
        subtitle: 'Schedule your beauty treatment with us',
        form: {
          name: 'Full Name',
          email: 'Email Address',
          phone: 'Phone Number',
          service: 'Select Service',
          date: 'Preferred Date',
          time: 'Preferred Time',
          message: 'Message (Optional)',
          submit: 'Book Appointment',
          success: 'Appointment booked successfully!',
          error: 'Please fill in all required fields.'
        },
        times: {
          morning: '9:00 AM',
          afternoon: '2:00 PM',
          evening: '5:00 PM'
        }
      },
      // Contact
      contact: {
        title: 'Contact Us',
        address: 'Address',
        phone: 'Phone',
        email: 'Email',
        hours: 'Opening Hours',
        location: 'Almere Centrum, Netherlands',
        hoursText: 'Mon-Fri: 9:00-18:00\nSat: 10:00-16:00\nSun: Closed'
      },
      // Reviews
      reviews: {
        title: 'Client Reviews',
        subtitle: 'See what our clients say about their experience',
        writeReview: 'Write a Review',
        noReviews: 'No reviews yet. Be the first to share your experience!',
        rating: 'Rating',
        name: 'Your Name',
        email: 'Email Address',
        reviewTitle: 'Review Title',
        reviewContent: 'Your Experience',
        service: 'Service (Optional)',
        submit: 'Submit Review',
        success: 'Thank you for your review! It will be published after approval.',
        error: 'Please fill in all required fields.',
        stars: 'stars',
        featuredReviews: 'Featured Reviews',
        allReviews: 'All Reviews',
        filterByRating: 'Filter by Rating',
        sortBy: 'Sort by',
        newest: 'Newest',
        oldest: 'Oldest',
        highestRated: 'Highest Rated',
        lowestRated: 'Lowest Rated'
      },
      // Common
      common: {
        readMore: 'Read More',
        from: 'From',
        minutes: 'minutes',
        euro: '€',
        loading: 'Loading...',
        error: 'Something went wrong',
        success: 'Success!',
        cancel: 'Cancel',
        confirm: 'Confirm',
        close: 'Close',
        personalInformation: 'Personal Information',
        appointmentSummary: 'Appointment Summary',
        featuredImagePreview: 'Featured Image Preview',
        generalConditions: 'General Conditions',
        importantNotice: 'Important Notice',
        premiumProducts: 'Premium Products',
        highQualityIngredients: 'High-quality ingredients',
        satisfactionRate: 'Satisfaction Rate',
        availableNow: 'Available Now',
        bookYourTreatment: 'Book your treatment',
        bookThisTreatment: 'Book This Treatment',
        notSureWhichTreatment: 'Not Sure Which Treatment is Right for You?',
        womenOnlySalon: 'Women-only salon',
        hijabFriendlyEnv: 'Hijab-friendly',
        naturalProducts: '100% Natural products',
        appointments: 'Appointments',
        clinicRulesTitle: 'Clinic Rules',
        operatingHours: 'Operating Hours',
        followUs: 'Follow Us',
        quickLinks: 'Quick Links',
        ourServices: 'Our Services',
        contactInfo: 'Contact Info',
        viewAllServices: 'View All Services',
        freeConsultationText: 'Book a free 15-minute skin analysis! We\'ll assess your skin condition and provide personal advice on which facials and home products are most suitable for your skin type and wishes.',
        bookFreeSkinAnalysis: 'Book Free Skin Analysis',
        servicesSubtitle: 'Professional treatments with 100% natural & probiotic products in a women-only, hijab-friendly environment',
        importantNoticeText: 'Women-only salon: We work by appointment only. Lash & Brow treatments are exclusively for sisters wearing flap niqab or burqa (bookable via email/WhatsApp only). Our concept is Alhamdulillah fully in line with our faith - we do not massage body parts that belong to the \'awrah.',
        appointmentRules: {
          rule1: 'We work by appointment only',
          rule2: 'More than 15 minutes late = full charge',
          rule3: 'Cancellation: free up to 24 hours before'
        },
        clinicRules: {
          rule1: 'Cash (exact) or QR payment',
          rule2: 'Maximum 1 companion allowed',
          rule3: 'No pets for hygiene reasons'
        },
        readyToTransform: 'Ready to Transform Your Skin?',
        bookAppointmentToday: 'Book your appointment today and experience the Pure Aura difference. Our team is ready to help you achieve your beauty goals.',
        howToFindUs: 'How to Find Us',
        publicTransport: 'Public Transport',
        publicTransportDesc: 'NS Station Almere Centrum - 2 minute walk to our clinic',
        byCar: 'By Car',
        byCarDesc: 'Street parking available. Schoutgarage in the same street for covered parking.',
        bicycle: 'Bicycle',
        bicycleDesc: 'Bicycle parking available in front of the building.',
        building: 'Building',
        buildingDesc: 'Located on Schoutstraat 29. Look for the pink Pure Aura Clinic sign.',
        contactSubtitle: 'Get in touch with us to schedule your appointment or ask any questions about our services.',
        achievements: {
          womenOnly: 'Women-only salon',
          hijabFriendly: 'Hijab-friendly environment',
          naturalProducts: '100% Natural products',
          islamicCompliant: 'Islamic values compliant'
        },
        ourLocation: 'Our Location',
        locationDescription: 'Pure Aura Clinic is located in the heart of Almere Centrum, just a two-minute walk from Almere Centrum station. Our salon is easily accessible by public transport and there is ample parking nearby. You can park on the street or in the Schoutgarage, which is also located on the same street.',
        contactViaWhatsApp: 'Contact via WhatsApp or Phone',
        whatsappDescription: 'To make an appointment, you can easily reach us via WhatsApp or by phone. For cancellations, please call at least 24 hours in advance.'
      }
    }
  },
  nl: {
    translation: {
      // Navigation
      nav: {
        home: 'Home',
        about: 'Over Ons',
        services: 'Behandelingen',
        booking: 'Afspraak Maken',
        contact: 'Contact',
        gallery: 'Galerij',
        reviews: 'Reviews'
      },
      // Hero Section
      hero: {
        title: 'Pure Schoonheid, Pure Jij',
        subtitle: 'Een plek waar je even helemaal tot rust komt in een wereld vol drukte. Pure Aura Clinic bevindt zich in het hart van Almere Centrum, op slechts twee minuten lopen van het station.',
        cta: 'Boek Je Behandeling',
        cta_secondary: 'Bekijk Services',
        welcomeText: 'Welkom bij Pure Aura Clinic'
      },
      // About Section
      about: {
        title: 'Waarom kiezen voor Pure Aura Clinic?',
        description: 'Bij Pure Aura Clinic geloven we dat echte schoonheid van binnenuit komt en dat jij het verdient om in een rustige, veilige omgeving helemaal in de watten gelegd te worden. Elke behandeling is een combinatie van ontspanning én resultaat.',
        subtitle: 'Salon alleen voor vrouwen • Hijab-vriendelijk • Natuurlijke huidverbetering',
        features: {
          womenOnly: 'Wij zijn een salon alleen voor vrouwen',
          hijabFriendly: 'Hijab‑proof: zusters kunnen hun hijab afdoen in alle privacy',
          naturalProducts: '100% natuurlijk & probiotische merken',
          personalizedCare: 'Persoonlijke zorg afgestemd op jouw huidtype',
          peacefulAtmosphere: 'Serene atmosfeer waar rust, privacy en comfort voorop staan',
          naturalImprovement: 'Gespecialiseerd in natuurlijke huidverbetering'
        }
      },
      // Services
      services: {
        title: 'Onze Behandelingen',
        facial: 'Gezichtsbehandelingen',
        facialDesc: 'Diep reinigende, hydraterende en verjongende gezichtsbehandelingen',
        skincare: 'Geavanceerde Huidverzorging',
        skincareDesc: 'Professionele huidverzorgingsoplossingen voor alle huidtypes',
        antiaging: 'Anti-Aging',
        antiagingDesc: 'Revolutionaire behandelingen om tekenen van veroudering te verminderen',
        acne: 'Acne Behandeling',
        acneDesc: 'Effectieve oplossingen voor acne-gevoelige huid',
        hydrafacial: 'HydraFacial',
        hydrafacialDesc: 'Diep reinigende en hydraterende gezichtsbehandeling',
        chemical: 'Chemische Peelings',
        chemicalDesc: 'Professionele chemische peelings voor huidvernieuwing'
      },
      // Gallery
      gallery: {
        title: 'Onze Galerij',
        subtitle: 'Ontdek onze prachtige kliniekruimte en professionele behandelingen',
        all: 'Alle',
        branding: 'Branding',
        interior: 'Interieur',
        products: 'Producten'
      },
      // Booking
      booking: {
        title: 'Maak Een Afspraak',
        subtitle: 'Plan je schoonheidsbehandeling bij ons',
        form: {
          name: 'Volledige Naam',
          email: 'E-mailadres',
          phone: 'Telefoonnummer',
          service: 'Kies Behandeling',
          date: 'Gewenste Datum',
          time: 'Gewenste Tijd',
          message: 'Bericht (Optioneel)',
          submit: 'Afspraak Maken',
          success: 'Afspraak succesvol geboekt!',
          error: 'Vul alstublieft alle verplichte velden in.'
        },
        times: {
          morning: '9:00',
          afternoon: '14:00',
          evening: '17:00'
        }
      },
      // Contact
      contact: {
        title: 'Contact',
        address: 'Adres',
        phone: 'Telefoon',
        email: 'E-mail',
        hours: 'Openingstijden',
        location: 'Almere Centrum, Nederland',
        hoursText: 'Ma-Vr: 9:00-18:00\nZa: 10:00-16:00\nZo: Gesloten'
      },
      // Reviews
      reviews: {
        title: 'Klanten Reviews',
        subtitle: 'Zie wat onze klanten zeggen over hun ervaring',
        writeReview: 'Schrijf een Review',
        noReviews: 'Nog geen reviews. Wees de eerste om je ervaring te delen!',
        rating: 'Beoordeling',
        name: 'Je Naam',
        email: 'E-mailadres',
        reviewTitle: 'Review Titel',
        reviewContent: 'Je Ervaring',
        service: 'Behandeling (Optioneel)',
        submit: 'Review Versturen',
        success: 'Bedankt voor je review! Deze wordt gepubliceerd na goedkeuring.',
        error: 'Vul alstublieft alle verplichte velden in.',
        stars: 'sterren',
        featuredReviews: 'Uitgelichte Reviews',
        allReviews: 'Alle Reviews',
        filterByRating: 'Filter op Beoordeling',
        sortBy: 'Sorteer op',
        newest: 'Nieuwste',
        oldest: 'Oudste',
        highestRated: 'Hoogst Beoordeeld',
        lowestRated: 'Laagst Beoordeeld'
      },
      // Common
      common: {
        readMore: 'Lees Meer',
        from: 'Vanaf',
        minutes: 'minuten',
        euro: '€',
        loading: 'Laden...',
        error: 'Er is iets misgegaan',
        success: 'Succes!',
        cancel: 'Annuleren',
        confirm: 'Bevestigen',
        close: 'Sluiten',
        personalInformation: 'Persoonlijke Gegevens',
        appointmentSummary: 'Afspraak Overzicht',
        featuredImagePreview: 'Uitgelichte Afbeelding Voorvertoning',
        generalConditions: 'Algemene Voorwaarden',
        importantNotice: 'Belangrijke Kennisgeving',
        premiumProducts: 'Premium Producten',
        highQualityIngredients: 'Hoogwaardige ingrediënten',
        satisfactionRate: 'Tevredenheidspercentage',
        availableNow: 'Nu Beschikbaar',
        bookYourTreatment: 'Boek je behandeling',
        bookThisTreatment: 'Boek Deze Behandeling',
        notSureWhichTreatment: 'Niet zeker welke behandeling het beste bij jou past?',
        womenOnlySalon: 'Salon alleen voor vrouwen',
        hijabFriendlyEnv: 'Hijab-vriendelijk',
        naturalProducts: '100% Natuurlijke producten',
        appointments: 'Afspraken',
        clinicRulesTitle: 'Kliniek Regels',
        operatingHours: 'Openingstijden',
        followUs: 'Volg Ons',
        quickLinks: 'Snelle Links',
        ourServices: 'Onze Diensten',
        contactInfo: 'Contact Informatie',
        viewAllServices: 'Bekijk Alle Diensten',
        freeConsultationText: 'Boek een gratis huidanalyse van 15 minuten! Wij bekijken jouw huidconditie en geven persoonlijk advies over welke facials en thuisproducten het meest geschikt zijn voor jouw huidtype en wensen.',
        bookFreeSkinAnalysis: 'Boek Gratis Huidanalyse',
        servicesSubtitle: 'Professionele behandelingen met 100% natuurlijke en probiotische producten in een salon alleen voor vrouwen, hijab-vriendelijke omgeving',
        importantNoticeText: 'Salon alleen voor vrouwen: Wij werken uitsluitend op afspraak. Wimper- & wenkbrauwbehandelingen zijn exclusief voor zusters die een flap niqab of burqa dragen (alleen te boeken via e-mail/WhatsApp). Ons concept is Alhamdulillah volledig in lijn met ons geloof - wij masseren geen lichaamsdelen die tot de \'awrah behoren.',
        appointmentRules: {
          rule1: 'Wij werken uitsluitend op afspraak',
          rule2: 'Meer dan 15 minuten te laat = volledige rekening',
          rule3: 'Annulering: gratis tot 24 uur van tevoren'
        },
        clinicRules: {
          rule1: 'Contant (exact bedrag) of QR-betaling',
          rule2: 'Maximaal 1 begeleider toegestaan',
          rule3: 'Geen huisdieren om hygiënische redenen'
        },
        readyToTransform: 'Klaar om je huid te transformeren?',
        bookAppointmentToday: 'Boek vandaag nog je afspraak en ervaar het Pure Aura verschil. Ons team staat klaar om je te helpen bij het bereiken van je schoonheidsdoelen.',
        howToFindUs: 'Hoe ons te vinden',
        publicTransport: 'Openbaar Vervoer',
        publicTransportDesc: 'NS Station Almere Centrum - 2 minuten lopen naar onze klinik',
        byCar: 'Met de Auto',
        byCarDesc: 'Parkeren op straat mogelijk. Schoutgarage in dezelfde straat voor overdekt parkeren.',
        bicycle: 'Fiets',
        bicycleDesc: 'Fietsparkeren beschikbaar voor het gebouw.',
        building: 'Gebouw',
        buildingDesc: 'Gelegen op Schoutstraat 29. Zoek naar het roze Pure Aura Clinic bord.',
        contactSubtitle: 'Neem contact met ons op om je afspraak in te plannen of om vragen te stellen over onze diensten.',
        achievements: {
          womenOnly: 'Salon uitsluitend voor vrouwen',
          hijabFriendly: 'Hijab-vriendelijke omgeving',
          naturalProducts: '100% Natuurlijke producten',
          islamicCompliant: 'In overeenstemming met islamitische waarden'
        },
        ourLocation: 'Onze Locatie',
        locationDescription: 'Pure Aura Clinic is gevestigd in het hart van Almere Centrum, op slechts twee minuten lopen van station Almere Centrum. Onze salon is gemakkelijk bereikbaar met het openbaar vervoer en er is voldoende parkeergelegenheid in de buurt. Je kunt parkeren in de straat of in de Schoutgarage, die zich eveneens in dezelfde straat bevindt.',
        contactViaWhatsApp: 'Contact via WhatsApp of Telefoon',
        whatsappDescription: 'Voor het maken van een afspraak kun je ons eenvoudig bereiken via WhatsApp of telefonisch. Voor annuleringen graag minimaal 24 uur van tevoren bellen.'
      }
    }
  },
  ar: {
    translation: {
      // Navigation
      nav: {
        home: 'الرئيسية',
        about: 'معلومات عنا',
        services: 'الخدمات',
        booking: 'حجز موعد',
        contact: 'اتصل بنا',
        gallery: 'المعرض',
        reviews: 'التقييمات'
      },
      // Hero Section
      hero: {
        title: 'جمال نقي، أنت نقي',
        subtitle: 'مكان حيث يمكنك الاسترخاء تماماً في عالم مليء بالانشغال. تقع Pure Aura Clinic في قلب ألمير سنتروم، على بُعد دقيقتين فقط من المحطة.',
        cta: 'احجز علاجك',
        cta_secondary: 'عرض الخدمات',
        welcomeText: 'أهلاً وسهلاً بكِ في Pure Aura Clinic'
      },
      // About Section
      about: {
        title: 'لماذا تختارين Pure Aura Clinic؟',
        description: 'في Pure Aura Clinic، نؤمن بأن الجمال الحقيقي ينبع من الداخل وأنك تستحقين أن تُدللي في بيئة هادئة وآمنة. كل علاج هو مزيج من الاسترخاء والنتائج.',
        subtitle: 'صالون نسائي فقط • مناسب للحجاب • تحسين البشرة الطبيعي',
        features: {
          womenOnly: 'صالون نسائي فقط',
          hijabFriendly: 'مناسب للحجاب: الخصوصية والراحة الكاملة',
          naturalProducts: '100% منتجات طبيعية ومن البروبيوتيك',
          personalizedCare: 'علاجات مصممة خصيصاً لنوع بشرتك',
          peacefulAtmosphere: 'أجواء هادئة: الراحة والخصوصية أولوية',
          naturalImprovement: 'متخصصون في تحسين البشرة الطبيعي'
        }
      },
      // Services
      services: {
        title: 'خدماتنا',
        facial: 'علاجات الوجه',
        facialDesc: 'علاجات وجه مطهرة ومرطبة ومجددة للشباب',
        skincare: 'العناية المتقدمة بالبشرة',
        skincareDesc: 'حلول العناية بالبشرة المهنية لجميع أنواع البشرة',
        antiaging: 'مكافحة الشيخوخة',
        antiagingDesc: 'علاجات ثورية لتقليل علامات الشيخوخة',
        acne: 'علاج حب الشباب',
        acneDesc: 'حلول فعالة للبشرة المعرضة لحب الشباب',
        hydrafacial: 'هيدرا فيشال',
        hydrafacialDesc: 'علاج وجه مطهر ومرطب بعمق',
        chemical: 'التقشير الكيميائي',
        chemicalDesc: 'تقشير كيميائي مهني لتجديد البشرة'
      },
      // Gallery
      gallery: {
        title: 'معرض الصور',
        subtitle: 'اكتشف مساحة عيادتنا الجميلة والعلاجات المهنية',
        all: 'الكل',
        branding: 'الهوية',
        interior: 'التصميم الداخلي',
        products: 'المنتجات'
      },
      // Booking
      booking: {
        title: 'احجز موعدك',
        subtitle: 'جدولة علاج الجمال الخاص بك معنا',
        form: {
          name: 'الاسم الكامل',
          email: 'عنوان البريد الإلكتروني',
          phone: 'رقم الهاتف',
          service: 'اختر الخدمة',
          date: 'التاريخ المفضل',
          time: 'الوقت المفضل',
          message: 'رسالة (اختيارية)',
          submit: 'حجز موعد',
          success: 'تم حجز الموعد بنجاح!',
          error: 'يرجى ملء جميع الحقول المطلوبة.'
        },
        times: {
          morning: '9:00 ص',
          afternoon: '2:00 م',
          evening: '5:00 م'
        }
      },
      // Contact
      contact: {
        title: 'اتصل بنا',
        address: 'العنوان',
        phone: 'الهاتف',
        email: 'البريد الإلكتروني',
        hours: 'ساعات العمل',
        location: 'ألمير سنتروم، هولندا',
        hoursText: 'الاثنين-الجمعة: 9:00-18:00\nالسبت: 10:00-16:00\nالأحد: مغلق'
      },
      // Reviews
      reviews: {
        title: 'تقييمات العملاء',
        subtitle: 'اعرف ما يقوله عملاؤنا عن تجربتهم',
        writeReview: 'كتابة تقييم',
        noReviews: 'لا توجد تقييمات بعد. كن أول من يشارك تجربته!',
        rating: 'التقييم',
        name: 'اسمك',
        email: 'عنوان البريد الإلكتروني',
        reviewTitle: 'عنوان التقييم',
        reviewContent: 'تجربتك',
        service: 'الخدمة (اختيارية)',
        submit: 'إرسال التقييم',
        success: 'شكراً لك على تقييمك! سيتم نشره بعد الموافقة.',
        error: 'يرجى ملء جميع الحقول المطلوبة.',
        stars: 'نجوم',
        featuredReviews: 'التقييمات المميزة',
        allReviews: 'جميع التقييمات',
        filterByRating: 'تصفية حسب التقييم',
        sortBy: 'ترتيب حسب',
        newest: 'الأحدث',
        oldest: 'الأقدم',
        highestRated: 'الأعلى تقييماً',
        lowestRated: 'الأقل تقييماً'
      },
      // Common
      common: {
        readMore: 'اقرأ أكثر',
        from: 'من',
        minutes: 'دقائق',
        euro: '€',
        loading: 'جاري التحميل...',
        error: 'حدث خطأ ما',
        success: 'نجح!',
        cancel: 'إلغاء',
        confirm: 'تأكيد',
        close: 'إغلاق',
        personalInformation: 'المعلومات الشخصية',
        appointmentSummary: 'ملخص الموعد',
        featuredImagePreview: 'معاينة الصورة المميزة',
        generalConditions: 'الشروط العامة',
        importantNotice: 'إشعار هام',
        premiumProducts: 'منتجات فاخرة',
        highQualityIngredients: 'مكونات عالية الجودة',
        satisfactionRate: 'معدل الرضا',
        availableNow: 'متاح الآن',
        bookYourTreatment: 'احجز علاجك',
        bookThisTreatment: 'احجز هذا العلاج',
        notSureWhichTreatment: 'غير متأكدة من العلاج المناسب لك؟',
        womenOnlySalon: 'صالون نسائي فقط',
        hijabFriendlyEnv: 'مناسب للحجاب',
        naturalProducts: '100% منتجات طبيعية',
        appointments: 'المواعيد',
        clinicRulesTitle: 'قوانين العيادة',
        operatingHours: 'ساعات العمل',
        followUs: 'تابعونا',
        quickLinks: 'روابط سريعة',
        ourServices: 'خدماتنا',
        contactInfo: 'معلومات الاتصال',
        viewAllServices: 'عرض جميع الخدمات',
        freeConsultationText: 'احجز تحليل مجاني للبشرة لمدة 15 دقيقة! سنقوم بفحص حالة بشرتك ونقدم نصائح شخصية حول أفضل العلاجات والمنتجات المنزلية المناسبة لنوع بشرتك ورغباتك.',
        bookFreeSkinAnalysis: 'احجز تحليل مجاني للبشرة',
        servicesSubtitle: 'علاجات مهنية بمنتجات 100% طبيعية وبروبيوتيك في صالون نسائي فقط، بيئة مناسبة للحجاب',
        importantNoticeText: 'صالون نسائي فقط: نعمل بالمواعيد فقط. علاجات الرموش والحواجب مخصصة حصرياً للأخوات اللواتي يرتدين النقاب أو البرقع (يمكن الحجز عبر البريد الإلكتروني/واتساب فقط). مفهومنا بحمد الله متماشٍ تماماً مع إيماننا - لا نقوم بتدليك أجزاء الجسم التي تنتمي إلى العورة.',
        appointmentRules: {
          rule1: 'نعمل بالمواعيد فقط',
          rule2: 'التأخير أكثر من 15 دقيقة = دفع كامل',
          rule3: 'الإلغاء: مجاني حتى 24 ساعة مسبقاً'
        },
        clinicRules: {
          rule1: 'الدفع نقداً (المبلغ الدقيق) أو عبر QR',
          rule2: 'مسموح بمرافق واحد كحد أقصى',
          rule3: 'ممنوع إحضار الحيوانات الأليفة لأسباب صحية'
        },
        readyToTransform: 'مستعدة لتغيير بشرتك؟',
        bookAppointmentToday: 'احجز موعدك اليوم واختبر الفرق في Pure Aura. فريقنا مستعد لمساعدتك في تحقيق أهدافك الجمالية.',
        howToFindUs: 'كيف تجدينا',
        publicTransport: 'وسائل النقل العام',
        publicTransportDesc: 'محطة NS ألمير سنتروم - دقيقتين سيراً على الأقدام إلى عيادتنا',
        byCar: 'بالسيارة',
        byCarDesc: 'يمكن الوقوف في الشارع. جراج Schoutgarage في نفس الشارع للوقوف المغطى.',
        bicycle: 'الدراجة',
        bicycleDesc: 'يمكن وقوف الدراجات أمام المبنى.',
        building: 'المبنى',
        buildingDesc: 'يقع في شارع Schoutstraat 29. ابحث عن لافتة Pure Aura Clinic الوردية.',
        contactSubtitle: 'تواصل معنا لتحديد موعدك أو لطرح أي أسئلة حول خدماتنا.',
        achievements: {
          womenOnly: 'صالون نسائي حصرياً',
          hijabFriendly: 'بيئة مناسبة للحجاب',
          naturalProducts: '100% منتجات طبيعية',
          islamicCompliant: 'متوافق مع القيم الإسلامية'
        },
        ourLocation: 'موقعنا',
        locationDescription: 'تقع Pure Aura Clinic في قلب ألمير سنتروم، على بُعد دقيقتين سيراً على الأقدام من محطة ألمير سنتروم. يسهل الوصول إلى صالوننا بوسائل النقل العام وتتوفر مواقف كافية للسيارات في الجوار. يمكنك الوقوف في الشارع أو في جراج Schoutgarage الذي يقع أيضاً في نفس الشارع.',
        contactViaWhatsApp: 'التواصل عبر واتساب أو الهاتف',
        whatsappDescription: 'لحجز موعد، يمكنك التواصل معنا بسهولة عبر واتساب أو الهاتف. للإلغاء، يرجى الاتصال قبل 24 ساعة على الأقل.'
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'nl',
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
  });

export default i18n;