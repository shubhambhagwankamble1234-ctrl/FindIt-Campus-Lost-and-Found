import { CheckCircle2, Clock3, MapPin } from 'lucide-react';
import type { FoundItem, Language } from '../types';
import { formatDateForLang, type Translations } from '../i18n/translations';
import { ItemVisual } from './ItemVisual';

interface ItemCardProps {
  item: FoundItem;
  t: Translations;
  language: Language;
  index?: number;
  onViewDetails: (item: FoundItem) => void;
  onClaim: (item: FoundItem) => void;
}

export function ItemCard({
  item,
  t,
  language,
  index = 0,
  onViewDetails,
  onClaim,
}: ItemCardProps) {
  const isAvailable = item.status === 'Available';
  const isRequested = item.status === 'Claim Requested';
  const isClaimed = item.status === 'Claimed';

  const statusConfig = isAvailable
    ? {
        icon: CheckCircle2,
        textClass: 'text-[#166534] dark:text-[#4ADE80]',
        label: t.board.statuses.Available,
      }
    : isRequested
    ? {
        icon: Clock3,
        textClass: 'text-[#B45309] dark:text-[#FBBF24]',
        label: t.board.statuses['Claim Requested'],
      }
    : {
        icon: CheckCircle2,
        textClass: 'text-[#4B5563] dark:text-[#9BA3B0]',
        label: t.board.statuses.Claimed,
      };

  const StatusIcon = statusConfig.icon;
  const delayMs = Math.min(index, 7) * 35;

  return (
    <article
      style={{ animationDelay: `${delayMs}ms` }}
      className="animate-card-enter group flex h-full min-w-0 flex-col overflow-hidden rounded-lg border border-[#E4E7EC] bg-white transition-all duration-150 ease-out active:scale-[0.99] sm:hover:-translate-y-0.5 sm:hover:border-[#CBD2DD] sm:hover:shadow-[0_2px_10px_rgba(20,24,31,0.06)] dark:border-[#2B313B] dark:bg-[#1C2026] sm:dark:hover:border-[#3E4654] sm:dark:hover:shadow-[0_2px_12px_rgba(0,0,0,0.3)]"
    >
      {/* Image / Illustration */}
      <button
        type="button"
        onClick={() => onViewDetails(item)}
        aria-label={`${t.board.viewDetails}: ${item.name}`}
        className="block w-full border-b border-[#EEF0F4] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] dark:border-[#262B34] cursor-pointer"
      >
        <ItemVisual item={item} />
      </button>

      {/* Body */}
      <div className="flex flex-1 min-w-0 flex-col p-2.5 sm:p-3.5">
        {/* Category label + Date */}
        <div className="flex flex-wrap items-center justify-between gap-x-1.5 gap-y-1">
          <span className="inline-flex max-w-full items-center truncate rounded-sm bg-[#F1F4F9] px-1.5 py-0.5 text-[10px] font-medium text-[#334155] sm:text-[11px] dark:bg-[#262C36] dark:text-[#CBD5E1]">
            {t.board.categories[item.category]}
          </span>
          <span className="text-[10px] text-[#6E7785] tabular-nums whitespace-nowrap sm:text-[11px] dark:text-[#8B95A5]">
            {formatDateForLang(item.dateFound, language)}
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-2 font-sans text-[13.5px] font-medium leading-snug tracking-[-0.005em] text-[#14181F] line-clamp-2 sm:text-[15px] dark:text-[#F1F3F6]">
          <button
            type="button"
            onClick={() => onViewDetails(item)}
            className="text-left transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] cursor-pointer"
          >
            {item.name}
          </button>
        </h3>

        {/* Location */}
        <p className="mt-1 flex items-start gap-1 text-[11px] text-[#5B6472] sm:text-xs dark:text-[#9BA3B0]">
          <MapPin
            className="mt-0.5 h-3 w-3 shrink-0 text-[#87909E] sm:h-3.5 sm:w-3.5 dark:text-[#6E7785]"
            aria-hidden="true"
          />
          <span className="line-clamp-1">{item.location}</span>
        </p>

        {/* Availability status */}
        <p
          className={`mt-1.5 inline-flex items-center gap-1 text-[10px] font-medium sm:text-xs ${statusConfig.textClass}`}
        >
          <StatusIcon className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          <span className="truncate">{statusConfig.label}</span>
        </p>

        {item.isUserSubmitted && (
          <p className="mt-1 truncate text-[10px] text-[#1D4ED8] sm:text-[11px] dark:text-[#60A5FA]">
            {t.board.userAddedTag}
          </p>
        )}

        {/* Footer Actions — stacked on mobile 2-col, side-by-side on sm+ */}
        <div className="mt-auto flex flex-col gap-1.5 pt-3 sm:grid sm:grid-cols-2 sm:gap-2 sm:pt-3.5">
          <button
            type="button"
            onClick={() => onViewDetails(item)}
            className="inline-flex min-h-8.5 w-full items-center justify-center rounded-md border border-[#D4D9E2] bg-white px-2 text-[11px] font-medium text-[#14181F] transition-colors hover:bg-[#F7F8FA] active:scale-[0.98] sm:min-h-9 sm:text-xs dark:border-[#343B47] dark:bg-[#222730] dark:text-[#E5E7EB] dark:hover:bg-[#2B313B] whitespace-nowrap truncate cursor-pointer"
          >
            {t.board.viewDetails}
          </button>

          <button
            type="button"
            onClick={() => onClaim(item)}
            disabled={!isAvailable}
            className={`inline-flex min-h-8.5 w-full items-center justify-center rounded-md px-2 text-[11px] font-medium transition-colors sm:min-h-9 sm:text-xs whitespace-nowrap truncate ${
              isAvailable
                ? 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF] active:scale-[0.98] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] cursor-pointer'
                : isRequested
                ? 'border border-[#FDE68A] bg-[#FFFBEB] text-[#92400E] dark:border-[#78350F]/60 dark:bg-[#2E2312] dark:text-[#FCD34D] cursor-not-allowed'
                : 'border border-[#E4E7EC] bg-[#F7F8FA] text-[#6E7785] dark:border-[#2B313B] dark:bg-[#171B21] dark:text-[#6E7785] cursor-not-allowed'
            }`}
          >
            {isAvailable
              ? t.board.claimItem
              : isRequested
              ? t.board.claimRequestedBtn
              : isClaimed
              ? t.board.claimedBtn
              : t.board.claimItem}
          </button>
        </div>
      </div>
    </article>
  );
}
