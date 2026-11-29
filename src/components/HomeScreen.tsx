import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Flame,
  Navigation,
  Phone,
  ShoppingBag,
  Star,
  Utensils,
} from 'lucide-react';
import {
  BRANCHES,
  buildWhatsAppUrl,
  CATEGORIES,
  CURRENCY_LABEL,
} from '../data/bakeryData';
import {
  BakeryProduct,
  CategoryId,
  Language,
  PromoOffer,
  ScreenView,
} from '../types';
import { BranchMapGraphic } from './BranchMapGraphic';
import { HearthImage, WhatsAppGlyph } from './HearthMedia';

interface HomeScreenProps {
  lang: Language;
  products: BakeryProduct[];
  promo: PromoOffer;
  onNavigate: (view: ScreenView) => void;
  onAddToCart: (product: BakeryProduct, qty?: number) => void;
  onTrackWhatsAppClick: (productName: string) => void;
}

export function HomeScreen({
  lang,
  products,
  promo,
  onNavigate,
  onAddToCart,
  onTrackWhatsAppClick,
}: HomeScreenProps) {
  const [featuredFilter, setFeaturedFilter] = useState<CategoryId>('all');

  const homeCategories = CATEGORIES.filter((c) =>
    ['all', 'manakish', 'pastries', 'meats'].includes(c.id)
  );

  const displayedPopular = products
    .filter((p) => p.available)
    .filter((p) => featuredFilter === 'all' || p.category === featuredFilter)
    .slice(0, 4);

  const handleDirectWhatsAppItem = (product: BakeryProduct) => {
    onTrackWhatsAppClick(product.name[lang]);
    const msg =
      lang === 'ar'
        ? `${product.whatsappTemplate}\nالسعر: ${product.price} ر.س`
        : `Hello Manaqeesho, I would like to order: ${product.name.en} (${product.price} SAR)`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-12 sm:space-y-20 pb-8 min-w-0">
      {/* Optional Live Promo Banner from Dashboard */}
      {promo.active && (
        <div className="bg-[#193325] text-[#fff8ef] py-2.5 px-4 text-center text-xs sm:text-sm font-semibold">
          <span>{promo.title[lang]}</span>
          <span className="mx-2 opacity-60">·</span>
          <span className="text-[#feba51] font-bold tabular-nums">
            {promo.discountCode}
          </span>
        </div>
      )}

      {/* 1. Split Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-5 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
          {/* Typography & Conversion Column */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 min-w-0">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#e8e2d6] text-[#193325] text-xs font-bold max-w-full">
              <Flame className="w-3.5 h-3.5 text-[#764a23] shrink-0" aria-hidden="true" />
              <span className="truncate">
                {lang === 'ar'
                  ? 'عجين مخمر طبيعياً على الحطب'
                  : 'Naturally Fermented Woodfired Dough'}
              </span>
            </div>

            <h1
              className="text-[28px] sm:text-[42px] lg:text-[48px] font-extrabold leading-[1.22] text-[#1e1b14]"
              style={{ textWrap: 'balance' }}
            >
              {lang === 'ar' ? (
                <>
                  مناقيش ومعجنات
                  <br />
                  طازجة كل يوم
                  <br />
                  <span className="text-[#815500]">من الحجر لسفرتك</span>
                </>
              ) : (
                <>
                  Fresh Stone-Baked
                  <br />
                  Manakish Every Day
                  <br />
                  <span className="text-[#815500]">From Hearth to Table</span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-[#424843] max-w-lg">
              {lang === 'ar'
                ? 'نخبز يومياً بشغف النكهة الشامية الأصيلة. خمائر طبيعية ترتاح 24 ساعة، وزيت زيتون بكر معصور على البارد، يمتزج بأجود أنواع الزعتر الجبلي والأجبان البلدية المعتّقة.'
                : 'Baked daily with authentic Levantine craft. 24-hour fermented dough, cold-pressed extra virgin olive oil, wild mountain thyme, and aged artisanal cheeses.'}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-[#815500] hover:bg-[#643b15] text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <Utensils className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{lang === 'ar' ? 'شوف المنيو' : 'View Menu'}</span>
              </button>

              <a
                href={buildWhatsAppUrl(
                  lang === 'ar'
                    ? 'مرحباً مناقيشو، أرغب بالطلب من المخبز.'
                    : 'Hello Manaqeesho, I would like to place an order.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  onTrackWhatsAppClick(lang === 'ar' ? 'طلب مباشر' : 'Direct Order')
                }
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-[#193325] hover:bg-[#2f4a3a] text-[#fff8ef] text-sm font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppGlyph className="w-4 h-4 shrink-0" />
                <span>{lang === 'ar' ? 'اطلب عبر واتساب' : 'Order via WhatsApp'}</span>
              </a>
            </div>

            {/* 3 Hero Proof Metrics */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4 sm:pt-5 border-t border-[#2f4a3a]/10 max-w-lg">
              <div className="min-w-0">
                <div className="text-base sm:text-2xl font-extrabold text-[#1e1b14] tabular-nums">
                  {lang === 'ar' ? '12 دقيقة' : '12 min'}
                </div>
                <div className="text-[11px] sm:text-xs text-[#424843]">
                  {lang === 'ar' ? 'متوسط الإعداد' : 'Avg. Hearth Bake'}
                </div>
              </div>
              <div className="min-w-0">
                <div className="text-base sm:text-2xl font-extrabold text-[#1e1b14] tabular-nums">
                  100%
                </div>
                <div className="text-[11px] sm:text-xs text-[#424843]">
                  {lang === 'ar' ? 'مكونات بلدية' : 'Pure Pantry'}
                </div>
              </div>
              <div className="min-w-0">
                <div className="text-base sm:text-2xl font-extrabold text-[#1e1b14] tabular-nums inline-flex items-center gap-1">
                  <span>4.9</span>
                  <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#e2a23b] text-[#e2a23b]" aria-hidden="true" />
                </div>
                <div className="text-[11px] sm:text-xs text-[#424843]">
                  {lang === 'ar' ? '+5,000 زبون' : '5,000+ Reviews'}
                </div>
              </div>
            </div>
          </div>

          {/* Hero Visual Column (Full Width Edge-to-Edge) */}
          <div className="lg:col-span-6 min-w-0">
            <div className="relative w-full rounded-2xl overflow-hidden hearth-card aspect-[4/3] lg:aspect-[5/4]">
              <HearthImage
                src="/src/assets/images/hero_hearth_spread_1795776564637.jpg"
                alt={
                  lang === 'ar'
                    ? 'مائدة مناقيشو الطازجة من الفرن الحجري'
                    : 'Freshly baked Manaqeesho stone hearth spread'
                }
                className="block w-full h-full object-cover"
              />

              <div className="absolute top-3 end-3 sm:top-4 sm:end-4 px-3 py-1 rounded-full bg-[#193325]/90 backdrop-blur-sm text-[#fff8ef] text-[11px] sm:text-xs font-bold">
                {lang === 'ar' ? 'زعتر بلدي عضوي 100%' : '100% Organic Wild Zaatar'}
              </div>

              <div className="absolute bottom-3 start-3 sm:bottom-4 sm:start-4 max-w-[calc(100%-1.5rem)] rounded-xl bg-[#fff8ef]/95 backdrop-blur-sm px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-lg border border-[#2f4a3a]/10">
                <p className="text-[10px] sm:text-[11px] font-bold text-[#764a23]">
                  {lang === 'ar' ? 'مباشرة من الفرن' : 'Straight from the Hearth'}
                </p>
                <p className="text-xs sm:text-sm font-extrabold text-[#1e1b14]">
                  {lang === 'ar'
                    ? 'طازج وساخن على مدار اليوم'
                    : 'Warm & Fresh All Day Long'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Most Ordered Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-5 sm:space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#815500] mb-1">
              {lang === 'ar' ? 'مختارات زوارنا المفضلة' : 'Customer Favorites'}
            </p>
            <h2 className="text-2xl sm:text-[32px] font-extrabold text-[#1e1b14]">
              {lang === 'ar' ? 'الأصناف الأكثر طلباً' : 'Most Ordered Items'}
            </h2>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
            {homeCategories.map((cat) => {
              const active = featuredFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFeaturedFilter(cat.id)}
                  className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#193325] text-[#fff8ef]'
                      : 'bg-white text-[#424843] border border-[#2f4a3a]/12 hover:bg-[#faf3e7]'
                  }`}
                >
                  {cat.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayedPopular.map((product) => (
            <article
              key={product.id}
              className="hearth-card rounded-2xl overflow-hidden flex flex-col justify-between min-w-0 transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f4ede1]">
                <HearthImage
                  src={product.image}
                  alt={product.name[lang]}
                  className="block w-full h-full object-cover"
                />
                {product.badge && (
                  <span className="absolute top-3 start-3 px-2.5 py-1 rounded-full bg-[#193325]/90 text-[#fff8ef] text-[11px] font-bold">
                    {product.badge[lang]}
                  </span>
                )}
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-4 min-w-0">
                <div className="space-y-2 min-w-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-[15px] font-bold text-[#1e1b14] leading-snug min-w-0">
                      {product.name[lang]}
                    </h3>
                    <span className="text-sm font-extrabold text-[#815500] tabular-nums whitespace-nowrap shrink-0">
                      {product.price} {CURRENCY_LABEL[lang]}
                    </span>
                  </div>
                  <p className="text-xs text-[#424843] line-clamp-2 leading-relaxed">
                    {product.description[lang]}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleDirectWhatsAppItem(product)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#f4ede1] hover:bg-[#e2a23b] text-[#193325] hover:text-[#1e1b14] text-xs font-bold transition-colors whitespace-nowrap min-w-0"
                  >
                    <WhatsAppGlyph className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">
                      {lang === 'ar' ? 'اطلب عبر واتساب' : 'Order WhatsApp'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddToCart(product, 1)}
                    aria-label={lang === 'ar' ? 'أضف للسلة' : 'Add to bag'}
                    title={lang === 'ar' ? 'أضف للسلة' : 'Add to bag'}
                    className="p-2.5 rounded-xl bg-[#193325] hover:bg-[#2f4a3a] text-[#fff8ef] transition-colors shrink-0"
                  >
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Breakfast / Office Delivery Promo Strip */}
        <div className="rounded-2xl bg-[#f4ede1] border border-[#2f4a3a]/10 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#ffddb2] text-[#714b00] flex items-center justify-center shrink-0">
              <Utensils className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-extrabold text-[#1e1b14]">
                {lang === 'ar'
                  ? 'تبي توصيل سريع لبيتك أو مكتبك؟'
                  : 'Need Fast Delivery to Your Home or Office?'}
              </h3>
              <p className="text-xs sm:text-sm text-[#424843]">
                {lang === 'ar'
                  ? 'طلبات الفطور العائلية والمناسبات جاهزة خلال دقائق، ساخنة من الفرن بتغليف حراري مميز.'
                  : 'Family breakfast spreads and office boxes baked in minutes and packed in thermal boxes.'}
              </p>
            </div>
          </div>

          <a
            href={buildWhatsAppUrl(
              lang === 'ar'
                ? 'مرحباً مناقيشو، أرغب بطلب بوكس الفطور السريع للتوصيل.'
                : 'Hello Manaqeesho, I would like to order a Breakfast Delivery Box.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              onTrackWhatsAppClick(lang === 'ar' ? 'بوكس الفطور' : 'Breakfast Box')
            }
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#193325] hover:bg-[#2f4a3a] text-[#fff8ef] text-xs font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <WhatsAppGlyph className="w-4 h-4 shrink-0" />
            <span>{lang === 'ar' ? 'طلب بوكس الفطور الآن' : 'Order Breakfast Box'}</span>
          </a>
        </div>
      </section>

      {/* 3. Everything About Our Bakery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-6 sm:space-y-8">
        <div className="text-center space-y-1.5">
          <p className="text-xs font-bold text-[#815500]">
            {lang === 'ar' ? 'عن قرب' : 'Up Close'}
          </p>
          <h2 className="text-2xl sm:text-[32px] font-extrabold text-[#1e1b14]">
            {lang === 'ar'
              ? 'كل ما تحتاج معرفته عن مخبزنا'
              : 'Everything You Need to Know About Our Hearth'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <article className="hearth-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5 min-w-0">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#f4ede1] text-[#193325] flex items-center justify-center">
                <Flame className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-extrabold text-[#1e1b14]">
                {lang === 'ar' ? 'نبذة عن مخبزنا ونكهتنا' : 'Our Story & Flavor'}
              </h3>
              <p className="text-xs sm:text-sm text-[#424843] leading-relaxed">
                {lang === 'ar'
                  ? 'انطلقت فكرة "مناقيشو" من الحنين لرائحة المخابز الحجرية القديمة في الصباح الباكر. نؤمن بأن بساطة المكون وعشقه هما سر الطعم الأصيل.'
                  : 'Manaqeesho began with a love for early-morning stone bakeries. Pure ingredients and unhurried fermentation are the heart of every crust.'}
              </p>
              <ul className="space-y-1.5 pt-1 text-xs text-[#193325] font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#815500] shrink-0" />
                  <span>
                    {lang === 'ar'
                      ? 'فرن حطب طبيعي 100% بحرارة موزونة'
                      : '100% Natural Woodfire Balanced Heat'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#815500] shrink-0" />
                  <span>
                    {lang === 'ar'
                      ? 'عجين مخمر ببطء دون محسنات صناعية'
                      : 'Slow Fermented Dough, Zero Additives'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#815500] shrink-0" />
                  <span>
                    {lang === 'ar'
                      ? 'جبن عكاوي بلدي طازج يومياً'
                      : 'Freshly Desalted Akkawi Daily'}
                  </span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-[#2f4a3a]/10 flex items-center justify-between text-xs">
              <span className="text-[#424843]">
                {lang === 'ar' ? 'تأسس عام 2018' : 'Established 2018'}
              </span>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="font-bold text-[#815500] hover:underline"
              >
                {lang === 'ar' ? 'أصالة وجودة' : 'Read Our Story'}
              </button>
            </div>
          </article>

          {/* Card 2 */}
          <article className="hearth-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4 min-w-0">
            <div className="space-y-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-[#f4ede1] text-[#193325] flex items-center justify-center">
                <Navigation className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-extrabold text-[#1e1b14]">
                {lang === 'ar' ? 'الفروع والخريطة' : 'Branches & Map'}
              </h3>
              <p className="text-xs text-[#424843]">
                {lang === 'ar'
                  ? 'نخدمكم من خلال ثلاثة فروع رئيسية مجهزة بجلسات عائلية مريحة وخدمة سيارات سريعة:'
                  : 'Serving you across three flagship branches with family seating and curbside service:'}
              </p>

              <BranchMapGraphic lang={lang} selectedBranchId="all" compact />

              <div className="space-y-1.5 text-xs pt-1">
                {BRANCHES.map((branch) => (
                  <div
                    key={branch.id}
                    className="flex items-center justify-between gap-2 text-[#424843] min-w-0"
                  >
                    <span className="font-bold text-[#1e1b14] shrink-0">
                      {branch.name[lang]}
                    </span>
                    <span className="truncate min-w-0">{branch.address[lang]}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('branches')}
              className="w-full py-2.5 rounded-xl bg-[#faf3e7] hover:bg-[#eee7db] text-[#193325] text-xs font-bold transition-colors"
            >
              {lang === 'ar' ? 'توجيه إلى أقرب فرع' : 'Directions to Nearest Branch'}
            </button>
          </article>

          {/* Card 3 */}
          <article className="hearth-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5 min-w-0">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#f4ede1] text-[#193325] flex items-center justify-center">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-extrabold text-[#1e1b14]">
                {lang === 'ar' ? 'أوقات الدوام والتواصل' : 'Opening Hours & Contact'}
              </h3>

              <div className="space-y-2 text-xs text-[#424843] pt-1">
                <div className="flex justify-between gap-2">
                  <span>{lang === 'ar' ? 'السبت - الخميس:' : 'Sat – Thu:'}</span>
                  <span className="font-bold text-[#1e1b14] tabular-nums">
                    {lang === 'ar' ? '06:00 ص – 12:00 ليلاً' : '06:00 AM – 12:00 AM'}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>{lang === 'ar' ? 'يوم الجمعة:' : 'Friday Morning:'}</span>
                  <span className="font-bold text-[#1e1b14] tabular-nums">
                    {lang === 'ar' ? '06:00 ص – 11:30 ص' : '06:00 AM – 11:30 AM'}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>{lang === 'ar' ? 'الجمعة (مساءً):' : 'Friday Evening:'}</span>
                  <span className="font-bold text-[#1e1b14] tabular-nums">
                    {lang === 'ar' ? '01:00 م – 12:00 ليلاً' : '01:00 PM – 12:00 AM'}
                  </span>
                </div>
              </div>

              <div className="pt-2 space-y-1.5 text-xs border-t border-[#2f4a3a]/10">
                <p className="font-extrabold text-[#193325] tabular-nums" dir="ltr">
                  +20 150 895 2844
                </p>
                <p className="text-[#424843]">
                  {lang === 'ar'
                    ? 'توصيل سريع متاح عبر الواتساب المباشر'
                    : 'Fast delivery available via direct WhatsApp'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#faf3e7] hover:bg-[#eee7db] text-[#193325] text-xs font-bold transition-colors"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === 'ar' ? 'اتصال / حجز' : 'Contact'}</span>
              </button>

              <a
                href={buildWhatsAppUrl(
                  lang === 'ar'
                    ? 'مرحباً مناقيشو، أرغب بالتواصل معكم.'
                    : 'Hello Manaqeesho, I would like to get in touch.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  onTrackWhatsAppClick(lang === 'ar' ? 'محادثة سريعة' : 'Quick Chat')
                }
                className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#193325] hover:bg-[#2f4a3a] text-[#fff8ef] text-xs font-bold transition-colors"
              >
                <WhatsAppGlyph className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
              </a>
            </div>
          </article>
        </div>

        {/* Clean Testimonial Strip */}
        <div className="rounded-2xl bg-white border border-[#2f4a3a]/8 px-5 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="flex items-center gap-1 shrink-0">
              <span className="w-8 h-8 rounded-full bg-[#193325] text-[#fff8ef] text-xs font-bold flex items-center justify-center">
                س
              </span>
              <span className="w-8 h-8 rounded-full bg-[#2f4a3a] text-[#fff8ef] text-xs font-bold flex items-center justify-center">
                م
              </span>
              <span className="w-8 h-8 rounded-full bg-[#815500] text-[#fff8ef] text-xs font-bold flex items-center justify-center">
                ع
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-[#1e1b14]">
                {lang === 'ar'
                  ? '"أطيب منقوشة زعتر ذقتها بالرياض بلا منازع"'
                  : '"The finest wild zaatar manousheh in Riyadh, hands down."'}
              </p>
              <p className="text-xs text-[#424843]">
                {lang === 'ar'
                  ? 'سعد العتيبي · عميل دائم منذ 3 سنوات'
                  : 'Saad Al-Otaibi · Regular guest for 3 years'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-0.5 text-[#e2a23b]">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-4 h-4 fill-[#e2a23b]" aria-hidden="true" />
              ))}
            </div>
            <span className="text-xs font-bold text-[#1e1b14] tabular-nums">
              {lang === 'ar' ? '4.9 من 5' : '4.9 / 5'}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
