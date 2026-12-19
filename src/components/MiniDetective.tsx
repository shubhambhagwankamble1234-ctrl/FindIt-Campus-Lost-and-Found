import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Search } from 'lucide-react';
import {
  CAMPUS_ZONES,
  matchItemToCampusZone,
  type CampusZoneId,
} from '../utils/campusLocations';
import { CATEGORIES, type Translations } from '../i18n/translations';
import type { FeatureCopy } from '../i18n/featuresCopy';
import type { CategoryFilter, FoundItem, Language } from '../types';
import { ExpressiveText } from './ExpressiveHeading';
import { ItemCard } from './ItemCard';
import { Reveal } from './ScrollReveal';

type TimeFilter = 'any' | 'recent3' | 'recent7' | 'older';

interface MiniDetectiveProps {
  items: FoundItem[];
  t: Translations;
  f: FeatureCopy['detective'];
  zoneNames: Record<CampusZoneId, string>;
  language: Language;
  onViewDetails: (item: FoundItem) => void;
  onClaim: (item: FoundItem) => void;
}

function DetectiveMascot({ mood }: { mood: 'curious' | 'happy' | 'unsure' }) {
  return (
    <svg
      viewBox="0 0 76 68"
      className="h-14 w-16 shrink-0 select-none overflow-visible drop-shadow-[0_3px_6px_rgba(15,23,42,0.16)] dark:drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)]"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="det-body" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#525B70" />
          <stop offset="36%" stopColor="#202530" />
          <stop offset="80%" stopColor="#0C0F15" />
          <stop offset="100%" stopColor="#050608" />
        </radialGradient>
      </defs>

      <g className={mood === 'happy' ? 'mascot-celebrate' : 'mascot-bob-left'}>
        {/* Feet */}
        <ellipse cx="26" cy="60" rx="6" ry="3.4" fill="#0B0E14" />
        <ellipse cx="42" cy="60" rx="6" ry="3.4" fill="#0B0E14" />

        {/* Glossy black body */}
        <path
          d="M 14 39 C 14 23 22 17 34 17 C 46 17 54 23 54 39 C 54 52 47 58 34 58 C 21 58 14 52 14 39 Z"
          fill="url(#det-body)"
          stroke="#64748B"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />

        {/* Little navy detective cap */}
        <path d="M 16 21 C 18 11 46 10 50 20 Z" fill="#1E3A8A" />
        <path d="M 14 20 H 54 C 57 20 58 23 53 23.5 H 14 Z" fill="#1D4ED8" />
        <circle cx="33" cy="11" r="2.2" fill="#93C5FD" />

        {/* Specular shine */}
        <ellipse cx="26" cy="28" rx="6" ry="2.8" transform="rotate(-18 26 28)" fill="#FFFFFF" opacity="0.22" />

        {/* Eyes */}
        <g className="mascot-eyes">
          {mood === 'happy' ? (
            <>
              <path d="M 22.5 39 Q 26.5 34.5 30.5 39" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
              <path d="M 37.5 39 Q 41.5 34.5 45.5 39" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse cx="26.5" cy="38" rx="4.1" ry="5.1" fill="#FFFFFF" />
              <ellipse cx="41.5" cy="38" rx="4.1" ry="5.1" fill="#FFFFFF" />
            </>
          )}
        </g>

        {/* Mouth */}
        {mood === 'happy' ? (
          <path d="M 28.5 46 Q 34 52 39.5 46" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
        ) : mood === 'unsure' ? (
          <path d="M 30 47.5 Q 34 45.5 38 47.5" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        ) : (
          <path d="M 30 46.5 Q 34 49.5 38 46.5" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        )}

        {/* Magnifying glass */}
        <g transform={mood === 'happy' ? 'translate(54 27) rotate(-12)' : 'translate(53 33) rotate(14)'}>
          <line x1="6" y1="10" x2="11" y2="17" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <circle cx="3" cy="5" r="7" fill="#DBEAFE" fillOpacity="0.65" stroke="#1D4ED8" strokeWidth="2.5" />
          <path d="M 0 3 A 3.5 3.5 0 0 1 4 1.5" fill="none" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

export function MiniDetective({
  items,
  t,
  f,
  zoneNames,
  language,
  onViewDetails,
  onClaim,
}: MiniDetectiveProps) {
  const [step, setStep] = useState<number>(1);
  const [itemQuery, setItemQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [zone, setZone] = useState<'any' | CampusZoneId>('any');
  const [timeframe, setTimeframe] = useState<TimeFilter>('any');
  const [showResults, setShowResults] = useState(false);

  const latestTimestamp = useMemo(() => {
    let max = 0;
    for (const item of items) {
      const ts = Date.parse(item.dateFound) || item.createdAt;
      if (ts > max) max = ts;
    }
    return max || Date.now();
  }, [items]);

  const matches = useMemo(() => {
    const tokens = itemQuery
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);
    return items.filter((item) => {
      if (tokens.length > 0) {
        const hay = `${item.name} ${item.shortDescription} ${item.description} ${item.location} ${item.category}`.toLowerCase();
        if (!tokens.every((token) => hay.includes(token))) return false;
      }
      if (category !== 'All' && item.category !== category) return false;
      if (zone !== 'any' && matchItemToCampusZone(item) !== zone) return false;

      if (timeframe !== 'any') {
        const ts = Date.parse(item.dateFound) || item.createdAt;
        const diffDays = (latestTimestamp - ts) / (1000 * 60 * 60 * 24);
        if (timeframe === 'recent3' && diffDays > 3.1) return false;
        if (timeframe === 'recent7' && diffDays > 7.1) return false;
        if (timeframe === 'older' && diffDays <= 7.1) return false;
      }
      return true;
    });
  }, [items, itemQuery, category, zone, timeframe, latestTimestamp]);

  const closestFallback = useMemo(() => {
    if (matches.length > 0) return [];
    const available = items.filter((i) => i.status === 'Available');
    if (category !== 'All') {
      const sameCat = available.filter((i) => i.category === category);
      if (sameCat.length > 0) return sameCat.slice(0, 4);
    }
    if (zone !== 'any') {
      const sameZone = available.filter((i) => matchItemToCampusZone(i) === zone);
      if (sameZone.length > 0) return sameZone.slice(0, 4);
    }
    return available.slice(0, 2);
  }, [items, matches.length, category, zone]);

  const handleRestart = () => {
    setItemQuery('');
    setCategory('All');
    setZone('any');
    setTimeframe('any');
    setStep(1);
    setShowResults(false);
  };

  const mascotMood = !showResults
    ? 'curious'
    : matches.length > 0
    ? 'happy'
    : 'unsure';

  const mascotSpeech = !showResults
    ? f.mascotGreeting
    : matches.length > 0
    ? f.mascotFound(matches.length)
    : f.mascotEmpty;

  return (
    <section
      id="detective"
      className="bg-[#F7F8FA] py-12 sm:py-16 dark:bg-[#14171C]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="up">
          <div className="max-w-xl">
            <h2 className="type-section text-[#14181F] dark:text-[#F1F3F6]">
              <ExpressiveText
                text={f.title}
                accentWord={
                  f.title.includes('Detective')
                    ? 'Detective'
                    : f.title.includes('डिटेक्टिव')
                    ? 'डिटेक्टिव'
                    : f.title.includes('डिटेक्टिव्ह')
                    ? 'डिटेक्टिव्ह'
                    : undefined
                }
              />
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5B6472] dark:text-[#9BA3B0]">
              {f.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-6 rounded-lg border border-[#E4E7EC] bg-white p-5 sm:p-6 dark:border-[#2B313B] dark:bg-[#1C2026]">
          {/* Mascot Header & Progress */}
          <div className="flex flex-col gap-4 border-b border-[#E4E7EC] pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#2B313B]">
            <div className="flex items-center gap-3.5">
              <DetectiveMascot mood={mascotMood} />
              <div>
                <p className="font-display text-sm font-semibold text-[#14181F] dark:text-[#F1F3F6]">
                  {mascotSpeech}
                </p>
                {!showResults ? (
                  <p className="mt-0.5 text-xs text-[#5B6472] dark:text-[#9BA3B0]">
                    {f.stepOf(step, 4)}
                  </p>
                ) : (
                  <p className="mt-0.5 text-xs text-[#5B6472] dark:text-[#9BA3B0]">
                    {f.resultsHint}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              {!showResults && (
                <div className="flex items-center gap-1.5" role="group" aria-label="Detective steps">
                  {[1, 2, 3, 4].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setStep(n)}
                      aria-label={f.stepOf(n, 4)}
                      aria-current={n === step ? 'step' : undefined}
                      className={`h-2 w-8 rounded-full transition-colors cursor-pointer ${
                        n <= step
                          ? 'bg-[#1D4ED8] dark:bg-[#60A5FA]'
                          : 'bg-[#E4E7EC] hover:bg-[#CBD2DD] dark:bg-[#2B313B] dark:hover:bg-[#3E4654]'
                      }`}
                    />
                  ))}
                </div>
              )}

              {(showResults || step > 1 || itemQuery || category !== 'All' || zone !== 'any' || timeframe !== 'any') && (
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#D4D9E2] bg-white px-2.5 text-xs font-medium text-[#14181F] transition-colors hover:bg-[#F7F8FA] dark:border-[#343B47] dark:bg-[#222730] dark:text-[#E5E7EB] cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{f.restart}</span>
                </button>
              )}
            </div>
          </div>

          {/* Step Views */}
          {!showResults ? (
            <div className="pt-5">
              {step === 1 && (
                <div>
                  <h3 className="font-display text-base font-medium tracking-[-0.01em] text-[#14181F] dark:text-[#F1F3F6]">
                    {f.q1Title}
                  </h3>
                  <div className="relative mt-3 max-w-md">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#87909E]" aria-hidden="true" />
                    <input
                      type="text"
                      value={itemQuery}
                      onChange={(e) => setItemQuery(e.target.value)}
                      placeholder={f.q1Placeholder}
                      aria-label={f.q1Title}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          setStep(2);
                        }
                      }}
                      className="h-10 w-full rounded-md border border-[#D4D9E2] bg-white pl-9 pr-3 text-sm text-[#14181F] placeholder:text-[#87909E] focus:border-[#1D4ED8] focus:outline-none dark:border-[#343B47] dark:bg-[#14171C] dark:text-[#F1F3F6]"
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {f.q1Chips.map((chip) => {
                      const active = itemQuery.toLowerCase() === chip.toLowerCase();
                      return (
                        <button
                          key={chip}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setItemQuery(active ? '' : chip)}
                          className={`min-h-8 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? 'border-[#1D4ED8] bg-[#EFF4FF] text-[#1D4ED8] dark:border-[#60A5FA] dark:bg-[#1D2B45] dark:text-[#93C5FD]'
                              : 'border-[#E4E7EC] bg-[#F7F8FA] text-[#475569] hover:border-[#CBD2DD] dark:border-[#2B313B] dark:bg-[#14171C] dark:text-[#CBD5E1]'
                          }`}
                        >
                          {chip}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h3 className="font-display text-base font-medium tracking-[-0.01em] text-[#14181F] dark:text-[#F1F3F6]">
                    {f.q2Title}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {CATEGORIES.map((cat) => {
                      const active = category === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setCategory(cat)}
                          className={`min-h-9 rounded-md border px-3.5 text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? 'border-[#1D4ED8] bg-[#EFF4FF] text-[#1D4ED8] dark:border-[#60A5FA] dark:bg-[#1D2B45] dark:text-[#93C5FD]'
                              : 'border-[#E4E7EC] bg-[#F7F8FA] text-[#475569] hover:border-[#CBD2DD] dark:border-[#2B313B] dark:bg-[#14171C] dark:text-[#CBD5E1]'
                          }`}
                        >
                          {t.board.categories[cat]}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h3 className="font-display text-base font-medium tracking-[-0.01em] text-[#14181F] dark:text-[#F1F3F6]">
                    {f.q3Title}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      aria-pressed={zone === 'any'}
                      onClick={() => setZone('any')}
                      className={`min-h-9 rounded-md border px-3.5 text-xs font-medium transition-colors cursor-pointer ${
                        zone === 'any'
                          ? 'border-[#1D4ED8] bg-[#EFF4FF] text-[#1D4ED8] dark:border-[#60A5FA] dark:bg-[#1D2B45] dark:text-[#93C5FD]'
                          : 'border-[#E4E7EC] bg-[#F7F8FA] text-[#475569] hover:border-[#CBD2DD] dark:border-[#2B313B] dark:bg-[#14171C] dark:text-[#CBD5E1]'
                      }`}
                    >
                      {f.q3Any}
                    </button>
                    {CAMPUS_ZONES.map((z) => {
                      const active = zone === z.id;
                      return (
                        <button
                          key={z.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setZone(z.id)}
                          className={`min-h-9 rounded-md border px-3.5 text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? 'border-[#1D4ED8] bg-[#EFF4FF] text-[#1D4ED8] dark:border-[#60A5FA] dark:bg-[#1D2B45] dark:text-[#93C5FD]'
                              : 'border-[#E4E7EC] bg-[#F7F8FA] text-[#475569] hover:border-[#CBD2DD] dark:border-[#2B313B] dark:bg-[#14171C] dark:text-[#CBD5E1]'
                          }`}
                        >
                          {zoneNames[z.id]}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div>
                  <h3 className="font-display text-base font-medium tracking-[-0.01em] text-[#14181F] dark:text-[#F1F3F6]">
                    {f.q4Title}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {(['any', 'recent3', 'recent7', 'older'] as TimeFilter[]).map((opt) => {
                      const active = timeframe === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setTimeframe(opt)}
                          className={`min-h-9 rounded-md border px-3.5 text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? 'border-[#1D4ED8] bg-[#EFF4FF] text-[#1D4ED8] dark:border-[#60A5FA] dark:bg-[#1D2B45] dark:text-[#93C5FD]'
                              : 'border-[#E4E7EC] bg-[#F7F8FA] text-[#475569] hover:border-[#CBD2DD] dark:border-[#2B313B] dark:bg-[#14171C] dark:text-[#CBD5E1]'
                          }`}
                        >
                          {f.q4Options[opt]}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step Controls */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E7EC] pt-4 dark:border-[#2B313B]">
                <button
                  type="button"
                  disabled={step === 1}
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#D4D9E2] bg-white px-3.5 text-xs font-medium text-[#14181F] transition-colors hover:bg-[#F7F8FA] disabled:opacity-40 disabled:cursor-not-allowed dark:border-[#343B47] dark:bg-[#222730] dark:text-[#E5E7EB] cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{f.back}</span>
                </button>

                <div className="flex items-center gap-2">
                  {step < 4 ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setShowResults(true)}
                        className="inline-flex h-9 items-center rounded-md px-3 text-xs font-medium text-[#5B6472] hover:text-[#14181F] dark:text-[#9BA3B0] dark:hover:text-[#F1F3F6] cursor-pointer"
                      >
                        {f.seeMatches} ({matches.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep((s) => Math.min(4, s + 1))}
                        className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#1D4ED8] px-4 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] cursor-pointer"
                      >
                        <span>{f.next}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowResults(true)}
                      className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#1D4ED8] px-4 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] cursor-pointer"
                    >
                      <Search className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{f.seeMatches} ({matches.length})</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-[#14181F] dark:text-[#F1F3F6]">
                  {matches.length > 0 ? f.resultsTitle(matches.length) : f.noExactTitle}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowResults(false)}
                  className="text-xs font-medium text-[#1D4ED8] hover:underline dark:text-[#60A5FA] cursor-pointer"
                >
                  {f.back}
                </button>
              </div>

              {matches.length > 0 ? (
                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {matches.map((item, idx) => (
                    <ItemCard
                      key={item.id}
                      item={item}
                      t={t}
                      language={language}
                      index={idx}
                      onViewDetails={onViewDetails}
                      onClaim={onClaim}
                    />
                  ))}
                </div>
              ) : (
                <div className="mt-4">
                  <p className="text-sm text-[#5B6472] dark:text-[#9BA3B0]">
                    {f.noExactSubtitle}
                  </p>
                  {closestFallback.length > 0 && (
                    <div className="mt-5">
                      <p className="text-xs font-semibold text-[#5B6472] dark:text-[#9BA3B0]">
                        {f.closestLabel}
                      </p>
                      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {closestFallback.map((item, idx) => (
                          <ItemCard
                            key={item.id}
                            item={item}
                            t={t}
                            language={language}
                            index={idx}
                            onViewDetails={onViewDetails}
                            onClaim={onClaim}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
