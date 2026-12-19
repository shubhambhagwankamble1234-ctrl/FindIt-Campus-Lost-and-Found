import type { Translations } from '../i18n/translations';
import { ExpressiveText } from './ExpressiveHeading';
import { Reveal } from './ScrollReveal';

interface HowItWorksProps {
  t: Translations;
}

export function HowItWorks({ t }: HowItWorksProps) {
  const steps = [
    {
      num: '01',
      title: t.howItWorks.step1Title,
      desc: t.howItWorks.step1Desc,
    },
    {
      num: '02',
      title: t.howItWorks.step2Title,
      desc: t.howItWorks.step2Desc,
    },
    {
      num: '03',
      title: t.howItWorks.step3Title,
      desc: t.howItWorks.step3Desc,
    },
  ];

  return (
    <section
      id="how-it-works"
      className="border-y border-[#E4E7EC] bg-white py-12 sm:py-16 dark:border-[#2B313B] dark:bg-[#1C2026]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="up">
          <div className="max-w-xl">
            <h2 className="type-section text-[#14181F] dark:text-[#F1F3F6]">
              <ExpressiveText
                text={t.howItWorks.title}
                accentWord={
                  t.howItWorks.title.includes('FindIt')
                    ? 'FindIt'
                    : t.howItWorks.title.includes('काम')
                    ? 'काम'
                    : t.howItWorks.title.includes('चालते')
                    ? 'चालते'
                    : undefined
                }
              />
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5B6472] dark:text-[#9BA3B0]">
              {t.howItWorks.subtitle}
            </p>
          </div>
        </Reveal>

        <ol className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {steps.map((step, index) => (
            <Reveal key={step.num} variant="up" delay={index * 70}>
              <li className="flex h-full flex-col border-t border-[#E4E7EC] pt-5 dark:border-[#2B313B]">
                <span className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums dark:text-[#60A5FA]">
                  {t.howItWorks.stepLabel(step.num)}
                </span>
                <h3 className="mt-2.5 font-display text-base font-medium tracking-[-0.01em] text-[#14181F] dark:text-[#F1F3F6]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5B6472] dark:text-[#9BA3B0]">
                  {step.desc}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
