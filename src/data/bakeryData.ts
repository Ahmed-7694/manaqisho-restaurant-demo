import { BakeryProduct, BranchInfo, CategoryId, LocalizedText, PromoOffer } from '../types';

export const WHATSAPP_NUMBER = '201508952844';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const CURRENCY_LABEL: LocalizedText = {
  ar: 'ر.س',
  en: 'SAR',
};

export const CATEGORIES: Array<{ id: CategoryId; label: LocalizedText }> = [
  { id: 'all', label: { ar: 'الكل', en: 'All' } },
  { id: 'manakish', label: { ar: 'مناقيش الحطب', en: 'Woodfired Manakish' } },
  { id: 'pastries', label: { ar: 'معجنات وفطائر', en: 'Pastries & Fatayer' } },
  { id: 'meats', label: { ar: 'اللحوم والصفائح', en: 'Meat & Sfiha' } },
  { id: 'sweets', label: { ar: 'حلويات شرقية', en: 'Eastern Sweets' } },
  { id: 'drinks', label: { ar: 'مشروبات وشاي', en: 'Drinks & Tea' } },
];

export const INITIAL_PRODUCTS: BakeryProduct[] = [
  {
    id: 'zaatar-extra',
    category: 'manakish',
    name: {
      ar: 'منقوشة زعتر بري إكسترا',
      en: 'Wild Zaatar & Extra Virgin Olive Oil',
    },
    description: {
      ar: 'زعتر بلدي مجفف مخلوط بزيت الزيتون البكر الممتاز، سمسم محمص وسماق جبلي على عجينة خفيفة ومقرمشة.',
      en: 'Mountain wild zaatar blended with cold-pressed olive oil, toasted sesame, and sumac on a crisp hearth crust.',
    },
    badge: { ar: 'الأكثر طلباً', en: 'Most Ordered' },
    price: 12,
    image: '/src/assets/images/manakish_zaatar_royal_1795776564799.jpg',
    available: true,
    vegetarian: true,
    mostOrdered: true,
    weeklyOrders: 390,
    whatsappTemplate: 'أرغب بطلب منقوشة زعتر بري إكسترا مع زيت الزيتون البكر',
  },
  {
    id: 'akkawi-nigella',
    category: 'manakish',
    name: {
      ar: 'منقوشة جبنة عكاوي حبة البركة',
      en: 'Akkawi Woodfired Cheese',
    },
    description: {
      ar: 'جبنة عكاوي بلدية منقوعة ومذوبة بلطف مع رشة حبة البركة ونكهة الزبدة العضوية الخفيفة.',
      en: 'Hand-desalted Akkawi and mozzarella cheese blistered over stone fire with toasted nigella seeds.',
    },
    badge: { ar: 'جبن بلدي 100%', en: '100% Artisanal Cheese' },
    price: 16,
    image: '/src/assets/images/manakish_akkawi_cheese_1795776565126.jpg',
    available: true,
    vegetarian: true,
    mostOrdered: true,
    weeklyOrders: 480,
    whatsappTemplate: 'أرغب بطلب 1x مناقيش جبنة عكاوي حطب مع حبة البركة',
  },
  {
    id: 'lahm-bi-ajin',
    category: 'meats',
    name: {
      ar: 'لحم بعجين شامي بدبس الرمان',
      en: 'Levantine Spiced Meat & Pomegranate',
    },
    description: {
      ar: 'لحم غنم مفروم مع البندورة البلدية والصنوبر المحمص مع لمسة دبس الرمان الحامض على رقاقة مقرمشة.',
      en: 'Seasoned minced lamb baked with roasted peppers, pine nuts, and tangy pomegranate molasses.',
    },
    badge: { ar: 'دبس رمان', en: 'Pomegranate Glaze' },
    price: 18,
    image: '/src/assets/images/lahm_bi_ajin_pomegranate_1795777367575.jpg',
    available: true,
    vegetarian: false,
    mostOrdered: true,
    weeklyOrders: 315,
    whatsappTemplate: 'أرغب بطلب لحم بعجين شامي بدبس الرمان والصنوبر',
  },
  {
    id: 'spinach-sumac',
    category: 'pastries',
    name: {
      ar: 'صفيحة سبانخ حامضة بالسماق',
      en: 'Spinach & Sumac Triangle Fatayer',
    },
    description: {
      ar: 'أوراق سبانخ خضراء طازجة متبلة بعصير الليمون الصافي وسماق بلدي وزيت زيتون بكر خالص.',
      en: 'Hand-folded golden triangles filled with fresh spinach, lemon juice, and mountain sumac.',
    },
    badge: { ar: 'نباتي منعش', en: 'Fresh Vegan' },
    price: 14,
    image: '/src/assets/images/spinach_fatayer_sumac_1795777368060.jpg',
    available: true,
    vegetarian: true,
    mostOrdered: true,
    weeklyOrders: 270,
    whatsappTemplate: 'أرغب بطلب صفيحة سبانخ بلدية بالليمون والسماق',
  },
  {
    id: 'kashkaval-muhammara',
    category: 'manakish',
    name: {
      ar: 'منقوشة قشقوان مع محمرة بالجوز',
      en: 'Kashkaval & Roasted Muhammara',
    },
    description: {
      ar: 'صلصة الفليفلة الحلبية المشوية والمتبلة بالجوز وحبة البركة تعلوها طبقة غنية من جبن القشقوان السائب.',
      en: 'Smoky Aleppo roasted red pepper walnut spread topped with melted golden kashkaval cheese.',
    },
    badge: { ar: 'الأكثر طلباً', en: 'Chef Favorite' },
    price: 19,
    image: '/src/assets/images/fatayer_muhammara_labneh_1795776566308.jpg',
    available: true,
    vegetarian: true,
    weeklyOrders: 225,
    whatsappTemplate: 'أرغب بطلب منقوشة قشقوان مع محمرة بالجوز',
  },
  {
    id: 'chicken-mushroom-pie',
    category: 'pastries',
    name: {
      ar: 'فطيرة دجاج بالكريمة والمشروم',
      en: 'Creamy Herb Chicken & Mushroom Pie',
    },
    description: {
      ar: 'صدور دجاج متبلة مع الفطر الطازج وصوص الكريمة الغني بالأعشاب ملفوفة بعجينة مورقة خفيفة.',
      en: 'Flaky golden puff pastry filled with tender herb-roasted chicken and creamy sautéed mushrooms.',
    },
    price: 22,
    image: '/src/assets/images/chicken_mushroom_pie_1795777367410.jpg',
    available: true,
    vegetarian: false,
    weeklyOrders: 190,
    whatsappTemplate: 'أرغب بطلب فطيرة دجاج بالكريمة والمشروم',
  },
  {
    id: 'mini-manakish-box',
    category: 'pastries',
    name: {
      ar: 'مشكّل معجنات ميني مناقيشو (12 حبة)',
      en: 'Mini Manaqeesho Gathering Box (12 pcs)',
    },
    description: {
      ar: 'تشكيلة رائعة من مثلثات السبانخ الحامضة، أصابع الحلوم، قوارب اللبنة بالزعتر، والبيتزا المصغرة.',
      en: 'Assorted warm box of spinach triangles, halloumi rolls, labneh zaatar boats, and mini flatbreads.',
    },
    badge: { ar: 'صندوق جمعات', en: 'Gathering Box' },
    price: 48,
    image: '/src/assets/images/tannour_sesame_bread_1795776565765.jpg',
    available: true,
    vegetarian: true,
    weeklyOrders: 260,
    whatsappTemplate: 'أرغب بطلب صندوق مشكّل معجنات ميني مناقيشو (12 حبة)',
  },
  {
    id: 'pistachio-baklava',
    category: 'sweets',
    name: {
      ar: 'بقلاوة بالفستق الحلبي المقرمشة',
      en: 'Crispy Aleppo Pistachio Baklava',
    },
    description: {
      ar: 'رقائق عجينة الفيلو الهشة محشوة بفستق عنتابي فاخر مع القطر الخفيف المعطر بماء الزهر.',
      en: 'Crisp layered phyllo filled with crushed green Aleppo pistachios and light orange-blossom syrup.',
    },
    badge: { ar: 'بالسمن الحيواني', en: 'Pure Ghee' },
    price: 35,
    image: '/src/assets/images/knefeh_pistachio_pastry_1795776566373.jpg',
    available: true,
    vegetarian: true,
    weeklyOrders: 210,
    whatsappTemplate: 'أرغب بطلب صحن بقلاوة بالفستق الحلبي المقرمشة',
  },
  {
    id: 'karak-saffron-tea',
    category: 'drinks',
    name: {
      ar: 'شاي كرك بالزعفران والهيل',
      en: 'Saffron & Cardamom Karak Tea',
    },
    description: {
      ar: 'شاي أسود معتق يغلي بهدوء مع الحليب المبخر وخيوط الزعفران الإيراني وحبوب الهيل الأخضر.',
      en: 'Slow-simmered black tea with evaporated milk, green cardamom pods, and saffron threads.',
    },
    price: 8,
    image: '/src/assets/images/karak_saffron_tea_1795777368746.jpg',
    available: true,
    vegetarian: true,
    weeklyOrders: 340,
    whatsappTemplate: 'أرغب بطلب شاي كرك بالزعفران والهيل ساخن',
  },
  {
    id: 'fresh-orange-juice',
    category: 'drinks',
    name: {
      ar: 'عصير برتقال طبيعي معصور طازجاً',
      en: 'Freshly Squeezed Orange Juice',
    },
    description: {
      ar: 'برتقال فالنسيا معصور فور طلبك، غني بفيتامين C وبدون أي إضافات أو سكر مضاف.',
      en: 'Cold-pressed Valencia oranges squeezed to order with zero added sugar or preservatives.',
    },
    badge: { ar: 'طازج 100%', en: '100% Fresh' },
    price: 14,
    image: '/src/assets/images/fresh_orange_juice_glass_1795777369102.jpg',
    available: true,
    vegetarian: true,
    weeklyOrders: 185,
    whatsappTemplate: 'أرغب بطلب عصير برتقال طبيعي معصور طازجاً',
  },
  {
    id: 'tannour-kaak-basket',
    category: 'manakish',
    name: {
      ar: 'خبز التنور وكعك السمسم المقدسي',
      en: 'Tannour Bread & Sesame Kaak',
    },
    description: {
      ar: 'خبز تنور منتفخ على جدران الفخار الساخن مع كعك السمسم الذهبي المقدم مع زيت الزيتون والزعتر.',
      en: 'Warm puffed clay-oven flatbread paired with golden sesame kaak rings and zaatar dipping bowl.',
    },
    price: 15,
    image: '/src/assets/images/hero_hearth_spread_1795776564637.jpg',
    available: true,
    vegetarian: true,
    weeklyOrders: 245,
    whatsappTemplate: 'أرغب بطلب سلة خبز التنور وكعك السمسم المقدسي',
  },
  {
    id: 'halawet-el-jibn',
    category: 'sweets',
    name: {
      ar: 'حلاوة الجبن الحمصية بالقشطة البلدية',
      en: 'Sweet Cheese Rolls with Clotted Cream',
    },
    description: {
      ar: 'لفائف عجينة الجبن الطرية محشوة بالقشطة الطازجة ومزينة بالفستق الحلبي وزهر الليمون.',
      en: 'Delicate sweet mozzarella rolls filled with fresh clotted cream, crushed pistachios, and blossom syrup.',
    },
    price: 28,
    image: '/src/assets/images/knefeh_pistachio_pastry_1795776566373.jpg',
    available: false,
    vegetarian: true,
    weeklyOrders: 175,
    whatsappTemplate: 'أرغب بطلب صحن حلاوة الجبن بالقشطة والفستق',
  },
];

