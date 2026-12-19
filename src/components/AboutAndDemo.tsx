import { useState } from 'react';
import { HardDrive, RotateCcw, ShieldCheck } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import { ExpressiveText } from './ExpressiveHeading';
import { AnimatedNumber, Reveal } from './ScrollReveal';

interface AboutAndDemoProps {
  t: Translations;
  userReportedCount: number;
  claimsCount: number;
  feedbackCount: number;
  onResetDemoData: () => void;
}

export function AboutAndDemo({
  t,
  userReportedCount,
  claimsCount,
  feedbackCount,
  onResetDemoData,
}: AboutAndDemoProps) {
  const [confirmingReset, setConfirmingReset] = useState(false);

  const handleConfirm = () => {
    onResetDemoData();
    setConfirmingReset(false);
  };

  return (
    <section
      id="about"
      className="bg-[#F7F8FA] py-12 sm:py-16 dark:bg-[#14171C]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: About */}
          <Reveal variant="up" className="lg:col-span-7">
            <h2 className="type-section text-[#14181F] dark:text-[#F1F3F6]">
              <ExpressiveText
                text={t.about.title}
                accentWord={t.about.title.includes('FindIt') ? 'FindIt' : undefined}
              />
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5B6472] sm:text-[15px] dark:text-[#9BA3B0]">
              {t.about.description}
            </p>

            <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="border-t border-[#E4E7EC] pt-4 dark:border-[#2B313B]">
                <div className="flex items-center gap-2 text-[#14181F] dark:text-[#F1F3F6]">
                  <ShieldCheck className="h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
                  <h3 className="font-display text-sm font-semibold">
                    {t.about.privacyTitle}
                  </h3>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5B6472] dark:text-[#9BA3B0]">
                  {t.about.privacyDesc}
                </p>
              </div>

              <div className="border-t border-[#E4E7EC] pt-4 dark:border-[#2B313B]">
                <div className="flex items-center gap-2 text-[#14181F] dark:text-[#F1F3F6]">
                  <HardDrive className="h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
                  <h3 className="font-display text-sm font-semibold">
                    {t.about.storageTitle}
                  </h3>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5B6472] dark:text-[#9BA3B0]">
                  {t.about.storageDesc}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right: Demo Data Controls */}
          <Reveal variant="fade" delay={60} className="lg:col-span-5">
            <div className="rounded-lg border border-[#E4E7EC] bg-white p-5 sm:p-6 dark:border-[#2B313B] dark:bg-[#1C2026]">
              <h3 className="font-display text-base font-medium tracking-[-0.01em] text-[#14181F] dark:text-[#F1F3F6]">
                {t.about.demoControlsTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5B6472] dark:text-[#9BA3B0]">
                {t.about.demoControlsDesc}
              </p>

              <dl className="mt-5 grid grid-cols-3 gap-4 border-y border-[#E4E7EC] py-3.5 dark:border-[#2B313B]">
                <div>
                  <dt className="type-label text-[11px] text-[#5B6472] dark:text-[#9BA3B0]">
                    {t.about.statsReported}
                  </dt>
                  <dd className="mt-0.5 font-display text-xl font-medium tabular-nums text-[#14181F] dark:text-[#F1F3F6]">
                    <AnimatedNumber value={userReportedCount} />
                  </dd>
                </div>
                <div>
                  <dt className="type-label text-[11px] text-[#5B6472] dark:text-[#9BA3B0]">
                    {t.about.statsClaims}
                  </dt>
                  <dd className="mt-0.5 font-display text-xl font-medium tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
                    <AnimatedNumber value={claimsCount} />
                  </dd>
                </div>
                <div>
                  <dt className="type-label text-[11px] text-[#5B6472] dark:text-[#9BA3B0]">
                    {t.about.statsFeedback}
                  </dt>
                  <dd className="mt-0.5 font-display text-xl font-medium tabular-nums text-[#14181F] dark:text-[#F1F3F6]">
                    <AnimatedNumber value={feedbackCount} />
                  </dd>
                </div>
              </dl>

              {!confirmingReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmingReset(true)}
                  className="mt-5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-md border border-[#D4D9E2] bg-white px-4 text-sm font-medium text-[#14181F] transition-colors hover:border-[#FCA5A5] hover:bg-[#FEF2F2] hover:text-[#B91C1C] dark:border-[#343B47] dark:bg-[#222730] dark:text-[#E5E7EB] dark:hover:border-[#7F1D1D] dark:hover:bg-[#2D1A1C] dark:hover:text-[#FCA5A5] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.about.resetBtn}</span>
                </button>
              ) : (
                <div className="mt-5 rounded-md border border-[#FECACA] bg-[#FEF2F2] p-4 dark:border-[#7F1D1D]/70 dark:bg-[#2A1719]">
                  <p className="text-sm font-semibold text-[#991B1B] dark:text-[#FECACA]">
                    {t.about.confirmTitle}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#B91C1C]/90 dark:text-[#FCA5A5]">
                    {t.about.confirmDesc}
                  </p>
                  <div className="mt-3.5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleConfirm}
                      className="inline-flex h-9 flex-1 items-center justify-center rounded-md bg-[#DC2626] px-3 text-xs font-medium text-white transition-colors hover:bg-[#B91C1C] cursor-pointer"
                    >
                      {t.about.confirmYes}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmingReset(false)}
                      className="inline-flex h-9 flex-1 items-center justify-center rounded-md border border-[#D4D9E2] bg-white px-3 text-xs font-medium text-[#14181F] transition-colors hover:bg-[#F7F8FA] dark:border-[#343B47] dark:bg-[#1C2026] dark:text-[#E5E7EB] cursor-pointer"
                    >
                      {t.about.confirmCancel}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
