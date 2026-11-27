import React, { useMemo, useState } from 'react';
import { Leaf, Minus, Plus, Search, ShoppingBag, Truck, X } from 'lucide-react';
import { buildWhatsAppUrl, CATEGORIES, CURRENCY_LABEL } from '../data/bakeryData';
import { BakeryProduct, CategoryId, Language, ScreenView } from '../types';
import { HearthImage, WhatsAppGlyph } from './HearthMedia';

interface MenuScreenProps {
  lang: Language;
  products: BakeryProduct[];
  onAddToCart: (product: BakeryProduct, qty: number) => void;
  onTrackWhatsAppClick: (productName: string) => void;
  onNavigate: (view: ScreenView) => void;
}

export function MenuScreen({
  lang,
  products,
  onAddToCart,
  onTrackWhatsAppClick,
  onNavigate,
}: MenuScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const getQty = (id: string) => quantities[id] ?? 1;

  const setQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, (prev[id] ?? 1) + delta),
    }));
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: products.length };
    for (const p of products) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (vegOnly && !p.vegetarian) return false;
      if (!q) return true;
      return (
        p.name.ar.toLowerCase().includes(q) ||
        p.name.en.toLowerCase().includes(q) ||
        p.description.ar.toLowerCase().includes(q) ||
        p.description.en.toLowerCase().includes(q)
      );
    });
  }, [products, selectedCategory, vegOnly, searchQuery]);

  const handleOrderNow = (product: BakeryProduct) => {
    const qty = getQty(product.id);
    const total = (product.price * qty).toFixed(2);
    onTrackWhatsAppClick(product.name[lang]);
    const msg =
      lang === 'ar'
        ? `مرحباً مناقيشو، أرغب بطلب:\n• ${qty}× ${product.name.ar}\nالسعر الإجمالي: ${total} ر.س`
        : `Hello Manaqeesho, I would like to order:\n• ${qty}× ${product.name.en}\nTotal: ${total} SAR`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12 space-y-8">
      {/* 1. Menu Header & Delivery Speed Card (Matching Screenshot 4) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-bold text-[#815500]">
            {lang === 'ar'
              ? 'أفران الحطب المشتعلة الآن'
              : 'Woodfired Hearths Lit Now'}
          </p>
          <h1 className="text-3xl sm:text-[40px] font-extrabold text-[#1e1b14]">
            {lang === 'ar'
              ? 'قائمة المخبز وطيبات الفرن'
              : 'Bakery Menu & Oven Favorites'}
          </h1>
          <p className="text-sm sm:text-[15px] text-[#424843] leading-relaxed">
            {lang === 'ar'
              ? 'عجينة بلدية مخمرة ببطء 24 ساعة، تُخبز طازجة أمام عينيك بأجود أنواع الزعتر البري والجبن النابلسي واللحوم الطازجة. اختر وجبتك وستصلك ساخنة مباشرة عبر الواتساب.'
              : '24-hour fermented dough baked fresh to order with wild mountain thyme, aged Nabulsi cheese, and seasoned cuts. Select your order for instant WhatsApp dispatch.'}
          </p>
        </div>

        <div className="hearth-card rounded-2xl px-5 py-4 flex items-center gap-3.5 shrink-0">
          <div className="w-10 h-10 rounded-full bg-[#193325] text-[#fff8ef] flex items-center justify-center shrink-0">
            <Truck className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-extrabold text-[#1e1b14]">
              {lang === 'ar' ? 'توصيل دافئ وسريع' : 'Warm Express Delivery'}
            </p>
            <p className="text-xs text-[#424843] tabular-nums">
              {lang === 'ar'
                ? 'متوسط التجهيز والتوصيل: 25 – 35 دقيقة'
                : 'Avg. prep & delivery: 25 – 35 min'}
            </p>
          </div>
        </div>
      </div>

      {/* 2. Category Tabs, Search & Vegetarian Toggle */}
      <div className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              const count = categoryCounts[cat.id] || 0;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                    active
                      ? 'bg-[#193325] text-[#fff8ef]'
                      : 'bg-white text-[#1e1b14] border border-[#2f4a3a]/12 hover:bg-[#faf3e7]'
                  }`}
                >
                  {cat.label[lang]} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-[#764a23] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'ar' ? 'ابحث عن صنفك المفضل...' : 'Search dishes...'
                }
                className="hearth-input w-full rounded-full ps-10 pe-8 py-2 text-xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear"
                  className="absolute top-1/2 -translate-y-1/2 end-2.5 text-[#764a23]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setVegOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-colors whitespace-nowrap shrink-0 ${
                vegOnly
                  ? 'bg-[#2f4a3a] text-[#fff8ef] border-[#2f4a3a]'
                  : 'bg-white text-[#193325] border-[#2f4a3a]/15 hover:bg-[#faf3e7]'
              }`}
            >
              <Leaf className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'ar' ? 'نباتي' : 'Veg'}</span>
            </button>
          </div>
        </div>

        {/* Fast Order Notice Strip */}
        <div className="rounded-xl bg-[#f4ede1] border border-[#2f4a3a]/10 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <p className="text-[#424843]">
            <strong className="text-[#193325]">
              {lang === 'ar' ? 'تجربة طلب سريعة: ' : 'Instant WhatsApp Order: '}
            </strong>
            {lang === 'ar'
              ? 'زر "اطلب الآن" يجهز لك نص الرسالة في واتساب مباشرة مع اسم الصنف والكمية لتأكيد طلبك بثانية واحدة.'
              : 'Tapping "Order Now" opens WhatsApp pre-filled with the dish and quantity for instant confirmation.'}
          </p>
          <span className="px-2.5 py-0.5 rounded-full bg-[#ffddb2] text-[#714b00] font-bold">
            {lang === 'ar' ? 'خدمة عملاء متاحة الآن' : 'Live Counter Open'}
          </span>
        </div>
      </div>

      {/* 3. 3-Column Product Grid (Matching Screenshot 4) */}
      {filteredProducts.length === 0 ? (
        <div className="hearth-card rounded-2xl p-10 text-center space-y-3">
          <p className="text-base font-bold text-[#1e1b14]">
            {lang === 'ar' ? 'لا توجد أصناف مطابقة للفلتر الحالي' : 'No matching menu items'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
              setVegOnly(false);
            }}
            className="px-5 py-2 rounded-full bg-[#193325] text-[#fff8ef] text-xs font-bold"
          >
            {lang === 'ar' ? 'إعادة ضبط البحث' : 'Reset Filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const qty = getQty(product.id);
            return (
              <article
                key={product.id}
                className={`hearth-card rounded-2xl overflow-hidden flex flex-col justify-between transition-transform duration-150 ${
                  product.available ? 'hover:-translate-y-0.5' : 'opacity-75'
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f4ede1]">
                  <HearthImage
                    src={product.image}
                    alt={product.name[lang]}
                    className="w-full h-full object-cover"
                  />

                  {product.badge && (
                    <span className="absolute top-3 start-3 px-2.5 py-1 rounded-full bg-[#193325]/90 text-[#fff8ef] text-[11px] font-bold">
                      {product.badge[lang]}
                    </span>
                  )}

                  {!product.available && (
                    <span className="absolute top-3 end-3 px-3 py-1 rounded-full bg-[#ba1a1a] text-white text-[11px] font-bold">
                      {lang === 'ar' ? 'نفدت الكمية' : 'Sold Out'}
                    </span>
                  )}

                  <span className="absolute bottom-3 end-3 px-3 py-1 rounded-full bg-white/95 text-[#193325] text-xs font-extrabold tabular-nums shadow-sm whitespace-nowrap">
                    {product.price} {CURRENCY_LABEL[lang]}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <h2 className="text-base font-extrabold text-[#1e1b14]">
                      {product.name[lang]}
                    </h2>
                    <p className="text-xs text-[#424843] leading-relaxed line-clamp-2">
                      {product.description[lang]}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    {/* Quantity Stepper */}
                    <div className="inline-flex items-center rounded-full border border-[#2f4a3a]/15 bg-[#faf3e7] px-1 py-1 shrink-0">
                      <button
                        type="button"
                        disabled={!product.available}
                        onClick={() => setQty(product.id, -1)}
                        aria-label={lang === 'ar' ? 'تقليل' : 'Decrease'}
                        className="w-6 h-6 rounded-full flex items-center justify-center text-[#193325] hover:bg-white disabled:opacity-40"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-extrabold tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        disabled={!product.available}
                        onClick={() => setQty(product.id, 1)}
                        aria-label={lang === 'ar' ? 'زيادة' : 'Increase'}
                        className="w-6 h-6 rounded-full flex items-center justify-center text-[#193325] hover:bg-white disabled:opacity-40"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Direct WhatsApp Button */}
                    <button
                      type="button"
                      disabled={!product.available}
                      onClick={() => handleOrderNow(product)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#feba51] hover:bg-[#e2a23b] text-[#1e1b14] text-xs font-extrabold transition-colors disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      <WhatsAppGlyph className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {product.available
                          ? lang === 'ar'
                            ? 'اطلب الآن'
                            : 'Order Now'
                          : lang === 'ar'
                          ? 'غير متوفر'
                          : 'Unavailable'}
                      </span>
                    </button>

                    {/* Add to Multi-Item Bag */}
                    <button
                      type="button"
                      disabled={!product.available}
                      onClick={() => onAddToCart(product, qty)}
                      title={lang === 'ar' ? 'أضف إلى السلة' : 'Add to Bag'}
                      aria-label={lang === 'ar' ? 'أضف إلى السلة' : 'Add to Bag'}
                      className="p-2.5 rounded-full bg-[#193325] hover:bg-[#2f4a3a] text-[#fff8ef] transition-colors disabled:opacity-45 shrink-0"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* 4. Deep Olive Catering & Heritage Banner (Matching Screenshot 4 Bottom) */}
      <section className="rounded-3xl bg-[#193325] text-[#fff8ef] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs font-bold text-[#feba51]">
            {lang === 'ar' ? 'سر المخبز اللبناني العريق' : 'The Levantine Hearth Secret'}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold leading-snug">
            {lang === 'ar'
              ? 'لماذا طعم مناقيشو فريد؟'
              : 'Why Does Manaqeesho Taste Unmistakable?'}
          </h2>
          <p className="text-sm text-[#cbead4] leading-relaxed max-w-xl">
            {lang === 'ar'
              ? 'نعتمد في مناقيشو على التخمير البطيء لنمنح العجينة قواماً خفيفاً وسهل الهضم. نخبز بحطب السنديان الطبيعي بدرجة حرارة تفوق 400 مئوية لتكتسب الأطراف نكهة الدخان الرائعة والقرمشة الذهبية.'
              : 'Slow cold fermentation creates a light, airy crumb, while natural oak embers over 400°C blister the edges in minutes.'}
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-bold text-[#feba51]">
            <span>
              {lang === 'ar' ? 'طحين عضوي غير مبيض' : 'Unbleached Organic Flour'}
            </span>
            <span>
              {lang === 'ar'
                ? 'زيت زيتون بكر عصرة أولى'
                : 'First-Press Virgin Olive Oil'}
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-[#2f4a3a] border border-white/10 p-6 text-center space-y-3.5">
          <h3 className="text-lg font-extrabold text-[#fff8ef]">
            {lang === 'ar' ? 'لديكم حفلة أو مناسبة؟' : 'Planning an Event or Gathering?'}
          </h3>
          <p className="text-xs text-[#cbead4] leading-relaxed">
            {lang === 'ar'
              ? 'نجهز صناديق الميني معجنات وسخانات الفطائر لجمعاتكم العائلية واجتماعات العمل.'
              : 'Custom mini-manakish boxes and warm pastry trays prepared for family gatherings and corporate meetings.'}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="w-full py-3 rounded-full bg-[#feba51] hover:bg-[#e2a23b] text-[#1e1b14] text-sm font-extrabold transition-colors"
          >
            {lang === 'ar' ? 'طلب عرض أسعار خاص' : 'Request Catering Quote'}
          </button>
        </div>
      </section>
    </div>
  );
}
