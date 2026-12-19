import { useRef, useState, type FormEvent } from 'react';
import { MessageSquare, Star } from 'lucide-react';
import type { FeedbackEntry } from '../types';
import type { Translations } from '../i18n/translations';
import { ExpressiveText } from './ExpressiveHeading';
import { Reveal } from './ScrollReveal';

interface FeedbackSectionProps {
  t: Translations;
  entries: FeedbackEntry[];
  onSubmitFeedback: (entry: { studentName: string; rating: number; message: string }) => void;
}

export function FeedbackSection({
  t,
  entries,
  onSubmitFeedback,
}: FeedbackSectionProps) {
  const [studentName, setStudentName] = useState('');
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{
    studentName?: string;
    rating?: string;
    message?: string;
  }>({});

  const activeStars = hoveredRating || rating;
  const submittingRef = useRef(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) return;
    const nextErrors: typeof errors = {};

    if (studentName.trim().length < 2) {
      nextErrors.studentName = t.feedback.errorName;
    }
    if (rating < 1 || rating > 5) {
      nextErrors.rating = t.feedback.errorRating;
    }
    if (message.trim().length < 10) {
      nextErrors.message = t.feedback.errorMessage;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    submittingRef.current = true;
    onSubmitFeedback({
      studentName: studentName.trim(),
      rating,
      message: message.trim(),
    });

    setStudentName('');
    setRating(0);
    setHoveredRating(0);
    setMessage('');
    setErrors({});
    window.setTimeout(() => {
      submittingRef.current = false;
    }, 350);
  };

  return (
    <section
      id="feedback"
      className="border-t border-[#E4E7EC] bg-white py-12 sm:py-16 dark:border-[#2B313B] dark:bg-[#1C2026]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="up">
          <div className="max-w-xl">
            <h2 className="type-section text-[#14181F] dark:text-[#F1F3F6]">
              <ExpressiveText
                text={t.feedback.title}
                accentWord={
                  t.feedback.title.includes('Feedback')
                    ? 'Feedback'
                    : t.feedback.title.includes('सुझाव')
                    ? 'सुझाव'
                    : t.feedback.title.includes('अभिप्राय')
                    ? 'अभिप्राय'
                    : undefined
                }
              />
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5B6472] dark:text-[#9BA3B0]">
              {t.feedback.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Demo entries */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between border-b border-[#E4E7EC] pb-2.5 dark:border-[#2B313B]">
              <h3 className="font-display text-sm font-semibold text-[#14181F] dark:text-[#F1F3F6]">
                {t.feedback.testimonialsHeading}
              </h3>
              <span className="text-xs text-[#6E7785] dark:text-[#8B95A5]">
                {t.feedback.demoLabel}
              </span>
            </div>

            {entries.length > 0 ? (
              <div className="divide-y divide-[#E4E7EC] dark:divide-[#2B313B]">
                {entries.map((entry, idx) => (
                  <Reveal key={entry.id} variant="up" delay={Math.min(idx, 4) * 50}>
                    <article className="py-5 first:pt-4">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="font-display text-sm font-medium text-[#14181F] dark:text-[#F1F3F6]">
                            {entry.studentName}
                          </p>
                          <p className="mt-0.5 text-xs text-[#6E7785] dark:text-[#8B95A5]">
                            {entry.department ?? t.feedback.yourSubmission}
                          </p>
                        </div>
                        <div
                          className="flex items-center gap-0.5 shrink-0"
                          aria-label={t.feedback.ratingHint(entry.rating)}
                        >
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-3.5 w-3.5 ${
                                star <= entry.rating
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-[#D4D9E2] dark:text-[#3E4654]'
                              }`}
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#5B6472] dark:text-[#9BA3B0]">
                        {entry.message}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="mt-5 flex flex-col items-center justify-center rounded-lg border border-dashed border-[#D4D9E2] px-6 py-10 text-center dark:border-[#343B47]">
                <MessageSquare className="h-7 w-7 text-[#87909E]" aria-hidden="true" />
                <p className="mt-2.5 font-display text-sm font-semibold text-[#14181F] dark:text-[#F1F3F6]">
                  {t.feedback.emptyHeading}
                </p>
                <p className="mt-1 max-w-sm text-xs text-[#5B6472] dark:text-[#9BA3B0]">
                  {t.feedback.emptySubtitle}
                </p>
              </div>
            )}
          </div>

          {/* Right: Form */}
          <Reveal variant="fade" delay={60} className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-lg border border-[#E4E7EC] bg-[#F7F8FA] p-5 sm:p-6 dark:border-[#2B313B] dark:bg-[#14171C]"
            >
              <h3 className="font-display text-base font-medium tracking-[-0.01em] text-[#14181F] dark:text-[#F1F3F6]">
                {t.feedback.formTitle}
              </h3>
              <p className="mt-1 text-xs text-[#5B6472] dark:text-[#9BA3B0]">
                {t.feedback.formSubtitle}
              </p>

              <div className="mt-5">
                <label
                  htmlFor="feedback-name"
                  className="block text-xs font-medium text-[#14181F] dark:text-[#E5E7EB]"
                >
                  {t.feedback.nameLabel}
                </label>
                <input
                  id="feedback-name"
                  type="text"
                  value={studentName}
                  onChange={(e) => {
                    setStudentName(e.target.value);
                    if (errors.studentName) setErrors((p) => ({ ...p, studentName: undefined }));
                  }}
                  placeholder={t.feedback.namePlaceholder}
                  aria-invalid={Boolean(errors.studentName)}
                  className="mt-1.5 h-10 w-full rounded-md border border-[#D4D9E2] bg-white px-3 text-sm text-[#14181F] placeholder:text-[#87909E] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 dark:border-[#343B47] dark:bg-[#1C2026] dark:text-[#F1F3F6] dark:placeholder:text-[#6E7785]"
                />
                {errors.studentName && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
                    {errors.studentName}
                  </p>
                )}
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#14181F] dark:text-[#E5E7EB]">
                    {t.feedback.ratingLabel}
                  </span>
                  <span className="text-xs text-[#6E7785] tabular-nums dark:text-[#8B95A5]">
                    {t.feedback.ratingHint(activeStars)}
                  </span>
                </div>
                <div
                  className="mt-1.5 flex items-center gap-1.5"
                  role="radiogroup"
                  aria-label={t.feedback.ratingLabel}
                  onMouseLeave={() => setHoveredRating(0)}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      role="radio"
                      aria-checked={rating === star}
                      aria-label={t.feedback.starAria(star)}
                      onMouseEnter={() => setHoveredRating(star)}
                      onClick={() => {
                        setRating(star);
                        if (errors.rating) setErrors((p) => ({ ...p, rating: undefined }));
                      }}
                      className="flex h-9 w-9 items-center justify-center rounded-md border border-[#D4D9E2] bg-white transition-colors hover:border-amber-300 dark:border-[#343B47] dark:bg-[#1C2026] cursor-pointer"
                    >
                      <Star
                        className={`h-4 w-4 transition-colors ${
                          star <= activeStars
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-[#CBD2DD] dark:text-[#4B5563]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
                {errors.rating && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
                    {errors.rating}
                  </p>
                )}
              </div>

              <div className="mt-4">
                <label
                  htmlFor="feedback-message"
                  className="block text-xs font-medium text-[#14181F] dark:text-[#E5E7EB]"
                >
                  {t.feedback.messageLabel}
                </label>
                <textarea
                  id="feedback-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                  }}
                  placeholder={t.feedback.messagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                  className="mt-1.5 w-full rounded-md border border-[#D4D9E2] bg-white px-3 py-2 text-sm text-[#14181F] placeholder:text-[#87909E] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 dark:border-[#343B47] dark:bg-[#1C2026] dark:text-[#F1F3F6] dark:placeholder:text-[#6E7785]"
                />
                {errors.message && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="mt-5 inline-flex h-10 w-full items-center justify-center rounded-md bg-[#1D4ED8] px-4 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF] active:scale-[0.98] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] cursor-pointer"
              >
                {t.feedback.submitBtn}
              </button>

              <p className="mt-2.5 text-xs text-[#6E7785] dark:text-[#8B95A5]">
                {t.feedback.privacyNote}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
