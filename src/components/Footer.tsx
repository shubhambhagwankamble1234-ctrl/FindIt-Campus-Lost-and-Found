import { Compass } from 'lucide-react';
import type { Language } from '../types';
import type { FeatureCopy } from '../i18n/featuresCopy';
import type { Translations } from '../i18n/translations';

interface FooterProps {
  t: Translations;
  f: FeatureCopy;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onOpenReport: () => void;
}

export function Footer({
  t,
  f,
  language,
  onChangeLanguage,
  onOpenReport,
}: FooterProps) {
  return (
    <footer className="border-t border-[#E4E7EC] bg-[#F7F8FA] dark:border-[#2B313B] dark:bg-[#14171C]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-2 text-[#14181F] dark:text-[#F1F3F6]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#1D4ED8] text-white dark:bg-[#2563EB]">
                <Compass className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="font-display text-[17px] font-semibold tracking-[-0.02em]">
                Find<span className="font-accent text-[1.2em] font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">It</span>
              </span>
            </a>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-[#5B6472] dark:text-[#9BA3B0]">
              {t.footer.tagline}
            </p>
            <p className="mt-2 text-xs text-[#6E7785] dark:text-[#7E8796]">
              {t.footer.demoDisclaimer}
            </p>
          </div>

          {/* Nav mirror */}
          <div className="md:col-span-4">
            <h3 className="font-display text-xs font-medium tracking-[-0.01em] text-[#14181F] dark:text-[#F1F3F6]">
              {t.footer.linksHeading}
            </h3>
            <ul className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#5B6472] dark:text-[#9BA3B0]">
              <li>
                <a href="#home" className="nav-link-underline py-0.5 hover:text-[#14181F] dark:hover:text-[#F1F3F6]">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="#browse" className="nav-link-underline py-0.5 hover:text-[#14181F] dark:hover:text-[#F1F3F6]">
                  {t.nav.browse}
                </a>
              </li>
              <li>
                <a href="#campus-map" className="nav-link-underline py-0.5 hover:text-[#14181F] dark:hover:text-[#F1F3F6]">
                  {f.navExplorer}
                </a>
              </li>
              <li>
                <a href="#detective" className="nav-link-underline py-0.5 hover:text-[#14181F] dark:hover:text-[#F1F3F6]">
                  {f.navDetective}
                </a>
              </li>
              <li>
                <a href="#claim-tracker" className="nav-link-underline py-0.5 hover:text-[#14181F] dark:hover:text-[#F1F3F6]">
                  {f.navTracker}
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="nav-link-underline py-0.5 hover:text-[#14181F] dark:hover:text-[#F1F3F6]">
                  {t.nav.howItWorks}
                </a>
              </li>
              <li>
                <a href="#about" className="nav-link-underline py-0.5 hover:text-[#14181F] dark:hover:text-[#F1F3F6]">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#feedback" className="nav-link-underline py-0.5 hover:text-[#14181F] dark:hover:text-[#F1F3F6]">
                  {t.nav.feedback}
                </a>
              </li>
            </ul>
          </div>

          {/* Actions & Language */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-medium tracking-[-0.01em] text-[#14181F] dark:text-[#F1F3F6]">
              {t.footer.actionsHeading}
            </h3>
            <div className="mt-2.5 flex flex-col items-start gap-2.5">
              <button
                type="button"
                onClick={onOpenReport}
                className="text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] dark:text-[#60A5FA] dark:hover:text-[#93C5FD] cursor-pointer"
              >
                {t.nav.reportItem}
              </button>
              <div className="flex items-center gap-1.5 text-xs">
                {(['en', 'hi', 'mr'] as Language[]).map((langCode) => (
                  <button
                    key={langCode}
                    type="button"
                    onClick={() => onChangeLanguage(langCode)}
                    className={`rounded-sm px-2 py-1 font-medium transition-colors cursor-pointer ${
                      language === langCode
                        ? 'bg-[#E8EEF9] text-[#1D4ED8] dark:bg-[#262C36] dark:text-[#93C5FD]'
                        : 'text-[#5B6472] hover:text-[#14181F] dark:text-[#9BA3B0] dark:hover:text-[#F1F3F6]'
                    }`}
                  >
                    {langCode === 'en' ? 'English' : langCode === 'hi' ? 'हिन्दी' : 'मराठी'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-[#E4E7EC] pt-5 text-xs text-[#6E7785] dark:border-[#2B313B] dark:text-[#7E8796]">
          <p>{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
