import React, { useState } from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import {
  BRANCHES,
  buildWhatsAppUrl,
  CURRENCY_LABEL,
} from '../data/bakeryData';
import { BakeryProduct, CartItem, Language } from '../types';
import { HearthImage, WhatsAppGlyph } from './HearthMedia';

interface CartDrawerProps {
  lang: Language;
  isOpen: boolean;
  items: CartItem[];
  products: BakeryProduct[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onTrackWhatsAppClick: (label: string) => void;
}

export function CartDrawer({
  lang,
  isOpen,
  items,
  products,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onTrackWhatsAppClick,
}: CartDrawerProps) {
  const [fulfillment, setFulfillment] = useState<'delivery' | 'pickup'>('delivery');
  const [branchId, setBranchId] = useState(BRANCHES[0].id);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [address, setAddress] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const selectedBranch =
    BRANCHES.find((b) => b.id === branchId) || BRANCHES[0];

  const detailed = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return {
        ...item,
        product,
        lineTotal: product.price * item.quantity,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = detailed.reduce((sum, entry) => sum + entry.lineTotal, 0);
  const deliveryFee =
    fulfillment === 'pickup' || subtotal === 0 || subtotal >= 90 ? 0 : 12;
  const total = subtotal + deliveryFee;

  const buildOrderMessage = () => {
    if (detailed.length === 0) {
      return lang === 'ar'
        ? 'مرحباً مناقيشو، أرغب بطلب مناقيش ومعجنات طازجة.'
        : 'Hello Manaqeesho, I would like to place a fresh bakery order.';
    }

    const lines = detailed.map(
      (entry) =>
        `• ${entry.quantity}× ${entry.product.name[lang]} (${entry.lineTotal} ${CURRENCY_LABEL[lang]})`
    );

    if (lang === 'ar') {
      return [
        'مرحباً مناقيشو، طلب جديد:',
        ...lines,
        `الاستلام: ${
          fulfillment === 'pickup'
            ? `استلام من ${selectedBranch.name.ar}`
            : `توصيل إلى ${address.trim() || 'العنوان المحدد'}`
        }`,
        `الاسم: ${customerName.trim() || 'عميل'} | الجوال: ${customerPhone.trim() || '-'}`,
        `الإجمالي: ${total} ر.س`,
      ].join('\n');
    }

    return [
      'Hello Manaqeesho, new order:',
      ...lines,
      `Fulfillment: ${
        fulfillment === 'pickup'
          ? `Pickup at ${selectedBranch.name.en}`
          : `Delivery to ${address.trim() || 'provided address'}`
      }`,
      `Customer: ${customerName.trim() || 'Guest'} | Phone: ${customerPhone.trim() || '-'}`,
      `Total: ${total} SAR`,
    ].join('\n');
  };

  const handleSendWhatsApp = () => {
    if (detailed.length > 0 && fulfillment === 'delivery' && !address.trim()) {
      setErrorMsg(
        lang === 'ar'
          ? 'يرجى إدخال الحي أو عنوان التوصيل أو اختيار الاستلام من الفرع.'
          : 'Please enter a delivery address or switch to branch pickup.'
      );
      return;
    }

    setErrorMsg('');
    const msg = buildOrderMessage();
    onTrackWhatsAppClick(
      detailed.length > 0
        ? `${detailed.length} items (${total} ${CURRENCY_LABEL[lang]})`
        : 'Direct WhatsApp'
    );
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    if (detailed.length > 0) {
      onClearCart();
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1e1b14]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'ar' ? 'سلة الطلب والواتساب' : 'WhatsApp Order Bag'}
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <aside className="relative z-10 w-full max-w-md bg-[#fff8ef] h-full flex flex-col shadow-2xl border-s border-[#2f4a3a]/12">
        <div className="px-6 py-4 bg-[#faf3e7] border-b border-[#2f4a3a]/10 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold text-[#1e1b14]">
              {lang === 'ar' ? 'سلة الطلب عبر واتساب' : 'WhatsApp Order Bag'}
            </h2>
            <p className="text-xs text-[#424843] tabular-nums" dir="ltr">
              WhatsApp: +20 150 895 2844
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
            className="p-2 rounded-full hover:bg-[#eee7db] text-[#193325]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {detailed.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <p className="text-base font-bold text-[#1e1b14]">
                {lang === 'ar' ? 'سلة الأصناف فارغة حالياً' : 'Your bag is currently empty'}
              </p>
              <p className="text-xs text-[#424843] max-w-xs mx-auto leading-relaxed">
                {lang === 'ar'
                  ? 'يمكنك إضافة أصناف متعددة من المنيو أو بدء محادثة واتساب مباشرة مع المخبز الآن.'
                  : 'Add multiple items from the menu or start a direct WhatsApp order right now.'}
              </p>
              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#feba51] hover:bg-[#e2a23b] text-[#1e1b14] text-sm font-extrabold hearth-golden-shadow"
              >
                <WhatsAppGlyph className="w-4 h-4" />
                <span>
                  {lang === 'ar' ? 'فتح محادثة واتساب مباشرة' : 'Open Direct WhatsApp'}
                </span>
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {detailed.map((entry) => (
                  <div
                    key={entry.productId}
                    className="hearth-card rounded-xl p-3 flex items-center gap-3"
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#f4ede1] shrink-0">
                      <HearthImage
                        src={entry.product.image}
                        alt={entry.product.name[lang]}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#1e1b14] truncate">
                          {entry.product.name[lang]}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(entry.productId)}
                          aria-label={lang === 'ar' ? 'حذف' : 'Remove'}
                          className="text-[#764a23] hover:text-[#ba1a1a]"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <div className="inline-flex items-center rounded-full border border-[#2f4a3a]/15 bg-[#faf3e7] px-1 py-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(entry.productId, -1)}
                            className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-white"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-extrabold tabular-nums">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(entry.productId, 1)}
                            className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-white"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-extrabold text-[#193325] tabular-nums whitespace-nowrap">
                          {entry.lineTotal} {CURRENCY_LABEL[lang]}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-[#f4ede1]">
                <button
                  type="button"
                  onClick={() => setFulfillment('delivery')}
                  className={`py-2 rounded-full text-xs font-bold transition-colors ${
                    fulfillment === 'delivery'
                      ? 'bg-[#193325] text-[#fff8ef]'
                      : 'text-[#424843]'
                  }`}
                >
                  {lang === 'ar' ? 'توصيل للمنزل' : 'Home Delivery'}
                </button>
                <button
                  type="button"
                  onClick={() => setFulfillment('pickup')}
                  className={`py-2 rounded-full text-xs font-bold transition-colors ${
                    fulfillment === 'pickup'
                      ? 'bg-[#193325] text-[#fff8ef]'
                      : 'text-[#424843]'
                  }`}
                >
                  {lang === 'ar' ? 'استلام من الفرع' : 'Branch Pickup'}
                </button>
              </div>

              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={lang === 'ar' ? 'الاسم (اختياري)' : 'Name (optional)'}
                    className="hearth-input rounded-lg px-3 py-2 text-xs"
                  />
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="05XXXXXXXX"
                    className="hearth-input rounded-lg px-3 py-2 text-xs tabular-nums"
                  />
                </div>

                {fulfillment === 'delivery' ? (
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={
                      lang === 'ar'
                        ? 'الحي والشارع للتوصيل...'
                        : 'Neighborhood & delivery street...'
                    }
                    className="hearth-input w-full rounded-lg px-3 py-2 text-xs"
                  />
                ) : (
                  <select
                    value={branchId}
                    onChange={(e) => setBranchId(e.target.value)}
                    className="hearth-input w-full rounded-lg px-3 py-2 text-xs"
                  >
                    {BRANCHES.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name[lang]}
                      </option>
                    ))}
                  </select>
                )}

                {errorMsg && (
                  <p className="text-xs font-semibold text-[#93000a] bg-[#ffdad6] px-3 py-2 rounded-lg">
                    {errorMsg}
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        {detailed.length > 0 && (
          <div className="px-6 py-4 bg-[#faf3e7] border-t border-[#2f4a3a]/10 space-y-3">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-[#424843]">
                <span>{lang === 'ar' ? 'المجموع الفرعي' : 'Subtotal'}</span>
                <span className="tabular-nums font-bold">
                  {subtotal} {CURRENCY_LABEL[lang]}
                </span>
              </div>
              <div className="flex justify-between text-[#424843]">
                <span>{lang === 'ar' ? 'التوصيل (مجاني فوق 90)' : 'Delivery (Free 90+)'}</span>
                <span className="tabular-nums font-bold">
                  {deliveryFee === 0
                    ? lang === 'ar'
                      ? 'مجاني'
                      : 'Free'
                    : `${deliveryFee} ${CURRENCY_LABEL[lang]}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-[#193325] pt-1 border-t border-[#2f4a3a]/10">
                <span>{lang === 'ar' ? 'الإجمالي' : 'Total'}</span>
                <span className="tabular-nums">
                  {total} {CURRENCY_LABEL[lang]}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#feba51] hover:bg-[#e2a23b] text-[#1e1b14] text-sm font-extrabold hearth-golden-shadow transition-colors"
            >
              <WhatsAppGlyph className="w-4 h-4" />
              <span>
                {lang === 'ar'
                  ? 'إرسال الطلب عبر واتساب'
                  : 'Send Order via WhatsApp'}
              </span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
