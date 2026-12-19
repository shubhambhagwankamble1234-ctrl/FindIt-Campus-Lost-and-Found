import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Info, ShieldCheck, X } from 'lucide-react';
import { ITEM_CATEGORIES, type Translations } from '../i18n/translations';
import type { FoundItem, ItemCategory } from '../types';

interface ReportItemModalProps {
  open: boolean;
  t: Translations;
  onClose: () => void;
  onSubmit: (item: FoundItem) => void;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function ReportItemModal({
  open,
  t,
  onClose,
  onSubmit,
}: ReportItemModalProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ItemCategory>('Electronics');
  const [location, setLocation] = useState('');
  const [dateFound, setDateFound] = useState(getTodayIso());
  const [description, setDescription] = useState('');
  const [studentName, setStudentName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const submittingRef = useRef(false);

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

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
    setName('');
    setCategory('Electronics');
    setLocation('');
    setDateFound(getTodayIso());
    setDescription('');
    setStudentName('');
    setStudentId('');
    setErrors({});
    submittingRef.current = false;
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) return;
    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 2) nextErrors.name = t.reportModal.errors.itemName;
    if (location.trim().length < 2) nextErrors.location = t.reportModal.errors.location;
    if (!dateFound || Number.isNaN(Date.parse(dateFound))) {
      nextErrors.dateFound = t.reportModal.errors.dateFound;
    }
    if (description.trim().length < 10) {
      nextErrors.description = t.reportModal.errors.description;
    }
    if (studentName.trim().length < 2) {
      nextErrors.studentName = t.reportModal.errors.studentName;
    }
    if (studentId.trim().length < 2) {
      nextErrors.studentId = t.reportModal.errors.studentId;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const cleanDesc = description.trim();
    const shortDesc =
      cleanDesc.length > 96 ? `${cleanDesc.slice(0, 93).trimEnd()}…` : cleanDesc;

    const newItem: FoundItem = {
      id: `item-user-${Date.now()}`,
      name: name.trim(),
      category,
      location: location.trim(),
      dateFound,
      shortDescription: shortDesc,
      description: cleanDesc,
      status: 'Available',
      visualKey: 'generic',
      createdAt: Date.now(),
      isUserSubmitted: true,
      privateReporter: {
        studentName: studentName.trim(),
        studentId: studentId.trim(),
      },
    };

    submittingRef.current = true;
    onSubmit(newItem);
    resetForm();
    onClose();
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
        aria-labelledby="report-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-panel flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-lg border border-[#E4E7EC] bg-white shadow-xl dark:border-[#2B313B] dark:bg-[#1C2026]"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E4E7EC] px-5 py-4 sm:px-6 dark:border-[#2B313B]">
          <div>
            <h2
              id="report-modal-title"
              className="font-display text-[17px] font-medium tracking-[-0.015em] text-[#14181F] dark:text-[#F1F3F6]"
            >
              {t.reportModal.title}
            </h2>
            <p className="mt-0.5 text-xs text-[#5B6472] dark:text-[#9BA3B0]">
              {t.reportModal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={t.reportModal.closeAria}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#5B6472] transition-colors hover:bg-[#F1F3F6] hover:text-[#14181F] dark:text-[#9BA3B0] dark:hover:bg-[#262B34] dark:hover:text-[#F1F3F6] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
          <div className="space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
            <div className="flex items-start gap-2 rounded-md border border-[#E4E7EC] bg-[#F7F8FA] px-3 py-2.5 text-xs text-[#5B6472] dark:border-[#2B313B] dark:bg-[#14171C] dark:text-[#9BA3B0]">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
              <span>{t.reportModal.demoNotice}</span>
            </div>

            <div>
              <label
                htmlFor="report-item-name"
                className="block text-xs font-medium text-[#14181F] dark:text-[#E5E7EB]"
              >
                {t.reportModal.itemName} *
              </label>
              <input
                id="report-item-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  clearError('name');
                }}
                placeholder={t.reportModal.itemNamePlaceholder}
                aria-invalid={Boolean(errors.name)}
                className={inputClass}
              />
              {errors.name && (
                <p role="alert" className="mt-1 text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="report-category"
                  className="block text-xs font-medium text-[#14181F] dark:text-[#E5E7EB]"
                >
                  {t.reportModal.category} *
                </label>
                <select
                  id="report-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ItemCategory)}
                  className={`${inputClass} cursor-pointer`}
                >
                  {ITEM_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {t.board.categories[cat]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="report-date"
                  className="block text-xs font-medium text-[#14181F] dark:text-[#E5E7EB]"
                >
                  {t.reportModal.dateFound} *
                </label>
                <input
                  id="report-date"
                  type="date"
                  max={getTodayIso()}
                  value={dateFound}
                  onChange={(e) => {
                    setDateFound(e.target.value);
                    clearError('dateFound');
                  }}
                  aria-invalid={Boolean(errors.dateFound)}
                  className={inputClass}
                />
                {errors.dateFound && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
                    {errors.dateFound}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="report-location"
                className="block text-xs font-medium text-[#14181F] dark:text-[#E5E7EB]"
              >
                {t.reportModal.location} *
              </label>
              <input
                id="report-location"
                type="text"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  clearError('location');
                }}
                placeholder={t.reportModal.locationPlaceholder}
                aria-invalid={Boolean(errors.location)}
                className={inputClass}
              />
              {errors.location && (
                <p role="alert" className="mt-1 text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
                  {errors.location}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="report-description"
                className="block text-xs font-medium text-[#14181F] dark:text-[#E5E7EB]"
              >
                {t.reportModal.description} *
              </label>
              <textarea
                id="report-description"
                rows={3}
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  clearError('description');
                }}
                placeholder={t.reportModal.descriptionPlaceholder}
                aria-invalid={Boolean(errors.description)}
                className="mt-1.5 w-full rounded-md border border-[#D4D9E2] bg-white px-3 py-2 text-sm text-[#14181F] placeholder:text-[#87909E] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 dark:border-[#343B47] dark:bg-[#14171C] dark:text-[#F1F3F6] dark:placeholder:text-[#6E7785]"
              />
              {errors.description && (
                <p role="alert" className="mt-1 text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
                  {errors.description}
                </p>
              )}
            </div>

            <div className="border-t border-[#E4E7EC] pt-4 dark:border-[#2B313B]">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="report-student-name"
                    className="block text-xs font-medium text-[#14181F] dark:text-[#E5E7EB]"
                  >
                    {t.reportModal.studentName} *
                  </label>
                  <input
                    id="report-student-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => {
                      setStudentName(e.target.value);
                      clearError('studentName');
                    }}
                    placeholder={t.reportModal.studentNamePlaceholder}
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
                    htmlFor="report-student-id"
                    className="block text-xs font-medium text-[#14181F] dark:text-[#E5E7EB]"
                  >
                    {t.reportModal.studentId} *
                  </label>
                  <input
                    id="report-student-id"
                    type="text"
                    value={studentId}
                    onChange={(e) => {
                      setStudentId(e.target.value);
                      clearError('studentId');
                    }}
                    placeholder={t.reportModal.studentIdPlaceholder}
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
              <p className="mt-2.5 flex items-start gap-1.5 text-xs text-[#6E7785] dark:text-[#8B95A5]">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
                <span>{t.reportModal.privateHint}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-[#E4E7EC] px-5 py-3.5 sm:px-6 dark:border-[#2B313B]">
            <button
              type="button"
              onClick={handleClose}
              className="inline-flex h-9 items-center rounded-md border border-[#D4D9E2] bg-white px-4 text-xs font-medium text-[#14181F] transition-colors hover:bg-[#F7F8FA] dark:border-[#343B47] dark:bg-[#222730] dark:text-[#E5E7EB] cursor-pointer"
            >
              {t.reportModal.cancelBtn}
            </button>
            <button
              type="submit"
              className="inline-flex h-9 items-center rounded-md bg-[#1D4ED8] px-4 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] cursor-pointer"
            >
              {t.reportModal.submitBtn}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