export const BRANCHES: BranchInfo[] = [
  {
    id: 'yasmin',
    filterKey: 'yasmin',
    badge: { ar: 'الفرع الرئيسي · الأكبر', en: 'Flagship Branch' },
    badgeVariant: 'amber',
    name: { ar: 'فرع حي الياسمين', en: 'Al-Yasmin Branch' },
    address: {
      ar: 'طريق أنس بن مالك، تقاطع الملك عبدالعزيز، حي الياسمين',
      en: 'Anas Bin Malik Rd, Al-Yasmin District, Riyadh',
    },
    phone: '+966 11 482 9101',
    morningHours: { ar: '6:00 ص – 1:00 م', en: '6:00 AM – 1:00 PM' },
    eveningHours: { ar: '4:00 م – 12:00 ص', en: '4:00 PM – 12:00 AM' },
    note: {
      ar: 'طازج يوم الجمعة: بعد صلاة الفجر مباشرة',
      en: 'Friday morning baking begins right after Fajr',
    },
    mapX: 54,
    mapY: 26,
    mapsQuery: 'https://maps.google.com/?q=Al+Yasmin+Riyadh',
  },
  {
    id: 'sulaimaniyah',
    filterKey: 'sulaimaniyah',
    badge: { ar: 'جلسات عائلية مميزة', en: 'Family Seating' },
    badgeVariant: 'mint',
    name: { ar: 'فرع السليمانية', en: 'Al-Sulaimaniyah Branch' },
    address: {
      ar: 'شارع عبدالله بن رواحة، متفرع من شارع العروبة، السليمانية',
      en: 'Abdullah Bin Rawahah St, Al-Sulaimaniyah, Riyadh',
    },
    phone: '+966 11 219 4432',
    morningHours: { ar: '6:00 ص – 1:00 م', en: '6:00 AM – 1:00 PM' },
    eveningHours: { ar: '4:00 م – 12:30 ص', en: '4:00 PM – 12:30 AM' },
    note: {
      ar: 'جلسات التراس الخارجي متاحة بالمساء',
      en: 'Outdoor terrace dining open evenings',
    },
    mapX: 46,
    mapY: 56,
    mapsQuery: 'https://maps.google.com/?q=Al+Sulaimaniyah+Riyadh',
  },
  {
    id: 'corniche',
    filterKey: 'corniche',
    badge: { ar: 'إطلالة بحرية وخدمة سيارات', en: 'Drive-Thru & Terrace' },
    badgeVariant: 'cream',
    name: { ar: 'فرع الكورنيش', en: 'Corniche Branch' },
    address: {
      ar: 'طريق الكورنيش الغربي، مجمع إطلالة الشاطئ، الواجهة البحرية',
      en: 'West Corniche Rd, Waterfront Plaza, Jeddah',
    },
    phone: '+966 13 898 7765',
    morningHours: { ar: '6:00 ص – 1:00 م', en: '6:00 AM – 1:00 PM' },
    eveningHours: { ar: '4:00 م – 1:00 ص', en: '4:00 PM – 1:00 AM' },
    note: {
      ar: 'مناقيش الصاج الساخنة حتى وقت متأخر',
      en: 'Late-night stone saj service available',
    },
    mapX: 74,
    mapY: 42,
    mapsQuery: 'https://maps.google.com/?q=Jeddah+Corniche',
  },
];

export const INITIAL_PROMO: PromoOffer = {
  active: false,
  title: {
    ar: 'عرض الفطور الصباحي: خصم 15% على بوكس الجمعات',
    en: 'Morning Hearth Offer: 15% Off Gathering Box',
  },
  description: {
    ar: 'يسري العرض يومياً من 6:00 صباحاً حتى 11:00 صباحاً عبر الطلب المباشر.',
    en: 'Valid daily from 6:00 AM to 11:00 AM on direct WhatsApp orders.',
  },
  discountCode: 'MORNING15',
};
