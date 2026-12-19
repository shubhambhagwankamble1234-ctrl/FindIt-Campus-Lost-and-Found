import { useEffect } from 'react';
import { Calendar, CheckCircle2, Clock3, MapPin, ShieldCheck, Tag, X } from 'lucide-react';
import type { FoundItem, Language } from '../types';
import { formatDateForLang, type Translations } from '../i18n/translations';
import { ItemVisual } from './ItemVisual';

interface ItemDetailsModalProps {
  item: FoundItem | null;
  t: Translations;
  language: Language;
  onClose: () => void;
  onClaim: (item: FoundItem) => void;
}

export function ItemDetailsModal({
  item,
  t,
  language,
  onClose,
  onClaim,
}: ItemDetailsModalProps) {
  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const isAvailable = item.status === 'Available';
  const isRequested = item.status === 'Claim Requested';

  return (
    <div
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="item-details-title"
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-panel flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg border border-[#E4E7EC] bg-white shadow-xl dark:border-[#2B313B] dark:bg-[#1C2026]"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E4E7EC] px-5 py-3.5 sm:px-6 dark:border-[#2B313B]">
          <h2
            id="item-details-title"
            className="font-display text-sm font-medium tracking-[-0.01em] text-[#14181F] dark:text-[#F1F3F6]"
          >
            {t.detailsModal.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.detailsModal.closeAria}
            className="flex h-8 w-8 items-center justify-center rounded-md text-[#5B6472] transition-colors hover:bg-[#F1F3F6] hover:text-[#14181F] dark:text-[#9BA3B0] dark:hover:bg-[#262B34] dark:hover:text-[#F1F3F6] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="border-b border-[#E4E7EC] md:col-span-5 md:border-b-0 md:border-r dark:border-[#2B313B]">
              <ItemVisual item={item} className="h-full md:aspect-auto md:min-h-[260px]" />
            </div>

            <div className="p-5 sm:p-6 md:col-span-7">
              <h3 className="font-display text-xl font-medium leading-snug tracking-[-0.018em] text-[#14181F] dark:text-[#F1F3F6]">
                {item.name}
              </h3>

              <p
                className={`mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium ${
                  isAvailable
                    ? 'text-[#166534] dark:text-[#4ADE80]'
                    : isRequested
                    ? 'text-[#B45309] dark:text-[#FBBF24]'
                    : 'text-[#4B5563] dark:text-[#9BA3B0]'
                }`}
              >
                {isRequested ? (
                  <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{t.board.statuses[item.status]}</span>
              </p>

              <dl className="mt-4 space-y-2.5 border-y border-[#E4E7EC] py-3.5 text-sm dark:border-[#2B313B]">
                <div className="flex items-start gap-2.5">
                  <Tag className="mt-0.5 h-4 w-4 shrink-0 text-[#87909E]" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] text-[#6E7785] dark:text-[#8B95A5]">
                      {t.detailsModal.category}
                    </dt>
                    <dd className="text-sm font-medium text-[#14181F] dark:text-[#F1F3F6]">
                      {t.board.categories[item.category]}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#87909E]" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] text-[#6E7785] dark:text-[#8B95A5]">
                      {t.detailsModal.location}
                    </dt>
                    <dd className="text-sm font-medium text-[#14181F] dark:text-[#F1F3F6]">
                      {item.location}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#87909E]" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] text-[#6E7785] dark:text-[#8B95A5]">
                      {t.detailsModal.dateFound}
                    </dt>
                    <dd className="text-sm font-medium text-[#14181F] tabular-nums dark:text-[#F1F3F6]">
                      {formatDateForLang(item.dateFound, language)}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-4">
                <p className="text-xs font-medium text-[#6E7785] dark:text-[#8B95A5]">
                  {t.detailsModal.description}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#374151] dark:text-[#CBD5E1]">
                  {item.description}
                </p>
              </div>

              <p className="mt-4 flex items-start gap-2 rounded-md border border-[#E4E7EC] bg-[#F7F8FA] p-2.5 text-xs text-[#5B6472] dark:border-[#2B313B] dark:bg-[#14171C] dark:text-[#9BA3B0]">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
                <span>{t.detailsModal.privacyNote}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2.5 border-t border-[#E4E7EC] px-5 py-3.5 sm:px-6 dark:border-[#2B313B]">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 items-center rounded-md border border-[#D4D9E2] bg-white px-4 text-xs font-medium text-[#14181F] transition-colors hover:bg-[#F7F8FA] dark:border-[#343B47] dark:bg-[#222730] dark:text-[#E5E7EB] cursor-pointer"
          >
            {t.detailsModal.closeBtn}
          </button>

          <button
            type="button"
            disabled={!isAvailable}
            onClick={() => {
              onClose();
              onClaim(item);
            }}
            className={`inline-flex h-9 items-center rounded-md px-4 text-xs font-medium transition-colors ${
              isAvailable
                ? 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] cursor-pointer'
                : 'bg-[#F1F3F6] text-[#6E7785] dark:bg-[#171B21] dark:text-[#6E7785] cursor-not-allowed'
            }`}
          >
            {isAvailable
              ? t.detailsModal.claimBtn
              : isRequested
              ? t.detailsModal.alreadyRequested
              : t.detailsModal.alreadyClaimed}
          </button>
        </div>
      </div>
    </div>
  );
}
