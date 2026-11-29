import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Flame,
  Lightbulb,
  MessageSquare,
  Plus,
  RefreshCw,
  Search,
  Store,
  Trash2,
  X,
} from 'lucide-react';
import { CATEGORIES, CURRENCY_LABEL } from '../data/bakeryData';
import { BakeryProduct, CategoryId, Language, PromoOffer } from '../types';
import { HearthImage } from './HearthMedia';

interface DashboardScreenProps {
  lang: Language;
  products: BakeryProduct[];
  whatsappOrdersCount: number;
  promo: PromoOffer;
  onUpdateProduct: (id: string, patch: Partial<BakeryProduct>) => void;
  onAddProduct: (product: BakeryProduct) => void;
  onDeleteProduct: (id: string) => void;
  onSavePromo: (promo: PromoOffer) => void;
  onPublishSync: () => void;
}

const ITEMS_PER_PAGE = 6;

export function DashboardScreen({
  lang,
  products,
  whatsappOrdersCount,
  promo,
  onUpdateProduct,
  onAddProduct,
  onDeleteProduct,
  onSavePromo,
  onPublishSync,
}: DashboardScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [ovenTemp, setOvenTemp] = useState(340);

  // Add Item Modal
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newNameAr, setNewNameAr] = useState('');
  const [newNameEn, setNewNameEn] = useState('');
  const [newCategory, setNewCategory] =
    useState<Exclude<CategoryId, 'all'>>('manakish');
  const [newPrice, setNewPrice] = useState('15');
  const [newDescAr, setNewDescAr] = useState('');
  const [newTemplate, setNewTemplate] = useState('');

  // Promo Modal
  const [isPromoOpen, setIsPromoOpen] = useState(false);
  const [promoTitleAr, setPromoTitleAr] = useState(promo.title.ar);
  const [promoTitleEn, setPromoTitleEn] = useState(promo.title.en);
  const [promoCode, setPromoCode] = useState(promo.discountCode);
  const [promoActive, setPromoActive] = useState(promo.active);

  const availableCount = products.filter((p) => p.available).length;
  const topProduct = useMemo(() => {
    return (
      [...products].sort((a, b) => b.weeklyOrders - a.weeklyOrders)[0] ||
      products[0]
    );
  }, [products]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: products.length };
    for (const p of products) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, [products]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        p.name.ar.toLowerCase().includes(q) ||
        p.name.en.toLowerCase().includes(q) ||
        p.whatsappTemplate.toLowerCase().includes(q)
      );
    });
  }, [products, selectedCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const pagedProducts = filtered.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const handleCopyTemplate = async (product: BakeryProduct) => {
    try {
      await navigator.clipboard.writeText(product.whatsappTemplate);
      setCopiedId(product.id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      setCopiedId(null);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(products, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'manaqeesho-menu.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNameAr.trim()) return;
    const priceNum = Math.max(1, Number(newPrice) || 15);
    const created: BakeryProduct = {
      id: `item-${Date.now()}`,
      category: newCategory,
      name: {
        ar: newNameAr.trim(),
        en: newNameEn.trim() || newNameAr.trim(),
      },
      description: {
        ar:
          newDescAr.trim() ||
          'تحضير طازج يومياً في فرن الحجر الطبيعي مع مكونات بلدية مختارة.',
        en: 'Freshly stone-baked daily with authentic Levantine ingredients.',
      },
      price: priceNum,
      image: '/src/assets/images/manakish_zaatar_royal_1795776564799.jpg',
      available: true,
      vegetarian: newCategory !== 'meats',
      weeklyOrders: 1,
      whatsappTemplate:
        newTemplate.trim() || `أرغب بطلب 1× ${newNameAr.trim()} من مناقيشو`,
    };
    onAddProduct(created);
    setNewNameAr('');
    setNewNameEn('');
    setNewPrice('15');
    setNewDescAr('');
    setNewTemplate('');
    setIsAddOpen(false);
    setCurrentPage(1);
  };

  const handleSavePromoForm = (e: React.FormEvent) => {
    e.preventDefault();
    onSavePromo({
      active: promoActive,
      title: { ar: promoTitleAr.trim(), en: promoTitleEn.trim() },
      description: promo.description,
      discountCode: promoCode.trim().toUpperCase() || 'HEARTH15',
    });
    setIsPromoOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10 space-y-6 min-w-0">
      {/* 1. Dashboard Header Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white border border-[#2f4a3a]/12 flex items-center justify-center text-[#193325] shadow-sm shrink-0">
            <Store className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl sm:text-[28px] font-extrabold text-[#1e1b14]">
                {lang === 'ar' ? 'لوحة تحكم مناقيشو' : 'Manaqeesho Control Panel'}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-[#ffddb2] text-[#714b00] text-[11px] font-bold">
                {lang === 'ar' ? 'إدارة المنيو المباشر' : 'Live Sync'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#424843] mt-0.5">
              {lang === 'ar'
                ? 'إدارة أصناف الفرن، الأسعار اللحظية، وتحديثات رسائل الواتساب لحساب 201508952844'
                : 'Manage hearth menu items, live pricing, and instant WhatsApp templates to 201508952844'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsAddOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#feba51] hover:bg-[#e2a23b] text-[#1e1b14] text-xs font-extrabold transition-colors"
          >
            <Plus className="w-4 h-4 shrink-0" />
            <span>{lang === 'ar' ? 'إضافة صنف جديد' : 'Add New Item'}</span>
          </button>

          <button
            type="button"
            onClick={onPublishSync}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#193325] hover:bg-[#2f4a3a] text-[#fff8ef] text-xs font-bold transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5 shrink-0" />
            <span>
              {lang === 'ar' ? 'نشر للموقع والواتساب' : 'Publish to Storefront'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            title={lang === 'ar' ? 'تصدير القائمة JSON' : 'Export Menu JSON'}
            aria-label={lang === 'ar' ? 'تصدير القائمة' : 'Export Menu'}
            className="w-10 h-10 rounded-full border border-[#2f4a3a]/15 bg-white hover:bg-[#faf3e7] flex items-center justify-center text-[#193325] transition-colors shrink-0"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 2. 4 KPI Cards Row (2x2 on Mobile, 4x1 on Desktop) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="hearth-card rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-2 min-w-0">
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs font-semibold text-[#424843]">
              {lang === 'ar' ? 'الأصناف المتاحة' : 'Available Items'}
            </p>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#1e1b14] tabular-nums mt-1">
              {availableCount}
              <span className="text-[11px] font-semibold text-[#424843] ms-1">
                /{products.length}
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-[#764a23] mt-1 truncate">
              {lang === 'ar' ? 'مربوط بالموقع' : 'Synced live'}
            </p>
          </div>
          <div className="hidden sm:flex w-11 h-11 rounded-full bg-[#f4ede1] text-[#193325] items-center justify-center shrink-0">
            <Store className="w-5 h-5" />
          </div>
        </div>

        <div className="hearth-card rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-2 min-w-0">
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs font-semibold text-[#424843]">
              {lang === 'ar' ? 'طلبات الواتساب' : 'WhatsApp Orders'}
            </p>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#815500] tabular-nums mt-1">
              {whatsappOrdersCount}
            </div>
            <p className="text-[10px] sm:text-[11px] text-[#424843] mt-1 tabular-nums truncate">
              201508952844
            </p>
          </div>
          <div className="hidden sm:flex w-11 h-11 rounded-full bg-[#ffddb2] text-[#714b00] items-center justify-center shrink-0">
            <MessageSquare className="w-5 h-5" />
          </div>
        </div>

        <div className="hearth-card rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-2 min-w-0">
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs font-semibold text-[#424843]">
              {lang === 'ar' ? 'الأكثر طلباً' : 'Top Item'}
            </p>
            <div className="text-xs sm:text-base font-extrabold text-[#1e1b14] truncate mt-1.5">
              {topProduct?.name[lang]}
            </div>
            <p className="text-[10px] sm:text-[11px] text-[#424843] tabular-nums mt-1">
              {lang === 'ar'
                ? `${topProduct?.weeklyOrders || 0} مباع`
                : `${topProduct?.weeklyOrders || 0} sold`}
            </p>
          </div>
          <div className="hidden sm:flex w-11 h-11 rounded-full bg-[#f4ede1] text-[#815500] items-center justify-center shrink-0">
            <Flame className="w-5 h-5" />
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOvenTemp((t) => (t === 340 ? 380 : 340))}
          className="rounded-2xl bg-[#193325] text-[#fff8ef] p-4 sm:p-5 flex items-center justify-between gap-2 text-start hover:bg-[#2f4a3a] transition-colors min-w-0"
        >
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs text-[#cbead4]">
              {lang === 'ar' ? 'حالة الأفران' : 'Hearth Status'}
            </p>
            <div className="text-sm sm:text-lg font-extrabold text-[#feba51] mt-1 truncate">
              {lang === 'ar' ? 'جاهزية كاملة' : 'Peak Ready'}
            </div>
            <p className="text-[10px] sm:text-[11px] text-[#cbead4] tabular-nums mt-1">
              {ovenTemp}°C
            </p>
          </div>
          <div className="hidden sm:flex w-11 h-11 rounded-full bg-white/10 text-[#feba51] items-center justify-center shrink-0">
            <Flame className="w-5 h-5" />
          </div>
        </button>
      </div>

      {/* 3. Filter Pills & Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setCurrentPage(1);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                  active
                    ? 'bg-[#193325] text-[#fff8ef]'
                    : 'bg-white text-[#424843] border border-[#2f4a3a]/12 hover:bg-[#faf3e7]'
                }`}
              >
                {cat.label[lang]} ({categoryCounts[cat.id] || 0})
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            className="w-4 h-4 text-[#764a23] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder={
              lang === 'ar' ? 'ابحث باسم الصنف أو المكون...' : 'Search by item or template...'
            }
            className="hearth-input w-full rounded-full ps-10 pe-4 py-2 text-xs"
          />
        </div>
      </div>

      {/* 4. Responsive Menu Management Container */}
      <div className="hearth-card rounded-2xl overflow-hidden min-w-0">
        <div className="px-4 sm:px-5 py-3 bg-[#f4ede1] border-b border-[#2f4a3a]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#764a23]">
          <span>
            {lang === 'ar'
              ? 'ملاحظة: يمكنك تعديل السعر أو التوفر أو رسالة الواتساب مباشرة وتنعكس فوراً في المنيو.'
              : 'Tip: Edit price, availability, or WhatsApp template inline to update the live storefront immediately.'}
          </span>
          <span className="font-bold text-[#193325]">
            {lang === 'ar' ? 'الحفظ تلقائي فوري' : 'Auto-saved locally'}
          </span>
        </div>

        {/* Mobile Stacked Cards View (< md) — Zero Horizontal Scroll */}
        <div className="md:hidden divide-y divide-[#2f4a3a]/10">
          {pagedProducts.map((product) => {
            const catLabel =
              CATEGORIES.find((c) => c.id === product.category)?.label[lang] ||
              product.category;

            return (
              <div key={product.id} className="p-4 space-y-3 bg-white">
                <div className="flex items-start gap-3">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#f4ede1] border border-[#2f4a3a]/10 shrink-0">
                    <HearthImage
                      src={product.image}
                      alt={product.name[lang]}
                      className="block w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="text-sm font-extrabold text-[#1e1b14] leading-snug">
                        {product.name.ar}
                      </h2>
                      <button
                        type="button"
                        onClick={() => onDeleteProduct(product.id)}
                        aria-label={lang === 'ar' ? 'حذف الصنف' : 'Delete item'}
                        className="p-1.5 rounded-lg text-[#764a23] hover:bg-[#ffdad6] hover:text-[#93000a] shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-[11px] text-[#424843] mt-0.5">{product.name.en}</p>
                    <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full bg-[#faf3e7] border border-[#2f4a3a]/10 text-[10px] font-semibold text-[#193325]">
                      {catLabel}
                    </span>
                  </div>
                </div>

                {/* Price + Availability Row */}
                <div className="flex items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-1.5">
                    <label className="text-xs font-bold text-[#424843]">
                      {lang === 'ar' ? 'السعر:' : 'Price:'}
                    </label>
                    <input
                      type="number"
                      min={1}
                      step={0.5}
                      dir="ltr"
                      value={product.price}
                      aria-label={`${product.name[lang]} price`}
                      onChange={(e) =>
                        onUpdateProduct(product.id, {
                          price: Math.max(1, Number(e.target.value) || 1),
                        })
                      }
                      className="hearth-input w-20 rounded-lg px-2 py-1.5 text-xs font-extrabold tabular-nums text-center"
                    />
                    <span className="text-xs text-[#424843]">{CURRENCY_LABEL[lang]}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onUpdateProduct(product.id, {
                        available: !product.available,
                      })
                    }
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap ${
                      product.available
                        ? 'bg-[#cbead4] text-[#052013]'
                        : 'bg-[#ffdad6] text-[#93000a]'
                    }`}
                  >
                    {product.available
                      ? lang === 'ar'
                        ? 'متوفر بالفرن'
                        : 'In Stock'
                      : lang === 'ar'
                      ? 'نفدت الكمية'
                      : 'Sold Out'}
                  </button>
                </div>

                {/* WhatsApp Template Row */}
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={product.whatsappTemplate}
                    aria-label={`${product.name[lang]} WhatsApp message`}
                    onChange={(e) =>
                      onUpdateProduct(product.id, {
                        whatsappTemplate: e.target.value,
                      })
                    }
                    className="hearth-input flex-1 min-w-0 rounded-lg px-3 py-2 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => handleCopyTemplate(product)}
                    aria-label={lang === 'ar' ? 'نسخ الرسالة' : 'Copy template'}
                    className="p-2 rounded-lg border border-[#2f4a3a]/12 bg-[#faf3e7] text-[#193325] shrink-0"
                  >
                    {copiedId === product.id ? (
                      <Check className="w-4 h-4 text-[#2f4a3a]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Data Table View (>= md) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-start border-collapse">
            <thead>
              <tr className="border-b border-[#2f4a3a]/10 text-[11px] font-bold text-[#424843] bg-[#faf3e7]">
                <th className="py-3 px-4 text-start w-20">
                  {lang === 'ar' ? 'الصورة' : 'Photo'}
                </th>
                <th className="py-3 px-4 text-start">
                  {lang === 'ar' ? 'اسم الصنف (عربي / إنجليزي)' : 'Item Name'}
                </th>
                <th className="py-3 px-4 text-start w-36">
                  {lang === 'ar' ? 'التصنيف' : 'Category'}
                </th>
                <th className="py-3 px-4 text-start w-32">
                  {lang === 'ar' ? `السعر (${CURRENCY_LABEL[lang]})` : 'Price'}
                </th>
                <th className="py-3 px-4 text-start w-36">
                  {lang === 'ar' ? 'التوفر الفوري' : 'Availability'}
                </th>
                <th className="py-3 px-4 text-start">
                  {lang === 'ar' ? 'نص رسالة الواتساب التلقائية' : 'WhatsApp Template'}
                </th>
                <th className="py-3 px-4 text-center w-24">
                  {lang === 'ar' ? 'إجراءات' : 'Actions'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2f4a3a]/8 text-xs">
              {pagedProducts.map((product) => {
                const catLabel =
                  CATEGORIES.find((c) => c.id === product.category)?.label[lang] ||
                  product.category;

                return (
                  <tr key={product.id} className="hover:bg-[#fff8ef]/60 transition-colors">
                    <td className="py-3 px-4">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#f4ede1] border border-[#2f4a3a]/10">
                        <HearthImage
                          src={product.image}
                          alt={product.name[lang]}
                          className="block w-full h-full object-cover"
                        />
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-bold text-[#1e1b14] text-sm leading-snug">
                        {product.name.ar}
                      </div>
                      <div className="text-[11px] text-[#424843] mt-0.5">
                        {product.name.en}
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <span className="inline-block px-2.5 py-1 rounded-full bg-[#faf3e7] border border-[#2f4a3a]/10 text-[11px] font-semibold text-[#193325] whitespace-nowrap">
                        {catLabel}
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          min={1}
                          step={0.5}
                          dir="ltr"
                          value={product.price}
                          aria-label={`${product.name[lang]} price`}
                          onChange={(e) =>
                            onUpdateProduct(product.id, {
                              price: Math.max(1, Number(e.target.value) || 1),
                            })
                          }
                          className="hearth-input w-20 rounded-lg px-2.5 py-1.5 text-xs font-extrabold tabular-nums text-center"
                        />
                        <span className="text-[11px] text-[#424843] shrink-0">
                          {CURRENCY_LABEL[lang]}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateProduct(product.id, {
                            available: !product.available,
                          })
                        }
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold transition-colors whitespace-nowrap ${
                          product.available
                            ? 'bg-[#cbead4] text-[#052013]'
                            : 'bg-[#ffdad6] text-[#93000a]'
                        }`}
                      >
                        <span>
                          {product.available
                            ? lang === 'ar'
                              ? 'متوفر بالفرن'
                              : 'In Stock'
                            : lang === 'ar'
                            ? 'نفدت الكمية'
                            : 'Sold Out'}
                        </span>
                      </button>
                    </td>

                    <td className="py-3 px-4">
                      <input
                        type="text"
                        value={product.whatsappTemplate}
                        aria-label={`${product.name[lang]} WhatsApp message`}
                        onChange={(e) =>
                          onUpdateProduct(product.id, {
                            whatsappTemplate: e.target.value,
                          })
                        }
                        className="hearth-input w-full min-w-[200px] rounded-lg px-3 py-1.5 text-xs"
                      />
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleCopyTemplate(product)}
                          title={lang === 'ar' ? 'نسخ الرسالة' : 'Copy template'}
                          aria-label={lang === 'ar' ? 'نسخ الرسالة' : 'Copy template'}
                          className="p-2 rounded-lg hover:bg-[#faf3e7] text-[#193325] transition-colors"
                        >
                          {copiedId === product.id ? (
                            <Check className="w-4 h-4 text-[#2f4a3a]" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteProduct(product.id)}
                          title={lang === 'ar' ? 'حذف الصنف' : 'Delete item'}
                          aria-label={lang === 'ar' ? 'حذف الصنف' : 'Delete item'}
                          className="p-2 rounded-lg hover:bg-[#ffdad6] text-[#764a23] hover:text-[#93000a] transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Table Footer Pagination */}
        <div className="px-4 sm:px-5 py-3.5 bg-[#faf3e7] border-t border-[#2f4a3a]/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#424843]">
          <span className="tabular-nums">
            {lang === 'ar'
              ? `عرض ${pagedProducts.length} من أصل ${filtered.length} صنف`
              : `Showing ${pagedProducts.length} of ${filtered.length} items`}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              aria-label="Previous"
              className="w-7 h-7 rounded-full border border-[#2f4a3a]/15 bg-white flex items-center justify-center disabled:opacity-40"
            >
              {lang === 'ar' ? (
                <ChevronRight className="w-3.5 h-3.5" />
              ) : (
                <ChevronLeft className="w-3.5 h-3.5" />
              )}
            </button>

            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                className={`w-7 h-7 rounded-full text-xs font-bold tabular-nums transition-colors ${
                  page === safePage
                    ? 'bg-[#193325] text-[#fff8ef]'
                    : 'bg-white border border-[#2f4a3a]/15 text-[#1e1b14]'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              aria-label="Next"
              className="w-7 h-7 rounded-full border border-[#2f4a3a]/15 bg-white flex items-center justify-center disabled:opacity-40"
            >
              {lang === 'ar' ? (
                <ChevronLeft className="w-3.5 h-3.5" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 5. Bottom Promo Creator Strip */}
      <div className="rounded-2xl bg-[#f4ede1] border border-[#2f4a3a]/10 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          <div className="w-10 h-10 rounded-full bg-[#ffddb2] text-[#714b00] flex items-center justify-center shrink-0">
            <Lightbulb className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-extrabold text-[#1e1b14]">
              {lang === 'ar'
                ? 'تريد إضافة عرض مؤقت لليوم فقط؟'
                : 'Want to Launch a Daily Flash Offer?'}
            </h2>
            <p className="text-xs text-[#424843]">
              {promo.active
                ? lang === 'ar'
                  ? `العرض النشط حالياً: ${promo.title.ar} (${promo.discountCode})`
                  : `Currently active: ${promo.title.en} (${promo.discountCode})`
                : lang === 'ar'
                ? 'يمكنك تفعيل شريط عرض ترويجي يظهر فوراً لزبائن الموقع والواتساب.'
                : 'Activate a live promotional banner that displays immediately across the storefront.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsPromoOpen(true)}
          className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#815500] hover:bg-[#643b15] text-white text-xs font-extrabold transition-colors whitespace-nowrap shrink-0"
        >
          {promo.active
            ? lang === 'ar'
              ? 'تعديل العرض النشط'
              : 'Edit Active Promo'
            : lang === 'ar'
            ? 'إنشاء عرض ترويجي'
            : 'Create Promo Offer'}
        </button>
      </div>

      {/* Add Item Modal */}
      {isAddOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e1b14]/50 p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleCreateProduct}
            className="hearth-card rounded-2xl bg-[#fff8ef] w-full max-w-lg p-5 sm:p-6 space-y-4 my-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#1e1b14]">
                {lang === 'ar' ? 'إضافة صنف جديد للفرن' : 'Add New Bakery Item'}
              </h3>
              <button
                type="button"
                onClick={() => setIsAddOpen(false)}
                className="p-1.5 rounded-full hover:bg-[#f4ede1]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#193325] mb-1">
                  {lang === 'ar' ? 'الاسم بالعربية *' : 'Arabic Name *'}
                </label>
                <input
                  type="text"
                  required
                  value={newNameAr}
                  onChange={(e) => setNewNameAr(e.target.value)}
                  placeholder="مثال: منقوشة لبنة بالزيتون"
                  className="hearth-input w-full rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#193325] mb-1">
                  {lang === 'ar' ? 'الاسم بالإنجليزية' : 'English Name'}
                </label>
                <input
                  type="text"
                  value={newNameEn}
                  onChange={(e) => setNewNameEn(e.target.value)}
                  placeholder="Labneh & Olive Manousheh"
                  className="hearth-input w-full rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#193325] mb-1">
                  {lang === 'ar' ? 'التصنيف' : 'Category'}
                </label>
                <select
                  value={newCategory}
                  onChange={(e) =>
                    setNewCategory(e.target.value as Exclude<CategoryId, 'all'>)
                  }
                  className="hearth-input w-full rounded-lg px-3 py-2 text-sm"
                >
                  {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label[lang]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#193325] mb-1">
                  {lang === 'ar' ? 'السعر (ر.س)' : 'Price (SAR)'}
                </label>
                <input
                  type="number"
                  min={1}
                  step={0.5}
                  dir="ltr"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  className="hearth-input w-full rounded-lg px-3 py-2 text-sm tabular-nums"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#193325] mb-1">
                {lang === 'ar' ? 'وصف الصنف' : 'Description'}
              </label>
              <input
                type="text"
                value={newDescAr}
                onChange={(e) => setNewDescAr(e.target.value)}
                placeholder={
                  lang === 'ar'
                    ? 'لبنة طازجة مع زيتون أسود وزيت زيتون بكر...'
                    : 'Fresh labneh with black olives and virgin olive oil...'
                }
                className="hearth-input w-full rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#193325] mb-1">
                {lang === 'ar' ? 'رسالة واتساب التلقائية' : 'WhatsApp Auto-Message'}
              </label>
              <input
                type="text"
                value={newTemplate}
                onChange={(e) => setNewTemplate(e.target.value)}
                placeholder={
                  lang === 'ar'
                    ? 'أرغب بطلب منقوشة لبنة بالزيتون...'
                    : 'I would like to order Labneh & Olive Manousheh...'
                }
                className="hearth-input w-full rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setIsAddOpen(false)}
                className="px-4 py-2 rounded-full border border-[#2f4a3a]/20 text-xs font-bold"
              >
                {lang === 'ar' ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-[#feba51] hover:bg-[#e2a23b] text-[#1e1b14] text-xs font-extrabold"
              >
                {lang === 'ar' ? 'حفظ وإضافة للمنيو' : 'Save & Publish'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Promo Modal */}
      {isPromoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e1b14]/50 p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSavePromoForm}
            className="hearth-card rounded-2xl bg-[#fff8ef] w-full max-w-md p-5 sm:p-6 space-y-4 my-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#1e1b14]">
                {lang === 'ar' ? 'إعداد العرض الترويجي' : 'Promotional Banner Setup'}
              </h3>
              <button
                type="button"
                onClick={() => setIsPromoOpen(false)}
                className="p-1.5 rounded-full hover:bg-[#f4ede1]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <label className="flex items-center gap-2.5 text-sm font-bold text-[#193325] cursor-pointer">
              <input
                type="checkbox"
                checked={promoActive}
                onChange={(e) => setPromoActive(e.target.checked)}
                className="w-4 h-4 accent-[#193325]"
              />
              <span>
                {lang === 'ar'
                  ? 'تفعيل الشريط الترويجي في الصفحة الرئيسية'
                  : 'Display Promo Banner on Home Page'}
              </span>
            </label>

            <div>
              <label className="block text-xs font-bold text-[#193325] mb-1">
                {lang === 'ar' ? 'عنوان العرض (عربي)' : 'Promo Title (Arabic)'}
              </label>
              <input
                type="text"
                value={promoTitleAr}
                onChange={(e) => setPromoTitleAr(e.target.value)}
                className="hearth-input w-full rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#193325] mb-1">
                {lang === 'ar' ? 'عنوان العرض (إنجليزي)' : 'Promo Title (English)'}
              </label>
              <input
                type="text"
                value={promoTitleEn}
                onChange={(e) => setPromoTitleEn(e.target.value)}
                className="hearth-input w-full rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#193325] mb-1">
                {lang === 'ar' ? 'كود العرض' : 'Promo Code'}
              </label>
              <input
                type="text"
                dir="ltr"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="hearth-input w-full rounded-lg px-3 py-2 text-sm font-bold"
              />
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setIsPromoOpen(false)}
                className="px-4 py-2 rounded-full border border-[#2f4a3a]/20 text-xs font-bold"
              >
                {lang === 'ar' ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-[#193325] text-[#fff8ef] text-xs font-bold"
              >
                {lang === 'ar' ? 'حفظ العرض' : 'Save Offer'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
