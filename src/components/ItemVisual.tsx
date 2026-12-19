import { useState } from 'react';
import {
  Backpack,
  BookOpen,
  PackageSearch,
  PenTool,
  Smartphone,
  Wallet,
} from 'lucide-react';
import type { FoundItem, ItemCategory } from '../types';

interface ItemVisualProps {
  item: FoundItem;
  className?: string;
}

function CustomEditorialIllustration({ item }: { item: FoundItem }) {
  if (item.visualKey === 'math-notebook') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#F1F3F6] p-6 dark:bg-[#232830]">
        <svg
          viewBox="0 0 260 180"
          className="h-full w-full max-w-[240px]"
          role="img"
          aria-label={item.name}
        >
          {/* Subtle grid backdrop */}
          <defs>
            <pattern id="grid-math" width="16" height="16" patternUnits="userSpaceOnUse">
              <path
                d="M 16 0 L 0 0 0 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.6"
                className="text-blue-200/70 dark:text-slate-700/60"
              />
            </pattern>
          </defs>
          <rect x="8" y="8" width="244" height="164" rx="12" fill="url(#grid-math)" />
          {/* Hardbound notebook shadow */}
          <rect x="64" y="26" width="136" height="134" rx="10" className="fill-indigo-950/12 dark:fill-black/40" />
          {/* Cover */}
          <rect x="58" y="20" width="136" height="134" rx="10" className="fill-indigo-700 dark:fill-indigo-600" />
          {/* Spine */}
          <rect x="58" y="20" width="18" height="134" rx="6" className="fill-indigo-900 dark:fill-indigo-800" />
          {/* Divider tabs */}
          <rect x="194" y="38" width="8" height="18" rx="2" className="fill-blue-400" />
          <rect x="194" y="64" width="8" height="18" rx="2" className="fill-sky-300" />
          <rect x="194" y="90" width="8" height="18" rx="2" className="fill-indigo-300" />
          {/* Label plate */}
          <rect x="92" y="48" width="82" height="50" rx="6" className="fill-white dark:fill-slate-100" />
          {/* Abstract math curve & bars */}
          <path
            d="M 103 82 Q 118 56 133 74 T 163 62"
            fill="none"
            stroke="#2563EB"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <line x1="103" y1="88" x2="163" y2="88" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="103" y1="60" x2="103" y2="88" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Caption lines */}
          <rect x="92" y="112" width="60" height="5" rx="2.5" className="fill-white/70" />
          <rect x="92" y="124" width="42" height="4" rx="2" className="fill-white/40" />
        </svg>
      </div>
    );
  }

  if (item.visualKey === 'student-notebook') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#F1F3F6] p-6 dark:bg-[#232830]">
        <svg
          viewBox="0 0 260 180"
          className="h-full w-full max-w-[240px]"
          role="img"
          aria-label={item.name}
        >
          {/* Open notebook shadow */}
          <rect x="34" y="34" width="194" height="118" rx="8" className="fill-slate-900/10 dark:fill-black/40" />
          {/* Cover edge */}
          <rect x="30" y="28" width="196" height="118" rx="8" className="fill-blue-700 dark:fill-blue-600" />
          {/* Left page */}
          <rect x="36" y="34" width="90" height="106" rx="4" className="fill-white dark:fill-slate-100" />
          {/* Right page */}
          <rect x="130" y="34" width="90" height="106" rx="4" className="fill-slate-50 dark:fill-slate-200" />
          {/* Center fold */}
          <rect x="126" y="34" width="4" height="106" className="fill-slate-200 dark:fill-slate-300" />
          {/* Dots & clean notes */}
          <g className="fill-blue-500/80">
            <rect x="48" y="50" width="44" height="4" rx="2" />
            <rect x="48" y="64" width="64" height="3" rx="1.5" className="fill-slate-300" />
            <rect x="48" y="74" width="58" height="3" rx="1.5" className="fill-slate-300" />
            <rect x="48" y="84" width="62" height="3" rx="1.5" className="fill-slate-300" />
            <rect x="48" y="102" width="38" height="22" rx="4" className="fill-blue-100" stroke="#3B82F6" strokeWidth="1.2" />
          </g>
          {/* Right page flow diagram */}
          <rect x="148" y="50" width="52" height="16" rx="4" className="fill-indigo-100" stroke="#4F46E5" strokeWidth="1.2" />
          <line x1="174" y1="66" x2="174" y2="80" stroke="#64748B" strokeWidth="1.4" />
          <rect x="148" y="80" width="52" height="16" rx="4" className="fill-white" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1="174" y1="96" x2="174" y2="108" stroke="#64748B" strokeWidth="1.4" />
          <rect x="156" y="108" width="36" height="14" rx="4" className="fill-blue-600" />
          {/* Indigo ribbon bookmark */}
          <path d="M 196 28 L 204 28 L 204 156 L 200 150 L 196 156 Z" className="fill-indigo-900 dark:fill-indigo-400" />
        </svg>
      </div>
    );
  }

  if (item.visualKey === 'drawing-box') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#F1F3F6] p-6 dark:bg-[#232830]">
        <svg
          viewBox="0 0 260 180"
          className="h-full w-full max-w-[240px]"
          role="img"
          aria-label={item.name}
        >
          {/* Case shadow */}
          <rect x="36" y="34" width="192" height="118" rx="14" className="fill-slate-900/12 dark:fill-black/40" />
          {/* Metal tray */}
          <rect x="30" y="28" width="194" height="118" rx="14" className="fill-slate-200 stroke-slate-300 dark:fill-slate-700 dark:stroke-slate-600" strokeWidth="2" />
          {/* Inner velvet navy tray */}
          <rect x="42" y="40" width="170" height="94" rx="8" className="fill-slate-800 dark:fill-slate-900" />
          {/* Compass geometry tool */}
          <g stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <circle cx="96" cy="58" r="5" fill="#94A3B8" stroke="#E2E8F0" strokeWidth="2" />
            <line x1="94" y1="63" x2="76" y2="118" />
            <line x1="98" y1="63" x2="116" y2="118" />
            <line x1="84" y1="94" x2="108" y2="94" stroke="#60A5FA" strokeWidth="2" />
          </g>
          {/* Protractor semicircle */}
          <g transform="translate(132, 62)">
            <path d="M 0 36 A 32 32 0 0 1 64 36 Z" className="fill-blue-400/25 stroke-blue-300" strokeWidth="1.8" />
            <path d="M 14 36 A 18 18 0 0 1 50 36" fill="none" stroke="#93C5FD" strokeWidth="1" />
          </g>
          {/* Ruler bar */}
          <rect x="130" y="108" width="68" height="14" rx="3" className="fill-slate-200" />
          <g stroke="#334155" strokeWidth="1">
            <line x1="138" y1="108" x2="138" y2="114" />
            <line x1="146" y1="108" x2="146" y2="116" />
            <line x1="154" y1="108" x2="154" y2="114" />
            <line x1="162" y1="108" x2="162" y2="116" />
            <line x1="170" y1="108" x2="170" y2="114" />
            <line x1="178" y1="108" x2="178" y2="116" />
            <line x1="186" y1="108" x2="186" y2="114" />
          </g>
        </svg>
      </div>
    );
  }

  // Fallback by category for user-reported items
  const Icon = getCategoryIcon(item.category);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#F1F3F6] p-6 text-center dark:bg-[#232830]">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#E4E7EC] bg-white text-[#1D4ED8] dark:border-[#343B47] dark:bg-[#1C2026] dark:text-[#60A5FA]">
        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
      </div>
      <span className="mt-2.5 max-w-[160px] truncate text-[11px] font-medium text-[#5B6472] dark:text-[#9BA3B0]">
        {item.category}
      </span>
    </div>
  );
}

function getCategoryIcon(category: ItemCategory) {
  switch (category) {
    case 'Electronics':
      return Smartphone;
    case 'ID & Books':
      return BookOpen;
    case 'Personal':
      return Wallet;
    case 'Accessories':
      return Backpack;
    case 'Stationery':
      return PenTool;
    default:
      return PackageSearch;
  }
}

export function ItemVisual({ item, className = '' }: ItemVisualProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`relative aspect-[4/3] w-full overflow-hidden bg-[#F1F3F6] dark:bg-[#232830] ${className}`}>
      {item.imageUrl && !imgError ? (
        <img
          src={item.imageUrl}
          alt={item.name}
          width={760}
          height={568}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <CustomEditorialIllustration item={item} />
      )}
    </div>
  );
}
