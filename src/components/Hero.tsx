import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Compass, Plus, Search, X } from 'lucide-react';
import { HERO_IMAGE_URL } from '../data/sampleData';
import type { FeatureCopy } from '../i18n/featuresCopy';
import type { Translations } from '../i18n/translations';
import { ExpressiveText } from './ExpressiveHeading';
import { AnimatedNumber, Reveal } from './ScrollReveal';
import { SearchMascots } from './SearchMascots';

interface HeroProps {
  t: Translations;
  f: FeatureCopy;
  searchQuery: string;
  totalItems: number;
  availableItems: number;
  claimedItems: number;
  requestedItems: number;
  onSearchChange: (q: string) => void;
  onOpenReport: () => void;
}

export function Hero({
  t,
  f,
  searchQuery,
  totalItems,
  availableItems,
  claimedItems,
  requestedItems,
  onSearchChange,
  onOpenReport,
}: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isCelebrating, setIsCelebrating] = useState(false);
  const celebrateTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (celebrateTimerRef.current !== null) {
        window.clearTimeout(celebrateTimerRef.current);
      }
    };
  }, []);

  const triggerCelebrate = () => {
    setIsCelebrating(false);
    window.requestAnimationFrame(() => {
      setIsCelebrating(true);
      if (celebrateTimerRef.current !== null) {
        window.clearTimeout(celebrateTimerRef.current);
      }
      celebrateTimerRef.current = window.setTimeout(() => {
        setIsCelebrating(false);
      }, 650);
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    triggerCelebrate();
    const board = document.getElementById('browse');
    if (board) {
      board.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="border-b border-[#E4E7EC] bg-white dark:border-[#2B313B] dark:bg-[#1C2026]"
    >
      <div className="mx-auto max-w-6xl px-4 pb-8 pt-8 sm:px-6 sm:pb-10 sm:pt-11 lg:px-8 lg:pb-12 lg:pt-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Heading, Practical Search + Mascots, Report Item */}
          <div className="lg:col-span-7">
            <Reveal variant="up" delay={0}>
              <h1 className="type-hero text-[#14181F] dark:text-[#F1F3F6]">
                <ExpressiveText
                  text={t.hero.heading}
                  accentWord={
                    t.hero.heading.includes('Lost')
                      ? 'Lost'
                      : t.hero.heading.includes('खो गया')
                      ? 'खो गया'
                      : t.hero.heading.includes('हरवले')
                      ? 'हरवले'
                      : undefined
                  }
                  withUnderline
                  animate
                />
              </h1>
              <p className="mt-3.5 max-w-lg text-[15px] leading-[1.6] text-[#5B6472] sm:text-base dark:text-[#9BA3B0]">
                {t.hero.subtitle}
              </p>
            </Reveal>

            {/* Practical Search Bar with small subtle animated mascots */}
            <div className="relative mt-14 max-w-xl sm:mt-14">
              <SearchMascots
                isFocused={isSearchFocused}
                isCelebrating={isCelebrating}
              />

              <form
                onSubmit={handleSubmit}
                role="search"
                className="relative z-10 flex items-center"
              >
                <label htmlFor="findit-search" className="sr-only">
                  {t.board.searchLabel}
                </label>
                <Search
                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#87909E] dark:text-[#6E7785]"
                  aria-hidden="true"
                />
                <input
                  id="findit-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                  placeholder={t.board.searchPlaceholder}
                  className="h-11 w-full rounded-lg border border-[#D4D9E2] bg-white pl-10 pr-20 text-sm text-[#14181F] placeholder:text-[#87909E] shadow-[0_1px_2px_rgba(20,24,31,0.04)] transition-colors focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 dark:border-[#343B47] dark:bg-[#14171C] dark:text-[#F1F3F6] dark:placeholder:text-[#6E7785] dark:focus:border-[#60A5FA] dark:focus:ring-[#60A5FA]/15"
                />
                <div className="absolute right-1.5 flex items-center gap-1">
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => onSearchChange('')}
                      aria-label={t.board.clearSearch}
                      className="flex h-7 w-7 items-center justify-center rounded-md text-[#87909E] transition-colors hover:bg-[#F1F3F6] hover:text-[#14181F] dark:hover:bg-[#262B34] dark:hover:text-[#F1F3F6] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                  <button
                    type="submit"
                    aria-label={t.board.searchLabel}
                    title={t.board.searchLabel}
                    className="inline-flex h-8 items-center justify-center rounded-md bg-[#1D4ED8] px-3 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF] active:scale-[0.98] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] cursor-pointer"
                  >
                    <Search className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </form>
            </div>

            {/* Clear secondary row: Report Item + quiet jump links */}
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2.5">
              <button
                type="button"
                onClick={onOpenReport}
                className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[#D4D9E2] bg-white px-4 text-[13.5px] font-medium text-[#14181F] transition-colors hover:bg-[#F7F8FA] active:scale-[0.98] dark:border-[#343B47] dark:bg-[#222730] dark:text-[#F1F3F6] dark:hover:bg-[#2B313B] cursor-pointer"
              >
                <Plus className="h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
                <span>{t.hero.reportCta}</span>
              </button>
              <a
                href="#browse"
                className="nav-link-underline py-1 font-display text-[13px] font-medium text-[#5B6472] transition-colors hover:text-[#1D4ED8] dark:text-[#9BA3B0] dark:hover:text-[#60A5FA]"
              >
                {t.hero.browseCta} →
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] text-[#5B6472] dark:text-[#9BA3B0]">
              <a
                href="#campus-map"
                className="nav-link-underline py-0.5 font-display font-medium transition-colors hover:text-[#14181F] dark:hover:text-[#F1F3F6]"
              >
                {f.navExplorer}
              </a>
              <span aria-hidden="true" className="text-[#CBD2DD] dark:text-[#3E4654]">·</span>
              <a
                href="#detective"
                className="nav-link-underline py-0.5 font-display font-medium transition-colors hover:text-[#14181F] dark:hover:text-[#F1F3F6]"
              >
                {f.navDetective}
              </a>
              <span aria-hidden="true" className="text-[#CBD2DD] dark:text-[#3E4654]">·</span>
              <a
                href="#claim-tracker"
                className="nav-link-underline py-0.5 font-display font-medium transition-colors hover:text-[#14181F] dark:hover:text-[#F1F3F6]"
              >
                {f.navTracker}
              </a>
            </div>

            <p className="mt-4 text-xs text-[#6E7785] dark:text-[#7E8796]">
              {t.hero.demoNote}
            </p>
          </div>

          {/* Right: Clean, understated campus photo */}
          <Reveal variant="fade" delay={80} className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-[#E4E7EC] bg-[#F1F3F6] dark:border-[#2B313B] dark:bg-[#14171C]">
              {!imgFailed ? (
                <img
                  src={HERO_IMAGE_URL}
                  alt={t.hero.imageAlt}
                  width={1200}
                  height={670}
                  decoding="async"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="aspect-[16/10] w-full object-cover lg:aspect-[4/3]"
                />
              ) : (
                <div className="flex aspect-[16/10] w-full flex-col items-center justify-center p-6 text-center lg:aspect-[4/3]">
                  <Compass className="h-10 w-10 text-[#1D4ED8]/70 dark:text-[#60A5FA]/70" />
                  <p className="mt-2 font-display text-sm font-medium text-[#5B6472] dark:text-[#9BA3B0]">
                    FindIt
                  </p>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        {/* Quiet inline stats row */}
        <div className="mt-8 grid grid-cols-3 divide-x divide-[#E4E7EC] border-t border-[#E4E7EC] pt-5 sm:mt-10 sm:pt-6 dark:divide-[#2B313B] dark:border-[#2B313B]">
          <div className="pr-4">
            <p className="type-label text-xs text-[#5B6472] dark:text-[#9BA3B0]">
              {t.hero.statsTotal}
            </p>
            <p className="mt-0.5 font-display text-xl font-medium tracking-tight text-[#14181F] tabular-nums sm:text-2xl dark:text-[#F1F3F6]">
              <AnimatedNumber value={totalItems} />
            </p>
          </div>
          <div className="px-4">
            <p className="type-label text-xs text-[#5B6472] dark:text-[#9BA3B0]">
              {t.hero.statsAvailable}
            </p>
            <div className="mt-0.5 flex flex-wrap items-baseline gap-x-2">
              <p className="font-display text-xl font-medium tracking-tight text-[#1D4ED8] tabular-nums sm:text-2xl dark:text-[#60A5FA]">
                <AnimatedNumber value={availableItems} />
              </p>
              {requestedItems > 0 && (
                <span className="text-[11px] text-[#B45309] tabular-nums dark:text-[#FBBF24]">
                  · <AnimatedNumber value={requestedItems} /> {t.hero.statsRequestedNote}
                </span>
              )}
            </div>
          </div>
          <div className="pl-4">
            <p className="type-label text-xs text-[#5B6472] dark:text-[#9BA3B0]">
              {t.hero.statsClaimed}
            </p>
            <p className="mt-0.5 font-display text-xl font-medium tracking-tight text-[#14181F] tabular-nums sm:text-2xl dark:text-[#F1F3F6]">
              <AnimatedNumber value={claimedItems} />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
