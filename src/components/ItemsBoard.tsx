import { ArrowUpDown, SearchX, X } from 'lucide-react';
import { CATEGORIES, type Translations } from '../i18n/translations';
import type { CategoryFilter, FoundItem, Language, SortOption } from '../types';
import { ExpressiveText } from './ExpressiveHeading';
import { ItemCard } from './ItemCard';
import { Reveal } from './ScrollReveal';

interface ItemsBoardProps {
  t: Translations;
  language: Language;
  items: FoundItem[];
  totalCount: number;
  searchQuery: string;
  selectedCategory: CategoryFilter;
  sortBy: SortOption;
  onSearchChange: (q: string) => void;
  onCategoryChange: (cat: CategoryFilter) => void;
  onSortChange: (sort: SortOption) => void;
  onClearFilters: () => void;
  onViewDetails: (item: FoundItem) => void;
  onClaim: (item: FoundItem) => void;
  onOpenReport: () => void;
}

export function ItemsBoard({
  t,
  language,
  items,
  totalCount,
  searchQuery,
  selectedCategory,
  sortBy,
  onSearchChange,
  onCategoryChange,
  onSortChange,
  onClearFilters,
  onViewDetails,
  onClaim,
  onOpenReport,
}: ItemsBoardProps) {
  const hasFilters = searchQuery.trim().length > 0 || selectedCategory !== 'All';

  return (
    <section
      id="browse"
      className="overflow-x-clip bg-[#F7F8FA] py-10 sm:py-14 dark:bg-[#14171C]"
    >
      <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-8">
        {/* Heading */}
        <Reveal variant="up">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="type-section text-[#14181F] dark:text-[#F1F3F6]">
              <ExpressiveText
                text={t.board.sectionTitle}
                accentWord={
                  t.board.sectionTitle.includes('Found')
                    ? 'Found'
                    : t.board.sectionTitle.includes('मिली हुई')
                    ? 'मिली हुई'
                    : t.board.sectionTitle.includes('सापडलेल्या')
                    ? 'सापडलेल्या'
                    : undefined
                }
              />
            </h2>
            <p
              aria-live="polite"
              className="text-xs font-medium text-[#5B6472] tabular-nums sm:text-[13px] dark:text-[#9BA3B0]"
            >
              {t.board.showingCount(items.length, totalCount)}
            </p>
          </div>
        </Reveal>

        {/* Active search chip when searching from hero */}
        {searchQuery.trim().length > 0 && (
          <div className="mt-3 flex items-center gap-2 text-xs text-[#5B6472] dark:text-[#9BA3B0]">
            <span>
              &ldquo;<span className="font-medium text-[#14181F] dark:text-[#F1F3F6]">{searchQuery.trim()}</span>&rdquo;
            </span>
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label={t.board.clearSearch}
              className="inline-flex items-center gap-1 rounded-sm px-1.5 py-0.5 font-medium text-[#1D4ED8] hover:bg-[#E8EEF9] dark:text-[#60A5FA] dark:hover:bg-[#1E293B] cursor-pointer"
            >
              <X className="h-3 w-3" aria-hidden="true" />
              <span>{t.board.clearSearch}</span>
            </button>
          </div>
        )}

        {/* Filter & Sort toolbar */}
        <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="no-scrollbar -mx-3 overflow-x-auto px-3 sm:mx-0 sm:overflow-visible sm:px-0">
            <div
              role="tablist"
              aria-label={t.board.sectionTitle}
              className="inline-flex flex-nowrap items-center gap-1 rounded-md border border-[#E4E7EC] bg-[#EEF0F4] p-0.5 sm:flex-wrap dark:border-[#2B313B] dark:bg-[#1C2026]"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onCategoryChange(category)}
                    className={`min-h-8 shrink-0 rounded-sm px-3 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-white text-[#14181F] shadow-[0_1px_2px_rgba(20,24,31,0.06)] dark:bg-[#2A303B] dark:text-[#F1F3F6]'
                        : 'text-[#5B6472] hover:text-[#14181F] dark:text-[#9BA3B0] dark:hover:text-[#F1F3F6]'
                    }`}
                  >
                    {t.board.categories[category]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 md:justify-end shrink-0">
            {hasFilters && (
              <button
                type="button"
                onClick={onClearFilters}
                className="inline-flex min-h-9 items-center gap-1 rounded-md px-2 text-xs font-medium text-[#5B6472] transition-colors hover:text-[#14181F] dark:text-[#9BA3B0] dark:hover:text-[#F1F3F6] cursor-pointer whitespace-nowrap"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.board.resetFilters}</span>
              </button>
            )}

            <div className="flex items-center gap-1.5">
              <ArrowUpDown
                className="h-3.5 w-3.5 text-[#87909E] shrink-0"
                aria-hidden="true"
              />
              <label
                htmlFor="findit-sort"
                className="text-xs text-[#5B6472] dark:text-[#9BA3B0] whitespace-nowrap"
              >
                {t.board.sortLabel}
              </label>
              <select
                id="findit-sort"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="h-9 rounded-md border border-[#D4D9E2] bg-white px-2.5 text-xs font-medium text-[#14181F] transition-colors focus:border-[#1D4ED8] focus:outline-none dark:border-[#343B47] dark:bg-[#1C2026] dark:text-[#E5E7EB] cursor-pointer"
              >
                <option value="newest">{t.board.sortNewest}</option>
                <option value="oldest">{t.board.sortOldest}</option>
                <option value="alphabetical">{t.board.sortAlpha}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Responsive Grid: 2 cols mobile, 2 cols tablet, 3 cols laptop, 4 cols desktop */}
        {items.length > 0 ? (
          <div
            key={`${selectedCategory}-${sortBy}-${searchQuery.length > 0 ? 'q' : 'all'}`}
            className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {items.map((item, idx) => (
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
          <div className="mt-8 flex flex-col items-center justify-center rounded-lg border border-dashed border-[#D4D9E2] bg-white px-6 py-14 text-center dark:border-[#343B47] dark:bg-[#1C2026]">
            <SearchX className="h-8 w-8 text-[#87909E]" aria-hidden="true" />
            <h3 className="mt-3 font-display text-base font-semibold text-[#14181F] dark:text-[#F1F3F6]">
              {t.board.emptyTitle}
            </h3>
            <p className="mt-1.5 max-w-sm text-sm text-[#5B6472] dark:text-[#9BA3B0]">
              {t.board.emptySubtitle}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              {hasFilters && (
                <button
                  type="button"
                  onClick={onClearFilters}
                  className="inline-flex h-9 items-center rounded-md border border-[#D4D9E2] bg-white px-3.5 text-xs font-medium text-[#14181F] transition-colors hover:bg-[#F7F8FA] dark:border-[#343B47] dark:bg-[#222730] dark:text-[#E5E7EB] cursor-pointer"
                >
                  {t.board.resetFilters}
                </button>
              )}
              <button
                type="button"
                onClick={onOpenReport}
                className="inline-flex h-9 items-center rounded-md bg-[#1D4ED8] px-3.5 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF] cursor-pointer"
              >
                {t.hero.reportCta}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
