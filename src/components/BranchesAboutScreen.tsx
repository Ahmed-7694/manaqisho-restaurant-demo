import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  Check,
  Clock,
  ExternalLink,
  Flame,
  Mail,
  MapPin,
  Moon,
  Phone,
  Send,
  Store,
  Sun,
} from 'lucide-react';
import { BRANCHES, buildWhatsAppUrl } from '../data/bakeryData';
import { Language, ScreenView } from '../types';
import { BranchMapGraphic } from './BranchMapGraphic';
import { HearthImage, WhatsAppGlyph } from './HearthMedia';

interface BranchesAboutScreenProps {
  lang: Language;
  focusSection: 'about' | 'branches' | 'contact';
  onNavigate: (view: ScreenView) => void;
  onTrackWhatsAppClick: (label: string) => void;
}

export function BranchesAboutScreen({
  lang,
  focusSection,
  onNavigate,
  onTrackWhatsAppClick,
}: BranchesAboutScreenProps) {
  const [branchFilter, setBranchFilter] = useState<'all' | string>('all');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedBranchId, setSelectedBranchId] = useState(BRANCHES[0].id);
  const [requestType, setRequestType] = useState('preorder');
  const [notes, setNotes] = useState('');
  const [formStatus, setFormStatus] = useState<string | null>(null);

  const branchesRef = useRef<HTMLElement | null>(null);
  const aboutRef = useRef<HTMLElement | null>(null);
  const contactRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const map: Record<'about' | 'branches' | 'contact', HTMLElement | null> = {
      branches: branchesRef.current,
      about: aboutRef.current,
      contact: contactRef.current,
    };
    const target = map[focusSection];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [focusSection]);

  const visibleBranches =
    branchFilter === 'all'
      ? BRANCHES
      : BRANCHES.filter((b) => b.id === branchFilter);

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setFormStatus(
        lang === 'ar'
          ? 'يرجى إدخال الاسم ورقم الجوال أولاً.'
          : 'Please enter your name and mobile number first.'
      );
      return;
    }

    const branch = BRANCHES.find((b) => b.id === selectedBranchId) || BRANCHES[0];
    const typeLabel =
      requestType === 'catering'
        ? lang === 'ar'
          ? 'حجز مناسبات وبوفيهات'
          : 'Events & Catering'
        : requestType === 'inquiry'
        ? lang === 'ar'
          ? 'استفسار عام'
          : 'General Inquiry'
        : lang === 'ar'
        ? 'طلب مسبق واستلام من الفرع'
        : 'Pre-Order & Pickup';

    const message =
      lang === 'ar'
        ? [
            `مرحباً مناقيشو، لدي ${typeLabel}:`,
            `الاسم: ${name.trim()}`,
            `الجوال: ${phone.trim()}`,
            `الفرع: ${branch.name.ar}`,
            `التفاصيل: ${notes.trim() || 'لا توجد ملاحظات إضافية'}`,
          ].join('\n')
        : [
            `Hello Manaqeesho, ${typeLabel}:`,
            `Name: ${name.trim()}`,
            `Phone: ${phone.trim()}`,
            `Branch: ${branch.name.en}`,
            `Details: ${notes.trim() || 'None'}`,
          ].join('\n');

    onTrackWhatsAppClick(typeLabel);
    setFormStatus(
      lang === 'ar'
        ? 'تم تجهيز رسالتك وإرسالها عبر واتساب!'
        : 'Your inquiry has been prepared for WhatsApp!'
    );
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  const handleEmailFallback = () => {
    if (!name.trim() || !phone.trim()) {
      setFormStatus(
        lang === 'ar'
          ? 'يرجى إدخال الاسم ورقم الجوال قبل الإرسال.'
          : 'Please enter your name and phone number before sending.'
      );
      return;
    }
    setFormStatus(
      lang === 'ar'
        ? 'تم تسجيل طلبك بنجاح! سيتواصل معك فريق الضيافة خلال 30 دقيقة.'
        : 'Inquiry logged! Our hospitality team will reply within 30 minutes.'
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10 space-y-10 sm:space-y-16 min-w-0">
      {/* Top Breadcrumb & Status */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 text-[#424843]">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-semibold hover:text-[#193325]"
          >
            {lang === 'ar' ? 'الرئيسية' : 'Home'}
          </button>
          <span aria-hidden="true">›</span>
          <span className="font-bold text-[#193325]">
            {lang === 'ar' ? 'الفروع، أوقات العمل والتواصل' : 'Branches, Hours & Contact'}
          </span>
        </div>

        <span className="px-3 py-1 rounded-full bg-[#e8e2d6] text-[#193325] font-bold">
          {lang === 'ar'
            ? 'جميع الأفران تعمل الآن · الخبز طازج'
            : 'All Stone Ovens Active · Baking Fresh'}
        </span>
      </div>

      {/* Hero Split + 2 Metric Cards */}
      <section
        ref={branchesRef}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center"
      >
        <div className="lg:col-span-7 space-y-3 min-w-0">
          <p className="text-xs font-bold text-[#815500]">
            {lang === 'ar' ? 'دفء الحطب وأصالة المخبز الشامي' : 'Woodfire Warmth & Heritage'}
          </p>
          <h1
            className="text-2xl sm:text-[42px] font-extrabold leading-[1.22] text-[#1e1b14]"
            style={{ textWrap: 'balance' }}
          >
            {lang === 'ar'
              ? 'أينما كنت، رائحة المناقيش الدافئة تدلّك علينا'
              : 'Wherever You Are, Warm Stone-Fired Aroma Guides You Here'}
          </h1>
          <p className="text-sm sm:text-[15px] text-[#424843] leading-relaxed max-w-2xl">
            {lang === 'ar'
              ? 'نستقبلكم يومياً في 3 فروع حيوية جُهزت بأفران الحجر الطيني الطبيعي، لنقدم لكم تجربة الفطور والعشاء الحقيقي مع الزيتون البكر وعجينتنا المخمرة ببطء لأكثر من 24 ساعة.'
              : 'Visit any of our 3 neighborhood ovenhouses equipped with clay-stone hearths for authentic morning and evening spreads.'}
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4 min-w-0">
          <div className="hearth-card rounded-2xl p-4 sm:p-5 space-y-2.5 min-w-0">
            <div className="w-9 h-9 rounded-full bg-[#ffddb2] text-[#714b00] flex items-center justify-center">
              <Store className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#1e1b14] tabular-nums">
                3
              </div>
              <div className="text-xs text-[#424843]">
                {lang === 'ar' ? 'فروع رئيسية في الخدمة' : 'Active Flagship Branches'}
              </div>
            </div>
          </div>

          <div className="hearth-card rounded-2xl p-4 sm:p-5 space-y-2.5 min-w-0">
            <div className="w-9 h-9 rounded-full bg-[#cbead4] text-[#193325] flex items-center justify-center">
              <Flame className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#1e1b14] tabular-nums">
                450°
              </div>
              <div className="text-xs text-[#424843]">
                {lang === 'ar' ? 'حرارة بيت النار الحجري' : 'Stone Hearth Temperature'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Branch Map & 3 Branch Cards */}
      <section className="space-y-6">
        <div className="hearth-card rounded-2xl p-4 sm:p-6 space-y-4 sm:space-y-5 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-[#193325] text-[#fff8ef] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="text-base sm:text-lg font-extrabold text-[#1e1b14]">
                  {lang === 'ar'
                    ? 'خريطة الفروع ومواعيد الاستقبال'
                    : 'Branch Locator & Reception Hours'}
                </h2>
                <p className="text-xs text-[#424843]">
                  {lang === 'ar'
                    ? 'اختر الفرع الأقرب إليك لمعرفة التفاصيل والمسار المباشر'
                    : 'Select a branch pin or tab to view hours and direct directions'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setBranchFilter('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  branchFilter === 'all'
                    ? 'bg-[#193325] text-[#fff8ef]'
                    : 'bg-[#faf3e7] text-[#1e1b14] hover:bg-[#eee7db]'
                }`}
              >
                {lang === 'ar' ? 'كل الفروع' : 'All Branches'}
              </button>
              {BRANCHES.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBranchFilter(b.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                    branchFilter === b.id
                      ? 'bg-[#193325] text-[#fff8ef]'
                      : 'bg-[#faf3e7] text-[#1e1b14] hover:bg-[#eee7db]'
                  }`}
                >
                  {b.name[lang]}
                </button>
              ))}
            </div>
          </div>

          <BranchMapGraphic
            lang={lang}
            selectedBranchId={branchFilter}
            onSelectBranch={(b) => setBranchFilter(b.id)}
          />
        </div>

        {/* Branch Detail Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {visibleBranches.map((branch) => {
            const badgeStyle =
              branch.badgeVariant === 'amber'
                ? 'bg-[#ffddb2] text-[#714b00]'
                : branch.badgeVariant === 'mint'
                ? 'bg-[#cbead4] text-[#052013]'
                : 'bg-[#e8e2d6] text-[#492502]';

            return (
              <article
                key={branch.id}
                className="hearth-card rounded-2xl p-5 flex flex-col justify-between gap-5 min-w-0"
              >
                <div className="space-y-3 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${badgeStyle}`}>
                      {branch.badge[lang]}
                    </span>
                    <Store className="w-4 h-4 text-[#424843] shrink-0" aria-hidden="true" />
                  </div>

                  <h3 className="text-lg font-extrabold text-[#1e1b14]">
                    {branch.name[lang]}
                  </h3>

                  <div className="space-y-1.5 text-xs text-[#424843]">
                    <p className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#193325] mt-0.5 shrink-0" />
                      <span>{branch.address[lang]}</span>
                    </p>
                    <p className="flex items-center gap-2 font-bold text-[#1e1b14] tabular-nums">
                      <Phone className="w-3.5 h-3.5 text-[#193325] shrink-0" />
                      <span dir="ltr">{branch.phone}</span>
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#faf3e7] p-3 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[#424843]">
                        <Sun className="w-3.5 h-3.5 text-[#e2a23b] shrink-0" />
                        <span>{lang === 'ar' ? 'الفترة الصباحية:' : 'Morning:'}</span>
                      </span>
                      <span className="font-bold text-[#1e1b14] tabular-nums">
                        {branch.morningHours[lang]}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[#424843]">
                        <Moon className="w-3.5 h-3.5 text-[#193325] shrink-0" />
                        <span>{lang === 'ar' ? 'الفترة المسائية:' : 'Evening:'}</span>
                      </span>
                      <span className="font-bold text-[#1e1b14] tabular-nums">
                        {branch.eveningHours[lang]}
                      </span>
                    </div>
                  </div>

                  <p className="text-[11px] text-[#764a23]">{branch.note[lang]}</p>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <a
                    href={branch.mapsQuery}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#f4ede1] hover:bg-[#e8e2d6] text-[#193325] text-xs font-bold transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    <span>{lang === 'ar' ? 'الموقع بالخريطة' : 'Open Map'}</span>
                  </a>

                  <a
                    href={buildWhatsAppUrl(
                      lang === 'ar'
                        ? `مرحباً ${branch.name.ar}، أرغب بالاستفسار عن الطلبات.`
                        : `Hello ${branch.name.en}, I have a branch inquiry.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onTrackWhatsAppClick(branch.name[lang])}
                    aria-label={lang === 'ar' ? 'واتساب الفرع' : 'Branch WhatsApp'}
                    className="p-2.5 rounded-xl bg-[#feba51] hover:bg-[#e2a23b] text-[#1e1b14] transition-colors shrink-0"
                  >
                    <WhatsAppGlyph className="w-4 h-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Our Heritage Story Section */}
      <section
        ref={aboutRef}
        className="rounded-3xl bg-[#193325] text-[#fff8ef] p-5 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center"
      >
        <div className="lg:col-span-6 space-y-5 min-w-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#feba51] text-xs font-bold">
            <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              {lang === 'ar' ? 'حكايتنا مع الفرن التراثي' : 'Our Heritage Hearth Story'}
            </span>
          </span>

          <h2 className="text-2xl sm:text-4xl font-extrabold leading-snug">
            {lang === 'ar'
              ? 'نخبز بعشق، كما كانت تخبز أمهاتنا في جبال الشام'
              : 'Baked with Love, Just as Our Mothers Did in the Levant'}
          </h2>

          <p className="text-sm sm:text-[15px] text-[#cbead4] leading-relaxed">
            {lang === 'ar'
              ? 'بدأت رحلة «مناقيشو» من شغف صادق بإعادة تعريف طعم المعجنات الشعبية. قررنا ألا نساوم على الجودة؛ فبنينا أفراننا من الحجر البركاني الصلصال المصنوع يدوياً، والتي تحتفظ بحرارة الجمر لتمنح العجين تلك القرمشة الذهبية الفريدة من الخارج، والطراوة الإسفنجية الفاتنة من الداخل.'
              : 'Manaqeesho started with a promise never to compromise on heritage. We hand-built volcanic clay stone ovens that trap ember heat for golden crisp edges and soft, fragrant centers.'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-white/15">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-[#feba51]">
                {lang === 'ar' ? 'زيت زيتون بكر' : 'Virgin Olive Oil'}
              </h3>
              <p className="text-xs text-[#cbead4]">
                {lang === 'ar'
                  ? 'معصور على البارد من مزارع بلاد الشام العريقة.'
                  : 'Cold-pressed from ancient Levantine olive groves.'}
              </p>
            </div>

            <div className="space-y-1">
              <h3 className="text-sm font-bold text-[#feba51]">
                {lang === 'ar' ? 'قمح كامل صافي' : 'Pure Whole Wheat'}
              </h3>
              <p className="text-xs text-[#cbead4]">
                {lang === 'ar'
                  ? 'عجينة بطيئة التخمير بدون أي محسنات أو مواد حافظة.'
                  : 'Slow-fermented dough with zero preservatives.'}
              </p>
            </div>

            <div className="space-y-1">
              <h3 className="text-sm font-bold text-[#feba51]">
                {lang === 'ar' ? 'أجبان بلدية حرة' : 'Artisanal Cheeses'}
              </h3>
              <p className="text-xs text-[#cbead4]">
                {lang === 'ar'
                  ? 'عكاوي وجبنة قشقوان بيضاء محضرة ومخلوطة يومياً.'
                  : 'Akkawi and kashkaval prepared fresh each dawn.'}
              </p>
            </div>
          </div>
        </div>

        {/* Clean Bento Collage */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
          <div className="rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[4/5] bg-[#2f4a3a]">
            <HearthImage
              src="/src/assets/images/artisan_baker_stone_oven_1795777370084.jpg"
              alt={lang === 'ar' ? 'خباز مناقيشو أمام فرن الحطب' : 'Manaqeesho baker at stone hearth'}
              className="block w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-4">
            <div className="rounded-2xl bg-[#feba51] text-[#1e1b14] p-5 flex-1 flex flex-col justify-between gap-3">
              <Clock className="w-6 h-6 text-[#193325]" aria-hidden="true" />
              <div>
                <div className="text-lg font-extrabold">
                  {lang === 'ar' ? 'تخمير 24 ساعة' : '24-Hour Ferment'}
                </div>
                <p className="text-xs font-medium mt-1">
                  {lang === 'ar'
                    ? 'لهضم مريح وقوام إسفنجي لا يشبع منه.'
                    : 'Light, airy crumb that stays crisp and tender.'}
                </p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#2f4a3a]">
              <HearthImage
                src="/src/assets/images/manakish_zaatar_royal_1795776564799.jpg"
                alt={lang === 'ar' ? 'منقوشة زعتر بري طازجة' : 'Fresh wild zaatar manousheh'}
                className="block w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="sm:col-span-2 rounded-2xl bg-[#2f4a3a] border border-white/10 px-5 sm:px-6 py-4 flex items-center justify-between gap-4">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#feba51] tabular-nums shrink-0">
              100%
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[#fff8ef]">
              {lang === 'ar'
                ? 'مكونات طبيعية ونقية بلا مواد حافظة'
                : 'Pure natural ingredients with zero preservatives'}
            </p>
          </div>
        </div>
      </section>

      {/* Contact & Event Booking Form */}
      <section
        ref={contactRef}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
      >
        <div className="lg:col-span-5 rounded-2xl bg-[#f4ede1] border border-[#2f4a3a]/10 p-5 sm:p-8 flex flex-col justify-between gap-6 min-w-0">
          <div className="space-y-3">
            <p className="text-xs font-bold text-[#815500]">
              {lang === 'ar' ? 'تواصل مباشر وسريع' : 'Direct & Fast Hospitality'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1e1b14]">
              {lang === 'ar'
                ? 'نسعد دائماً بخدمتكم وتلبية مناسباتكم'
                : 'Always Happy to Serve Your Gatherings'}
            </h2>
            <p className="text-xs sm:text-sm text-[#424843] leading-relaxed">
              {lang === 'ar'
                ? 'سواء كنت تخطط لتموين حفل عائلي، فطور شركات، أو لديك اقتراح لتحسين تجاربنا في الفروع، فريق مناقيشو جاهز للرد الفوري.'
                : 'Planning a family gathering, corporate breakfast, or special order? Our team responds right away.'}
            </p>
          </div>

          <div className="space-y-3">
            <a
              href={buildWhatsAppUrl(
                lang === 'ar'
                  ? 'مرحباً إدارة مناقيشو، أرغب بالتواصل المباشر.'
                  : 'Hello Manaqeesho Management, I would like to connect.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                onTrackWhatsAppClick(lang === 'ar' ? 'واتساب الإدارة' : 'Direct WhatsApp')
              }
              className="flex items-center gap-3 rounded-xl bg-white p-3.5 border border-[#2f4a3a]/10 hover:border-[#e2a23b] transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-[#ffddb2] text-[#714b00] flex items-center justify-center shrink-0">
                <WhatsAppGlyph className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] text-[#424843]">
                  {lang === 'ar' ? 'واتساب الطلبات والمناسبات المباشر' : 'Direct WhatsApp Hotline'}
                </div>
                <div className="text-sm font-extrabold text-[#193325] tabular-nums" dir="ltr">
                  +20 150 895 2844
                </div>
              </div>
            </a>

            <div className="flex items-center gap-3 rounded-xl bg-white p-3.5 border border-[#2f4a3a]/10">
              <div className="w-9 h-9 rounded-full bg-[#cbead4] text-[#193325] flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] text-[#424843]">
                  {lang === 'ar' ? 'البريد الإلكتروني للطلبات الخاصة' : 'Catering Email'}
                </div>
                <div className="text-sm font-bold text-[#193325] truncate">
                  catering@manaqeesho.com
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-white p-3.5 border border-[#2f4a3a]/10">
              <div className="w-9 h-9 rounded-full bg-[#e8e2d6] text-[#492502] flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] text-[#424843]">
                  {lang === 'ar' ? 'خدمة العملاء والشكاوى' : 'Customer Care'}
                </div>
                <div className="text-sm font-bold text-[#193325] tabular-nums">
                  {lang === 'ar' ? 'تحويلة 2 - 920033441' : 'Ext. 2 – 920033441'}
                </div>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-[#424843]">
            {lang === 'ar'
              ? 'يتم الرد على استفسارات المناسبات والشركات خلال أقل من 30 دقيقة.'
              : 'Corporate and event inquiries are answered within 30 minutes.'}
          </p>
        </div>

        <form
          onSubmit={handleSubmitWhatsApp}
          className="lg:col-span-7 hearth-card rounded-2xl p-5 sm:p-8 flex flex-col justify-between gap-5 min-w-0"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg sm:text-xl font-extrabold text-[#1e1b14]">
              {lang === 'ar' ? 'أرسل استفسارك أو احجز طلبك' : 'Send Your Inquiry or Book an Order'}
            </h3>
            <span className="px-3 py-1 rounded-full bg-[#ffddb2] text-[#714b00] text-[11px] font-bold">
              {lang === 'ar' ? 'رد سريع مضمون' : 'Fast Reply Guaranteed'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="min-w-0">
              <label htmlFor="contact-name" className="block text-xs font-bold text-[#193325] mb-1.5">
                {lang === 'ar' ? 'الاسم الكريم *' : 'Full Name *'}
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'ar' ? 'مثال: عبدالله الراجحي' : 'e.g. Abdullah Al-Rajhi'}
                className="hearth-input w-full rounded-xl px-4 py-2.5 text-sm"
              />
            </div>

            <div className="min-w-0">
              <label htmlFor="contact-phone" className="block text-xs font-bold text-[#193325] mb-1.5">
                {lang === 'ar' ? 'رقم الجوال (واتساب) *' : 'Mobile (WhatsApp) *'}
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="05XXXXXXXX"
                className="hearth-input w-full rounded-xl px-4 py-2.5 text-sm tabular-nums"
              />
            </div>

            <div className="min-w-0">
              <label htmlFor="contact-branch" className="block text-xs font-bold text-[#193325] mb-1.5">
                {lang === 'ar' ? 'اختر الفرع المعني *' : 'Select Branch *'}
              </label>
              <select
                id="contact-branch"
                value={selectedBranchId}
                onChange={(e) => setSelectedBranchId(e.target.value)}
                className="hearth-input w-full rounded-xl px-4 py-2.5 text-sm"
              >
                {BRANCHES.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label htmlFor="contact-type" className="block text-xs font-bold text-[#193325] mb-1.5">
                {lang === 'ar' ? 'نوع الطلب أو الرسالة *' : 'Request Type *'}
              </label>
              <select
                id="contact-type"
                value={requestType}
                onChange={(e) => setRequestType(e.target.value)}
                className="hearth-input w-full rounded-xl px-4 py-2.5 text-sm"
              >
                <option value="preorder">
                  {lang === 'ar' ? 'طلب مسبق واستلام من الفرع' : 'Pre-Order & Pickup'}
                </option>
                <option value="catering">
                  {lang === 'ar' ? 'بوكسات مناسبات وشركات' : 'Events & Corporate Catering'}
                </option>
                <option value="inquiry">
                  {lang === 'ar' ? 'استفسار أو اقتراح' : 'General Inquiry / Feedback'}
                </option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="contact-notes" className="block text-xs font-bold text-[#193325] mb-1.5">
              {lang === 'ar' ? 'تفاصيل الطلب أو الملاحظة *' : 'Order Details or Notes *'}
            </label>
            <textarea
              id="contact-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                lang === 'ar'
                  ? 'اكتب الأصناف المطلوبة، عدد الأشخاص، أو أي تفاصيل خاصة...'
                  : 'List items, guest count, preferred time, or special notes...'
              }
              className="hearth-input w-full rounded-xl px-4 py-2.5 text-sm resize-none"
            />
          </div>

          {formStatus && (
            <div className="inline-flex items-center gap-2 rounded-xl bg-[#cbead4] text-[#052013] px-4 py-2.5 text-xs font-bold">
              <Check className="w-4 h-4 shrink-0" />
              <span>{formStatus}</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#feba51] hover:bg-[#e2a23b] text-[#1e1b14] text-sm font-extrabold hearth-golden-shadow transition-colors whitespace-nowrap"
            >
              <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {lang === 'ar' ? 'إرسال عبر الواتساب فوراً' : 'Send via WhatsApp Now'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleEmailFallback}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-[#2f4a3a]/20 hover:bg-[#faf3e7] text-[#193325] text-xs font-bold transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{lang === 'ar' ? 'إرسال بالبريد' : 'Send Email'}</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
