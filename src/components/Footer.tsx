import React from 'react';
import { MapPin, Phone, Share2 } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/bakeryData';
import { Language, ScreenView } from '../types';

interface FooterProps {
  lang: Language;
  onNavigate: (view: ScreenView) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#f4ede1] border-t border-[#2f4a3a]/10 pt-10 sm:pt-12 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-[#2f4a3a]/10">
          {/* Col 1: Brand Summary */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold text-[#193325]">
                {lang === 'ar' ? 'مناقيشو' : 'Manaqeesho'}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-[#ffddb2] text-[#714b00] text-[11px] font-bold">
                {lang === 'ar' ? 'أفران الحطب' : 'Woodfired Oven'}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[#424843]">
              {lang === 'ar'
                ? 'نقدم أشهى المناقيش الشامية على الحطب، المعجنات الطازجة والحلويات الشرقية الفاخرة بأصالة الطعم وشغف الضيافة.'
                : 'Serving authentic woodfired Levantine manakish, warm pastries, and traditional Eastern sweets crafted with care.'}
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-[#1e1b14]">
              {lang === 'ar' ? 'روابط سريعة' : 'Quick Links'}
            </h3>
            <ul className="space-y-1.5 text-xs text-[#424843]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="hover:text-[#193325] transition-colors"
                >
                  {lang === 'ar' ? 'قائمة المعجنات والمناقيش' : 'Manakish & Pastries Menu'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#193325] transition-colors"
                >
                  {lang === 'ar' ? 'حكايتنا مع الفرن التراثي' : 'Our Heritage Story'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#193325] transition-colors"
                >
                  {lang === 'ar' ? 'حجز طلبات المناسبات' : 'Catering & Events'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  className="hover:text-[#193325] transition-colors"
                >
                  {lang === 'ar' ? 'لوحة تحكم المخبز' : 'Bakery Dashboard'}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Opening Hours */}
          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-[#1e1b14]">
              {lang === 'ar' ? 'أوقات العمل' : 'Opening Hours'}
            </h3>
            <div className="space-y-1.5 text-xs text-[#424843]">
              <div className="flex justify-between gap-3">
                <span>{lang === 'ar' ? 'السبت - الخميس:' : 'Sat – Thu:'}</span>
                <span className="font-bold text-[#1e1b14] tabular-nums">
                  {lang === 'ar' ? '6:00 ص – 12:00 م' : '6:00 AM – 12:00 AM'}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span>{lang === 'ar' ? 'الجمعة:' : 'Friday:'}</span>
                <span className="font-bold text-[#1e1b14] tabular-nums text-end">
                  {lang === 'ar'
                    ? '6:00 ص – 11:30 ص / 1:00 م – 12:00 م'
                    : '6:00 – 11:30 AM / 1:00 PM – 12:00 AM'}
                </span>
              </div>
              <p className="text-[11px] text-[#764a23] pt-1">
                {lang === 'ar'
                  ? 'الخبز طازج على مدار الساعة'
                  : 'Fresh bread baked continuously'}
              </p>
            </div>
          </div>

          {/* Col 4: Branches & Direct Contact */}
          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-[#1e1b14]">
              {lang === 'ar' ? 'الفروع والتواصل' : 'Branches & Contact'}
            </h3>
            <p className="text-xs text-[#424843]">
              {lang === 'ar'
                ? 'الفرع الرئيسي: حي الياسمين، طريق أنس بن مالك، الرياض'
                : 'Flagship: Al-Yasmin District, Anas Bin Malik Rd, Riyadh'}
            </p>
            <p className="text-xs text-[#424843]">
              {lang === 'ar'
                ? 'فرع السليمانية: شارع عبدالله بن رواحة، الرياض'
                : 'Sulaimaniyah: Abdullah Bin Rawahah St, Riyadh'}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href={buildWhatsAppUrl(
                  lang === 'ar'
                    ? 'مرحباً مناقيشو، أرغب بالاستفسار عن الطلبات.'
                    : 'Hello Manaqeesho, I would like to inquire about an order.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-8 h-8 rounded-full border border-[#2f4a3a]/15 bg-white flex items-center justify-center text-[#193325] hover:bg-[#faf3e7]"
              >
                <Phone className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('branches')}
                aria-label={lang === 'ar' ? 'خريطة الفروع' : 'Branch Map'}
                className="w-8 h-8 rounded-full border border-[#2f4a3a]/15 bg-white flex items-center justify-center text-[#193325] hover:bg-[#faf3e7]"
              >
                <MapPin className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                aria-label={lang === 'ar' ? 'تواصل معنا' : 'Contact'}
                className="w-8 h-8 rounded-full border border-[#2f4a3a]/15 bg-white flex items-center justify-center text-[#193325] hover:bg-[#faf3e7]"
              >
                <Share2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#424843]">
          <p>
            {lang === 'ar'
              ? '© 2026 مطعم ومخبز مناقيشو. جميع الحقوق محفوظة.'
              : '© 2026 Manaqeesho Bakery & Ovenhouse. All rights reserved.'}
          </p>
          <p>
            {lang === 'ar'
              ? 'مصنوع بمحبة على نار الحطب الطبيعي'
              : 'Crafted with warmth over natural wood fire'}
          </p>
        </div>
      </div>
    </footer>
  );
}
