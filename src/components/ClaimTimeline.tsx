import { useMemo, useState } from 'react';
import { Check, ChevronRight, Clock3, Info, RotateCcw } from 'lucide-react';
import type { ClaimRequest, ClaimStage } from '../types';
import type { FeatureCopy } from '../i18n/featuresCopy';
import { loadDemoStage, saveDemoStage } from '../utils/storage';
import { ExpressiveText } from './ExpressiveHeading';
import { Reveal } from './ScrollReveal';

interface ClaimTimelineProps {
  claims: ClaimRequest[];
  f: FeatureCopy['timeline'];
  onUpdateStage: (claimId: string, nextStage: ClaimStage) => void;
}

const STAGES: ClaimStage[] = ['submitted', 'review', 'ready'];

const DEMO_FALLBACK_CLAIM: ClaimRequest = {
  id: 'claim-demo-earbuds',
  itemId: 'item-earbuds-105',
  itemName: 'Wireless Earbuds Case',
  studentName: 'Demo Entry',
  studentId: 'DEMO-105',
  email: 'demo@example.invalid',
  additionalInfo: 'Fictional demo entry for previewing timeline stages.',
  submittedAt: 1797235200000,
  stage: 'review',
  isDemo: true,
};

function getSafeRefCode(claim: ClaimRequest): string {
  if (claim.isDemo) return 'DEMO-105';
  const suffix = claim.id.slice(-4).toUpperCase();
  return `REQ-${suffix}`;
}

