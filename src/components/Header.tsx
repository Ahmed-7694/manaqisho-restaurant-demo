import React, { useState } from 'react';
import { Globe, Menu, MessageSquare, Settings2, X } from 'lucide-react';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{ id: ScreenView; ar: string; en: string }> = [
    { id: 'home', ar: 'الرئيسية', en: 'Home' },
    { id: 'menu', ar: 'قائمة الطعام', en: 'Menu' },
    { id: 'about', ar: 'من نحن', en: 'About Us' },
    { id: 'branches', ar: 'الفروع وأوقات الدوام', en: 'Branches & Hours' },
    { id: 'contact', ar: 'تواصل معنا', en: 'Contact' },
  ];

  const handleMobileNav = (view: ScreenView) => {
    setMobileMenuOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-30 w-full bg-[#fff8ef]/95 backdrop-blur-sm border-b border-[#2f4a3a]/10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-10 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4 min-w-0">
        {/* Brand Lockup */}
        <button
          type="button"
          onClick={() => handleMobileNav('home')}
          className="flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e2a23b]"
        >
          <span className="text-xl sm:text-2xl font-extrabold text-[#193325] tracking-tight">
            {lang === 'ar' ? 'مناقيشو' : 'Manaqeesho'}
          </span>
          <span className="hidden sm:inline-block px-2 py-0.5 rounded-md bg-[#ffddb2] text-[#714b00] text-[11px] font-bold">
            {lang === 'ar' ? 'مخبز وأفران' : 'Bakery & Hearth'}
          </span>
        </button>

        {/* Desktop Navigation Links */}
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

        {/* Actions: AR/EN (desktop) + Compact WhatsApp CTA + Hamburger (mobile) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
            className="hidden lg:inline-flex items-center rounded-full border border-[#2f4a3a]/15 bg-white p-0.5 text-xs font-bold"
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
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-full bg-[#feba51] hover:bg-[#e2a23b] text-[#1e1b14] text-xs sm:text-sm font-bold shadow-sm transition-colors whitespace-nowrap shrink-0"
          >
            <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">{lang === 'ar' ? 'اطلب' : 'Order'}</span>
            <span className="hidden sm:inline">
              {lang === 'ar' ? 'اطلب عبر واتساب' : 'Order via WhatsApp'}
            </span>
            {cartCount > 0 && (
              <span className="tabular-nums inline-flex items-center justify-center min-w-[1.2rem] h-5 px-1.5 rounded-full bg-[#193325] text-[#fff8ef] text-[11px] font-extrabold">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            title={lang === 'ar' ? 'لوحة تحكم مناقيشو' : 'Manaqeesho Dashboard'}
            className="hidden lg:flex w-9 h-9 rounded-full border border-[#2f4a3a]/15 bg-white items-center justify-center text-[11px] font-extrabold text-[#193325] hover:border-[#e2a23b] transition-colors shrink-0"
          >
            {lang === 'ar' ? 'م' : 'M'}
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={lang === 'ar' ? 'قائمة التنقل' : 'Toggle menu'}
            className="lg:hidden w-10 h-10 rounded-full border border-[#2f4a3a]/15 bg-white flex items-center justify-center text-[#193325] hover:bg-[#faf3e7] transition-colors shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label={lang === 'ar' ? 'تنقل الجوال' : 'Mobile Navigation'}
          className="lg:hidden border-t border-[#2f4a3a]/10 bg-[#fff8ef] px-4 py-4 space-y-2 shadow-lg"
        >
          <div className="grid grid-cols-2 gap-2">
            {[
              ...navItems,
              { id: 'dashboard' as ScreenView, ar: 'لوحة التحكم', en: 'Dashboard' },
            ].map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleMobileNav(item.id)}
                  className={`px-3.5 py-3 rounded-xl text-xs font-bold text-start transition-colors ${
                    active
                      ? 'bg-[#2f4a3a] text-[#fff8ef]'
                      : 'bg-[#faf3e7] text-[#1e1b14] hover:bg-[#f4ede1]'
                  }`}
                >
                  {lang === 'ar' ? item.ar : item.en}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-[#2f4a3a]/10 flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-[#424843]">
              {lang === 'ar' ? 'لغة العرض' : 'Language'}
            </span>
            <button
              type="button"
              onClick={onToggleLanguage}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#2f4a3a]/15 bg-white text-xs font-bold text-[#193325]"
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
