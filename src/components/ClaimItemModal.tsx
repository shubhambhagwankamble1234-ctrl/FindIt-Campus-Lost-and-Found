import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, Info, ShieldCheck, X } from 'lucide-react';
import type { ClaimRequest, FoundItem } from '../types';
import type { Translations } from '../i18n/translations';

interface ClaimItemModalProps {
  item: FoundItem | null;
  t: Translations;
  trackClaimLabel?: string;
  onClose: () => void;
  onSubmit: (claim: ClaimRequest) => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ClaimItemModal({
  item,
  t,
  trackClaimLabel,
  onClose,
  onSubmit,
}: ClaimItemModalProps) {
  const [studentName, setStudentName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [email, setEmail] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedItemName, setSubmittedItemName] = useState<string | null>(null);
  const submittingRef = useRef(false);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item]);

  if (!item) return null;

  const clearError = (field: string) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const resetForm = () => {
    setStudentName('');
    setStudentId('');
    setEmail('');
    setAdditionalInfo('');
    setErrors({});
    setSubmittedItemName(null);
    submittingRef.current = false;
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (submittingRef.current || submittedItemName) return;
    const nextErrors: Record<string, string> = {};

    if (studentName.trim().length < 2) {
      nextErrors.studentName = t.claimModal.errors.studentName;
    }
    if (studentId.trim().length < 2) {
      nextErrors.studentId = t.claimModal.errors.studentId;
    }
    if (!email.trim()) {
      nextErrors.email = t.claimModal.errors.emailRequired;
    } else if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = t.claimModal.errors.emailInvalid;
    }
    if (additionalInfo.trim().length < 10) {
      nextErrors.additionalInfo = t.claimModal.errors.additionalInfo;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const request: ClaimRequest = {
      id: `claim-${Date.now()}`,
      itemId: item.id,
      itemName: item.name,
      studentName: studentName.trim(),
      studentId: studentId.trim(),
      email: email.trim(),
      additionalInfo: additionalInfo.trim(),
      submittedAt: Date.now(),
      stage: 'submitted',
    };

    submittingRef.current = true;
    onSubmit(request);
    setSubmittedItemName(item.name);
  };

  const inputClass =
    'mt-1.5 h-10 w-full rounded-md border border-[#D4D9E2] bg-white px-3 text-sm text-[#14181F] placeholder:text-[#87909E] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 dark:border-[#343B47] dark:bg-[#14171C] dark:text-[#F1F3F6] dark:placeholder:text-[#6E7785]';

  return (
    <div
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="claim-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-panel flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-lg border border-[#E4E7EC] bg-white shadow-xl dark:border-[#2B313B] dark:bg-[#1C2026]"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E4E7EC] px-5 py-4 sm:px-6 dark:border-[#2B313B]">
          <div>
            <h2
              id="claim-modal-title"
              className="font-display text-[17px] font-medium tracking-[-0.015em] text-[#14181F] dark:text-[#F1F3F6]"
            >
              {t.claimModal.title}
            </h2>
            <p className="mt-0.5 text-xs text-[#5B6472] dark:text-[#9BA3B0]">
              {t.claimModal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={t.claimModal.closeAria}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#5B6472] transition-colors hover:bg-[#F1F3F6] hover:text-[#14181F] dark:text-[#9BA3B0] dark:hover:bg-[#262B34] dark:hover:text-[#F1F3F6] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Success Confirmation State */}
        {submittedItemName ? (
          <div className="p-6 text-center sm:p-8">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-md bg-[#F0FDF4] text-[#166534] dark:bg-[#16291D] dark:text-[#4ADE80]">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-lg font-medium tracking-[-0.015em] text-[#14181F] dark:text-[#F1F3F6]">
              {t.claimModal.confirmTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#5B6472] dark:text-[#9BA3B0]">
              {t.claimModal.confirmMessage(submittedItemName)}
            </p>
            <p className="mt-3 text-xs text-[#6E7785] dark:text-[#8B95A5]">
              {t.claimModal.demoNotice}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#claim-tracker"
                onClick={handleClose}
                className="nav-link-underline py-1 font-display text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]"
              >
                {trackClaimLabel ?? 'Claim Tracker'} →
              </a>
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex h-9 items-center justify-center rounded-md bg-[#1D4ED8] px-5 text-xs font-medium text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] cursor-pointer"
              >
                {t.claimModal.doneBtn}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
            <div className="space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
              <div className="flex items-start gap-2 rounded-md border border-[#E4E7EC] bg-[#F7F8FA] px-3 py-2.5 text-xs text-[#5B6472] dark:border-[#2B313B] dark:bg-[#14171C] dark:text-[#9BA3B0]">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
                <span>{t.claimModal.demoNotice}</span>
              </div>

              <div className="rounded-md border border-[#E4E7EC] bg-[#F7F8FA] px-3.5 py-2.5 dark:border-[#2B313B] dark:bg-[#14171C]">
                <p className="text-[11px] text-[#6E7785] dark:text-[#8B95A5]">
                  {t.claimModal.itemSummaryLabel}
                </p>
                <p className="mt-0.5 text-sm font-medium text-[#14181F] dark:text-[#F1F3F6]">
                  {item.name} ·{' '}
                  <span className="font-normal text-[#5B6472] dark:text-[#9BA3B0]">
                    {item.location}
                  </span>
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="claim-student-name"
                    className="block text-xs font-medium text-[#14181F] dark:text-[#E5E7EB]"
                  >
                    {t.claimModal.studentName} *
                  </label>
                  <input
                    id="claim-student-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => {
                      setStudentName(e.target.value);
                      clearError('studentName');
                    }}
                    placeholder={t.claimModal.studentNamePlaceholder}
                    aria-invalid={Boolean(errors.studentName)}
                    className={inputClass}
                  />
                  {errors.studentName && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
                      {errors.studentName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="claim-student-id"
                    className="block text-xs font-medium text-[#14181F] dark:text-[#E5E7EB]"
                  >
                    {t.claimModal.studentId} *
                  </label>
                  <input
                    id="claim-student-id"
                    type="text"
                    value={studentId}
                    onChange={(e) => {
                      setStudentId(e.target.value);
                      clearError('studentId');
                    }}
                    placeholder={t.claimModal.studentIdPlaceholder}
                    aria-invalid={Boolean(errors.studentId)}
                    className={inputClass}
                  />
                  {errors.studentId && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
                      {errors.studentId}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="claim-email"
                  className="block text-xs font-medium text-[#14181F] dark:text-[#E5E7EB]"
                >
                  {t.claimModal.email} *
                </label>
                <input
                  id="claim-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearError('email');
                  }}
                  placeholder={t.claimModal.emailPlaceholder}
                  aria-invalid={Boolean(errors.email)}
                  className={inputClass}
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="claim-info"
                  className="block text-xs font-medium text-[#14181F] dark:text-[#E5E7EB]"
                >
                  {t.claimModal.additionalInfo} *
                </label>
                <textarea
                  id="claim-info"
                  rows={3}
                  value={additionalInfo}
                  onChange={(e) => {
                    setAdditionalInfo(e.target.value);
                    clearError('additionalInfo');
                  }}
                  placeholder={t.claimModal.additionalInfoPlaceholder}
                  aria-invalid={Boolean(errors.additionalInfo)}
                  className="mt-1.5 w-full rounded-md border border-[#D4D9E2] bg-white px-3 py-2 text-sm text-[#14181F] placeholder:text-[#87909E] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 dark:border-[#343B47] dark:bg-[#14171C] dark:text-[#F1F3F6] dark:placeholder:text-[#6E7785]"
                />
                {errors.additionalInfo && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
                    {errors.additionalInfo}
                  </p>
                )}
              </div>

              <p className="flex items-start gap-1.5 text-xs text-[#6E7785] dark:text-[#8B95A5]">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
                <span>{t.claimModal.privacyNote}</span>
              </p>
            </div>

            <div className="flex items-center justify-end gap-2.5 border-t border-[#E4E7EC] px-5 py-3.5 sm:px-6 dark:border-[#2B313B]">
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex h-9 items-center rounded-md border border-[#D4D9E2] bg-white px-4 text-xs font-medium text-[#14181F] transition-colors hover:bg-[#F7F8FA] dark:border-[#343B47] dark:bg-[#222730] dark:text-[#E5E7EB] cursor-pointer"
              >
                {t.claimModal.cancelBtn}
              </button>
              <button
                type="submit"
                className="inline-flex h-9 items-center rounded-md bg-[#1D4ED8] px-4 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] cursor-pointer"
              >
                {t.claimModal.submitBtn}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