export function ClaimTimeline({
  claims,
  f,
  onUpdateStage,
}: ClaimTimelineProps) {
  const [demoStage, setDemoStage] = useState<ClaimStage>(() => loadDemoStage());

  const displayClaims = useMemo(() => {
    if (claims.length > 0) return claims;
    return [{ ...DEMO_FALLBACK_CLAIM, stage: demoStage }];
  }, [claims, demoStage]);

  const [selectedId, setSelectedId] = useState<string>(displayClaims[0].id);

  const activeClaim =
    displayClaims.find((c) => c.id === selectedId) ?? displayClaims[0];
  const currentStage: ClaimStage = activeClaim.stage ?? 'submitted';
  const currentIndex = STAGES.indexOf(currentStage);

  const applyStage = (nextStage: ClaimStage) => {
    if (activeClaim.isDemo) {
      setDemoStage(nextStage);
      saveDemoStage(nextStage);
    } else {
      onUpdateStage(activeClaim.id, nextStage);
    }
  };

  const handleAdvance = () => {
    const nextIdx = (currentIndex + 1) % STAGES.length;
    applyStage(STAGES[nextIdx]);
  };

  const handleReset = () => {
    applyStage('submitted');
  };

  return (
    <section
      id="claim-tracker"
      className="border-t border-[#E4E7EC] bg-white py-12 sm:py-16 dark:border-[#2B313B] dark:bg-[#1C2026]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="up">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <h2 className="type-section text-[#14181F] dark:text-[#F1F3F6]">
                <ExpressiveText
                  text={f.title}
                  accentWord={
                    f.title.includes('Journey')
                      ? 'Journey'
                      : f.title.includes('यात्रा')
                      ? 'यात्रा'
                      : f.title.includes('प्रवास')
                      ? 'प्रवास'
                      : undefined
                  }
                />
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5B6472] dark:text-[#9BA3B0]">
                {f.subtitle}
              </p>
            </div>
            <span className="inline-flex self-start items-center gap-1.5 rounded-sm border border-[#E4E7EC] bg-[#F7F8FA] px-2.5 py-1 text-xs font-medium text-[#5B6472] sm:self-auto dark:border-[#343B47] dark:bg-[#14171C] dark:text-[#9BA3B0]">
              <Info className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
              <span>{f.demoBadge}</span>
            </span>
          </div>
        </Reveal>

        <div className="mt-6 rounded-lg border border-[#E4E7EC] bg-[#F7F8FA] p-5 sm:p-6 dark:border-[#2B313B] dark:bg-[#14171C]">
          <p className="text-xs text-[#5B6472] dark:text-[#9BA3B0]">{f.demoNotice}</p>

          {/* Claim selector when multiple exist */}
          {displayClaims.length > 1 && (
            <div className="mt-4">
              <label
                htmlFor="timeline-claim-select"
                className="block text-xs font-medium text-[#14181F] dark:text-[#E5E7EB]"
              >
                {f.selectClaimLabel}
              </label>
              <select
                id="timeline-claim-select"
                value={activeClaim.id}
                onChange={(e) => setSelectedId(e.target.value)}
                className="mt-1.5 h-9 w-full max-w-sm rounded-md border border-[#D4D9E2] bg-white px-3 text-xs font-medium text-[#14181F] focus:border-[#1D4ED8] focus:outline-none dark:border-[#343B47] dark:bg-[#1C2026] dark:text-[#F1F3F6] cursor-pointer"
              >
                {displayClaims.map((claim) => (
                  <option key={claim.id} value={claim.id}>
                    {claim.itemName} ({getSafeRefCode(claim)})
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Selected Claim Summary (no private email/ID shown) */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E7EC] pb-4 dark:border-[#2B313B]">
            <div>
              <p className="font-display text-base font-medium text-[#14181F] dark:text-[#F1F3F6]">
                {activeClaim.itemName}
              </p>
              <p className="mt-0.5 text-xs text-[#5B6472] tabular-nums dark:text-[#9BA3B0]">
                {f.refLabel}: {getSafeRefCode(activeClaim)} ·{' '}
                {activeClaim.isDemo ? f.sampleEntryLabel : f.yourEntryLabel}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleReset}
                disabled={currentIndex === 0}
                className="inline-flex h-8 items-center gap-1 rounded-md border border-[#D4D9E2] bg-white px-2.5 text-xs font-medium text-[#5B6472] transition-colors hover:text-[#14181F] disabled:opacity-40 disabled:cursor-not-allowed dark:border-[#343B47] dark:bg-[#1C2026] dark:text-[#9BA3B0] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>{f.resetStageBtn}</span>
              </button>

              <button
                type="button"
                onClick={handleAdvance}
                className="inline-flex h-8 items-center gap-1 rounded-md bg-[#1D4ED8] px-3 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] cursor-pointer"
              >
                <span>
                  {currentIndex < 2 ? f.advanceBtn : f.resetStageBtn}
                </span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 3-Stage Visual Timeline */}
          <ol className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-4">
            {STAGES.map((stage, idx) => {
              const done = idx < currentIndex || (idx === currentIndex && stage === 'ready');
              const active = idx === currentIndex;

              return (
                <li key={stage} aria-current={active ? 'step' : undefined}>
                  <button
                    type="button"
                    onClick={() => applyStage(stage)}
                    aria-pressed={active}
                    className={`flex h-full w-full gap-3.5 rounded-lg border p-4 text-left transition-colors md:flex-col md:gap-3 cursor-pointer ${
                      active
                        ? 'border-[#1D4ED8] bg-white dark:border-[#60A5FA] dark:bg-[#1C2026]'
                        : done
                        ? 'border-[#CBD5E1] bg-white/85 hover:border-[#94A3B8] dark:border-[#343B47] dark:bg-[#1C2026]/85 dark:hover:border-[#4B5563]'
                        : 'border-[#E4E7EC] bg-white/60 opacity-80 hover:opacity-100 hover:border-[#CBD2DD] dark:border-[#2B313B] dark:bg-[#181C22] dark:hover:border-[#3E4654]'
                    }`}
                  >
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-colors ${
                        done
                          ? 'border-[#166534] bg-[#166534] text-white dark:border-[#4ADE80] dark:bg-[#166534]'
                          : active
                          ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white dark:border-[#60A5FA] dark:bg-[#2563EB]'
                          : 'border-[#CBD2DD] bg-white text-[#6E7785] dark:border-[#3E4654] dark:bg-[#1C2026] dark:text-[#8B95A5]'
                      }`}
                    >
                      {done ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : active ? (
                        <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <span className="tabular-nums">{idx + 1}</span>
                      )}
                    </div>

                    <div>
                      <p className="font-display text-sm font-medium text-[#14181F] dark:text-[#F1F3F6]">
                        {f.stages[stage].title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#5B6472] dark:text-[#9BA3B0]">
                        {f.stages[stage].desc}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>

          {currentStage === 'ready' && (
            <p className="mt-4 text-xs font-medium text-[#166534] dark:text-[#4ADE80]">
              {f.stageDoneLabel}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
