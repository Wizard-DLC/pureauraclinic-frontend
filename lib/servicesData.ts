export interface ServiceData {
  id: string;
  category: 'facials' | 'teenage' | 'waxing' | 'massage' | 'addon';
  name: string;
  nameNL: string;
  nameAR: string;
  duration: number;
  price: number;
  description: string;
  descriptionNL: string;
  descriptionAR: string;
  features?: string[];
  specialNote?: string;
}

export const servicesData: ServiceData[] = [
  // FACIALS
  {
    id: 'free-skin-analysis',
    category: 'facials',
    name: 'Free Skin Analysis',
    nameNL: 'Gratis huidanalyse',
    nameAR: 'تحليل البشرة مجاناً',
    duration: 15,
    price: 0,
    description: 'Professional skin analysis to determine the best treatments and products for your skin type',
    descriptionNL: 'Weet je niet zeker welke producten of behandelingen het beste bij jouw huid passen? Maak dan een afspraak voor een gratis huidanalyse! Wij bekijken jouw huidconditie en geven persoonlijk advies over welke facials en thuisproducten het meest geschikt zijn voor jouw huidtype en wensen.',
    descriptionAR: 'تحليل مهني للبشرة لتحديد أفضل العلاجات والمنتجات المناسبة لنوع بشرتك'
  },
  {
    id: 'custom-facial-75',
    category: 'facials',
    name: 'Custom Facial - 75 min',
    nameNL: 'Custom facials - 75 min',
    nameAR: 'علاج وجه مخصص - 75 دقيقة',
    duration: 75,
    price: 120,
    description: 'Comprehensive treatment tailored to your skin needs with professional analysis and customized techniques',
    descriptionNL: 'Een behandeling volledig afgestemd op jouw huidbehoeften: Tijdens deze 75 minuten richten we ons volledig op wat jouw huid écht nodig heeft. Geen standaard stappenplan, maar een zorgvuldig afgestemde combinatie van technieken en producten, op basis van een professionele huidanalyse.',
    descriptionAR: 'علاج شامل مصمم خصيصاً لاحتياجات بشرتك مع تحليل مهني وتقنيات مخصصة',
    features: ['Double cleansing', 'Skin analysis', 'Exfoliation', 'Impurity removal', 'Décolleté/shoulder massage', 'High Frequency', 'Dermaplaning', 'Mild peeling', 'Anti-aging skin booster', 'LED therapy']
  },
  {
    id: 'custom-facial-60',
    category: 'facials',
    name: 'Custom Facial - 60 min',
    nameNL: 'Custom facial - 60 min',
    nameAR: 'علاج وجه مخصص - 60 دقيقة',
    duration: 60,
    price: 99,
    description: 'Personalized facial treatment focusing on your specific skin needs',
    descriptionNL: 'Een behandeling volledig afgestemd op jouw huidbehoeften tijdens 60 minuten.',
    descriptionAR: 'علاج وجه شخصي يركز على احتياجات بشرتك المحددة'
  },
  {
    id: 'quick-facial',
    category: 'facials',
    name: 'Quick Facial',
    nameNL: 'Quick facial',
    nameAR: 'علاج وجه سريع',
    duration: 45,
    price: 65,
    description: 'Short but effective maintenance facial treatment',
    descriptionNL: 'De Quick Facial is een korte maar effectieve gezichtsbehandeling, ideaal als onderhoudsfacial. We beginnen de behandeling met een dubbele reiniging en een huidanalyse.',
    descriptionAR: 'علاج وجه قصير ولكن فعال للصيانة'
  },
  {
    id: 'clarity-facial',
    category: 'facials',
    name: 'Clarity Facial',
    nameNL: 'Clarity facial',
    nameAR: 'علاج الوجه للبشرة الصافية',
    duration: 75,
    price: 80,
    description: 'Specialized treatment for acne-prone skin with anti-inflammatory products',
    descriptionNL: 'De Clarity Facial is speciaal ontwikkeld voor de acnegevoelige huid of een huid met veel onzuiverheden. Tijdens deze behandeling ligt de focus op het gebruik van ontstekingsremmende producten om de huid te kalmeren.',
    descriptionAR: 'علاج متخصص للبشرة المعرضة لحب الشباب مع منتجات مضادة للالتهاب'
  },
  {
    id: 'pregnancy-glow',
    category: 'facials',
    name: 'Pregnancy Glow Facial',
    nameNL: 'Pregnancy glow facial',
    nameAR: 'علاج إشراق الحمل',
    duration: 60,
    price: 72.50,
    description: 'Gentle and hydrating facial safe for pregnancy',
    descriptionNL: 'Een zachte en hydraterende facial die je huid in balans brengt en je een prachtige glow geeft. Hierbij gebruiken wij alleen producten die veilig zijn tijdens de zwangerschap.',
    descriptionAR: 'علاج وجه لطيف ومرطب آمن أثناء الحمل'
  },
  {
    id: 'age-with-grace',
    category: 'facials',
    name: 'Age with Grace',
    nameNL: 'Age with grace',
    nameAR: 'الشيخوخة بأناقة',
    duration: 60,
    price: 95,
    description: 'Intensive anti-aging treatment that firms skin and reduces fine lines',
    descriptionNL: 'Deze Facial is een intensieve anti-aging behandeling die effectief werkt tegen tekenen van huidveroudering. Deze behandeling verstevigt de huid, verfijnt haar textuur, lift de gezichtscontouren en vermindert fijne lijntjes.',
    descriptionAR: 'علاج مكثف مضاد للشيخوخة يشد البشرة ويقلل الخطوط الدقيقة'
  },
  {
    id: 'back-facial',
    category: 'facials',
    name: 'Back Facial',
    nameNL: 'Back facial',
    nameAR: 'علاج الظهر',
    duration: 30,
    price: 50,
    description: 'Cleansing and caring treatment specifically for the back',
    descriptionNL: 'De Back Facial is een verzorgende en reinigende behandeling speciaal voor de rug. We starten met een grondige reiniging, daarna wordt de huid geëxfolieerd met een peeling of scrub.',
    descriptionAR: 'علاج تنظيف ورعاية مخصص للظهر'
  },
  {
    id: 'esse-experience',
    category: 'facials',
    name: 'Esse Experience',
    nameNL: 'Esse experience',
    nameAR: 'تجربة إيسي',
    duration: 75,
    price: 120,
    description: 'Complete wellness experience with 100% natural Esse Probiotic Skincare products',
    descriptionNL: 'Deze unieke gezichtsbehandeling is een complete wellnesservaring die jouw huid, lichaam en geest in balans brengt. We werken met de hoogwaardige en 100% natuurlijke producten van Esse Probiotic Skincare.',
    descriptionAR: 'تجربة عافية كاملة مع منتجات إيسي البروبيوتيك الطبيعية 100%'
  },

  // TEENAGE TREATMENTS
  {
    id: 'teen-glow',
    category: 'teenage',
    name: 'Teen Glow Facial',
    nameNL: 'Teen glow facial',
    nameAR: 'إشراق المراهقين',
    duration: 30,
    price: 40,
    description: 'Relaxing facial for teenagers with cleansing and nourishing care',
    descriptionNL: 'Een ontspannende facial voor de teenagers! We reinigen de huid vervolgens wordt er een heerlijk masker aangebracht en tot slot een voedende dag- of nacht verzorging.',
    descriptionAR: 'علاج وجه مريح للمراهقين مع التنظيف والعناية المغذية'
  },
  {
    id: 'teen-clarity',
    category: 'teenage',
    name: 'Teen Clarity Facial',
    nameNL: 'Teen clarity facial',
    nameAR: 'وضوح بشرة المراهقين',
    duration: 45,
    price: 60,
    description: 'Specialized treatment for young skin focusing on acne and providing skincare advice',
    descriptionNL: 'De Teen clarity Facial is speciaal ontwikkeld voor de jonge huid en biedt de perfecte balans tussen huidverzorging en huidadvies. Deze behandeling richt zich op het grondig reinigen van de huid, het verwijderen van onzuiverheden zoals mee-eters en het kalmeren van acne.',
    descriptionAR: 'علاج متخصص للبشرة الشابة يركز على حب الشباب ويقدم نصائح العناية بالبشرة'
  },

  // WAXING
  {
    id: 'face-wax',
    category: 'waxing',
    name: 'Face Wax',
    nameNL: 'Face wax',
    nameAR: 'إزالة شعر الوجه',
    duration: 15,
    price: 15,
    description: 'Hair removal for upper lip, chin, or sideburns',
    descriptionNL: 'Keuze uit bovenlip, kin en bakkebaard.',
    descriptionAR: 'إزالة الشعر من الشفة العليا أو الذقن أو السوالف'
  },
  {
    id: 'combi-face-wax',
    category: 'waxing',
    name: 'Combi Face Wax',
    nameNL: 'Combi face wax',
    nameAR: 'إزالة شعر الوجه المدمجة',
    duration: 30,
    price: 22,
    description: 'Hair removal for 2 areas: upper lip, chin, and/or sideburns',
    descriptionNL: 'Keuze uit 2 van de onderstaande opties: bovenlip, kin, en bakkebaard.',
    descriptionAR: 'إزالة الشعر من منطقتين: الشفة العليا والذقن و/أو السوالف'
  },

  // MASSAGE
  {
    id: 'relaxing-massage',
    category: 'massage',
    name: 'Relaxing Massage',
    nameNL: 'Relaxing massage (face, neck, shoulders)',
    nameAR: 'تدليك مريح',
    duration: 30,
    price: 45,
    description: 'Soothing massage for face, neck, and shoulders',
    descriptionNL: 'Ontspannende massage voor gezicht, nek en schouders.',
    descriptionAR: 'تدليك مهدئ للوجه والرقبة والكتفين'
  },

  // ADD-ONS
  {
    id: 'dermaplaning',
    category: 'addon',
    name: 'Dermaplaning',
    nameNL: 'Dermaplaning',
    nameAR: 'ديرماالنينغ',
    duration: 15,
    price: 30,
    description: 'Painless treatment removing dead skin cells and fine hair with surgical blade',
    descriptionNL: 'Dermaplaning is een populaire en volledig pijnloze behandeling waarbij dode huidcellen en donshaartjes (vellushaar) met een speciaal chirurgisch steriel mesje van het huidoppervlak worden verwijderd.',
    descriptionAR: 'علاج غير مؤلم لإزالة خلايا الجلد الميتة والشعر الناعم بشفرة جراحية'
  },
  {
    id: 'nano-infusion',
    category: 'addon',
    name: 'Nano Infusion',
    nameNL: 'Nano infusion',
    nameAR: 'نانو انفيوژن',
    duration: 15,
    price: 40,
    description: 'Needle-free skin renewal treatment that enhances product absorption by 97%',
    descriptionNL: 'Een behandeling voor huidvernieuwing zonder naalden, geheel pijnloos. De Nano Infusion behandeling is een geavanceerde huidverbeteringstechniek die zorgt voor een frisse, stralende en gezonde huid.',
    descriptionAR: 'علاج تجديد البشرة بدون إبر يعزز امتصاص المنتجات بنسبة 97%'
  },
  {
    id: 'microneedling',
    category: 'addon',
    name: 'Microneedling',
    nameNL: 'Microneedling',
    nameAR: 'مايكرونيدلنغ',
    duration: 30,
    price: 60,
    description: 'Advanced skin improvement treatment stimulating natural collagen production',
    descriptionNL: 'Microneedling is een innovatieve huidverbeterende behandeling die de natuurlijke aanmaak van collageen en elastine stimuleert. Met behulp van een speciaal apparaat met fijne naaldjes worden microkanalen in de huid gemaakt.',
    descriptionAR: 'علاج متقدم لتحسين البشرة يحفز إنتاج الكولاجين الطبيعي',
    specialNote: 'Only available after consultation with beauty specialist'
  },
  {
    id: 'extra-ampul',
    category: 'addon',
    name: 'Extra Esse Ampul',
    nameNL: 'Extra esse ampul',
    nameAR: 'أمبولة إيسي إضافية',
    duration: 5,
    price: 15,
    description: 'Additional concentrated treatment ampul for enhanced results',
    descriptionNL: 'Extra ampul bij te boeken bij de facials.',
    descriptionAR: 'أمبولة علاج مركزة إضافية للحصول على نتائج محسنة'
  },
  {
    id: 'scalp-high-frequency',
    category: 'addon',
    name: 'Scalp High Frequency',
    nameNL: 'Scalp High Frequency',
    nameAR: 'علاج فروة الرأس عالي التردد',
    duration: 15,
    price: 15,
    description: 'Scalp treatment stimulating blood circulation and promoting hair growth',
    descriptionNL: 'Voeg de Scalp High Frequency-behandeling toe aan je facial voor een complete verzorging van je hoofdhuid. Deze innovatieve behandeling stimuleert de doorbloeding, bevordert haargroei en versterkt de haarwortels.',
    descriptionAR: 'علاج فروة الرأس يحفز الدورة الدموية ويعزز نمو الشعر'
  }
];

export const getServicesByCategory = (category: string) => {
  return servicesData.filter(service => service.category === category);
};

export const getServiceById = (id: string) => {
  return servicesData.find(service => service.id === id);
};