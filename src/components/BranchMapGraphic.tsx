import React from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { BRANCHES } from '../data/bakeryData';
import { BranchInfo, Language } from '../types';

interface BranchMapGraphicProps {
  lang: Language;
  selectedBranchId: string | 'all';
  onSelectBranch?: (branch: BranchInfo) => void;
  compact?: boolean;
}

export function BranchMapGraphic({
  lang,
  selectedBranchId,
  onSelectBranch,
  compact = false,
}: BranchMapGraphicProps) {
  const activeBranch =
    selectedBranchId === 'all'
      ? BRANCHES[0]
      : BRANCHES.find((b) => b.id === selectedBranchId) || BRANCHES[0];

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[#2f4a3a]/12 bg-[#e8ede5] ${
        compact ? 'h-40' : 'h-64 sm:h-80'
      }`}
    >
      {/* Clean Styled Cartographic Vector Backdrop */}
      <svg
        viewBox="0 0 800 420"
        preserveAspectRatio="xMidYMid slice"
        className="block w-full h-full"
        aria-hidden="true"
      >
        <rect width="800" height="420" fill="#eaefe6" />
        <rect x="40" y="30" width="120" height="80" rx="14" fill="#d5e4cf" />
        <rect x="590" y="250" width="170" height="120" rx="18" fill="#d5e4cf" />
        <rect x="270" y="290" width="110" height="75" rx="12" fill="#dce8d7" />

        <path
          d="M 0 130 Q 260 110 460 155 T 800 135"
          fill="none"
          stroke="#ffffff"
          strokeWidth="12"
        />
        <path
          d="M 0 265 Q 300 245 520 270 T 800 240"
          fill="none"
          stroke="#ffffff"
          strokeWidth="10"
        />
        <path
          d="M 220 0 Q 250 180 235 420"
          fill="none"
          stroke="#ffffff"
          strokeWidth="11"
        />
        <path
          d="M 465 0 Q 445 210 485 420"
          fill="none"
          stroke="#feba51"
          strokeOpacity="0.65"
          strokeWidth="9"
        />
        <path
          d="M 620 0 Q 600 190 645 420"
          fill="none"
          stroke="#ffffff"
          strokeWidth="8"
        />

        <path
          d="M 110 0 L 110 420 M 350 0 L 350 420 M 0 65 L 800 65 M 0 340 L 800 340"
          stroke="#d7ded3"
          strokeWidth="2"
        />

        <text
          x="365"
          y="212"
          fill="#55665a"
          fontSize="24"
          fontWeight="700"
          opacity="0.45"
        >
          {lang === 'ar' ? 'الرياض' : 'RIYADH'}
        </text>
      </svg>

      {/* Interactive Branch Pins (Safe Bounded Positioning on Mobile) */}
      {BRANCHES.map((branch) => {
        const isHighlighted =
          selectedBranchId === 'all' || selectedBranchId === branch.id;
        const isSelected = selectedBranchId === branch.id;
        const safeX = Math.min(72, Math.max(28, branch.mapX));

        return (
          <button
            key={branch.id}
            type="button"
            onClick={() => onSelectBranch?.(branch)}
            style={{ left: `${safeX}%`, top: `${branch.mapY}%` }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold shadow-md transition-transform ${
              isSelected
                ? 'bg-[#e2a23b] text-[#1e1b14] scale-105 z-20 ring-4 ring-[#e2a23b]/30'
                : isHighlighted
                ? 'bg-[#193325] text-[#fff8ef] hover:scale-105 z-10'
                : 'bg-white/85 text-[#424843] opacity-70'
            }`}
          >
            <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
            {!compact && (
              <span className="whitespace-nowrap max-w-[95px] sm:max-w-none truncate">
                {branch.name[lang]}
              </span>
            )}
          </button>
        );
      })}

      {/* Floating Google Maps Direct Link */}
      <a
        href={activeBranch.mapsQuery}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-3 start-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 hover:bg-white text-[#193325] text-[11px] sm:text-xs font-bold shadow-sm transition-colors max-w-[calc(100%-1.5rem)]"
      >
        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span className="truncate">
          {compact
            ? lang === 'ar'
              ? 'افتح الموقع على خرائط Google'
              : 'Open in Google Maps'
            : lang === 'ar'
            ? 'فتح التطبيق المباشر'
            : 'Open Maps App'}
        </span>
      </a>

      {/* Bottom Info Overlay Bar (Full Map Mode) */}
      {!compact && (
        <div className="hidden sm:flex absolute bottom-3 inset-x-3 items-center justify-between gap-4 rounded-xl bg-white/95 backdrop-blur-sm px-4 py-2.5 border border-[#2f4a3a]/10 shadow-sm">
          <div>
            <p className="text-xs font-bold text-[#1e1b14]">
              {lang === 'ar'
                ? 'جلسات عائلية وخارجية متوفرة'
                : 'Family & Outdoor Terrace Seating'}
            </p>
            <p className="text-[11px] text-[#424843]">
              {lang === 'ar'
                ? 'تتوفر مواقف سيارات مريحة، خدمة تسليم بالسيارة ومصلى بكل فرع'
                : 'Convenient parking, curbside pickup, and prayer room at every branch'}
            </p>
          </div>
          <span className="px-3.5 py-1.5 rounded-full bg-[#193325] text-[#fff8ef] text-xs font-bold tabular-nums whitespace-nowrap shrink-0">
            {lang === 'ar' ? 'الرقم الموحد: 920033441' : 'Unified: 920033441'}
          </span>
        </div>
      )}
    </div>
  );
}
