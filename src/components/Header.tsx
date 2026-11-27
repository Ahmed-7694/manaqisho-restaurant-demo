import React from 'react';
import { MessageSquare, Settings2 } from 'lucide-react';
import { Language, ScreenView } from '../types';

interface HeaderProps {
  lang: Language;
  activeView: ScreenView;
  cartCount: number;
  onNavigate: (view: ScreenView) => void;
  onToggleLanguage: () => void;
  onOpenCart: () => void;
}

export function Header({
  lang,
  activeView,
  cartCount,
  onNavigate,
  onToggleLanguage,
  onOpenCart,
}: HeaderProps) {
  const navItems: Array<{ id: ScreenView; ar: string; en: string }> = [
    { id: 'home', ar: 'الرئيسية', en: 'Home' },
    { id: 'menu', ar: 'قائمة الطعام', en: 'Menu' },
    { id: 'about', ar: 'من نحن', en: 'About Us' },
    { id: 'branches', ar: 'الفروع وأوقات الدوام', en: 'Branches & Hours' },
    { id: 'contact', ar: 'تواصل معنا', en: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#fff8ef]/95 backdrop-blur-sm border-b border-[#2f4a3a]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        {/* Brand Lockup matching Screenshots */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e2a23b]"
        >
          <span className="text-2xl font-extrabold text-[#193325] tracking-tight">
            {lang === 'ar' ? 'مناقيشو' : 'Manaqeesho'}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-[#ffddb2] text-[#714b00] text-[11px] font-bold">
            {lang === 'ar' ? 'مخبز وأفران' : 'Bakery & Hearth'}
          </span>
        </button>

        {/* Center Navigation Links */}
        <nav
          aria-label={lang === 'ar' ? 'القائمة الرئيسية' : 'Main Navigation'}
          className="hidden lg:flex items-center gap-1.5"
        >
          {navItems.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#2f4a3a] text-[#fff8ef]'
                    : 'text-[#1e1b14] hover:bg-[#f4ede1]'
                }`}
              >
                {lang === 'ar' ? item.ar : item.en}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeView === 'dashboard'
                ? 'bg-[#2f4a3a] text-[#fff8ef]'
                : 'text-[#764a23] hover:bg-[#f4ede1]'
            }`}
          >
            <Settings2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'ar' ? 'لوحة التحكم' : 'Dashboard'}</span>
          </button>
        </nav>

        {/* Actions: AR/EN Toggle + WhatsApp Order Button + Emblem */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
            className="hidden sm:inline-flex items-center rounded-full border border-[#2f4a3a]/15 bg-white p-0.5 text-xs font-bold"
          >
            <span
              className={`px-2 py-1 rounded-full transition-colors ${
                lang === 'ar' ? 'bg-[#2f4a3a] text-[#fff8ef]' : 'text-[#424843]'
              }`}
            >
              AR
            </span>
            <span
              className={`px-2 py-1 rounded-full transition-colors ${
                lang === 'en' ? 'bg-[#2f4a3a] text-[#fff8ef]' : 'text-[#424843]'
              }`}
            >
              EN
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#feba51] hover:bg-[#e2a23b] text-[#1e1b14] text-sm font-bold shadow-sm transition-colors whitespace-nowrap shrink-0"
          >
            <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{lang === 'ar' ? 'اطلب عبر واتساب' : 'Order via WhatsApp'}</span>
            {cartCount > 0 && (
              <span className="tabular-nums inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1.5 rounded-full bg-[#193325] text-[#fff8ef] text-[11px] font-extrabold">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            title={lang === 'ar' ? 'لوحة تحكم مناقيشو' : 'Manaqeesho Dashboard'}
            className="w-9 h-9 rounded-full border border-[#2f4a3a]/15 bg-white flex items-center justify-center text-[11px] font-extrabold text-[#193325] hover:border-[#e2a23b] transition-colors shrink-0"
          >
            {lang === 'ar' ? 'م' : 'M'}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Row */}
      <nav
        aria-label={lang === 'ar' ? 'تنقل الجوال' : 'Mobile Navigation'}
        className="lg:hidden border-t border-[#2f4a3a]/10 px-4 py-2 flex items-center gap-2 overflow-x-auto"
      >
        {[...navItems, { id: 'dashboard' as ScreenView, ar: 'لوحة التحكم', en: 'Dashboard' }].map(
          (item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#2f4a3a] text-[#fff8ef]'
                    : 'text-[#424843] hover:bg-[#f4ede1]'
                }`}
              >
                {lang === 'ar' ? item.ar : item.en}
              </button>
            );
          }
        )}
        <button
          type="button"
          onClick={onToggleLanguage}
          className="px-2.5 py-1 rounded-full border border-[#2f4a3a]/15 bg-white text-[11px] font-bold text-[#193325] shrink-0"
        >
          {lang === 'ar' ? 'EN' : 'AR'}
        </button>
      </nav>
    </header>
  );
}
