import { useEffect, useState } from 'react';
import { Compass, Menu, Moon, Plus, Sun, X } from 'lucide-react';
import type { Language, Theme } from '../types';
import type { Translations } from '../i18n/translations';

interface NavbarProps {
  t: Translations;
  theme: Theme;
  language: Language;
  onToggleTheme: () => void;
  onChangeLanguage: (lang: Language) => void;
  onOpenReport: () => void;
}

const LANG_OPTIONS: { code: Language; short: string; label: string }[] = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'hi', short: 'हिं', label: 'हिन्दी' },
  { code: 'mr', short: 'मरा', label: 'मराठी' },
];

export function Navbar({
  t,
  theme,
  language,
  onToggleTheme,
  onChangeLanguage,
  onOpenReport,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#browse', label: t.nav.browse },
    { href: '#how-it-works', label: t.nav.howItWorks },
    { href: '#about', label: t.nav.about },
    { href: '#feedback', label: t.nav.feedback },
  ];

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 h-15 w-full border-b border-[#E4E7EC] bg-white/95 backdrop-blur-sm dark:border-[#2B313B] dark:bg-[#1C2026]/95 transition-colors duration-200">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#home"
          className="flex items-center gap-2 text-[#14181F] dark:text-[#F1F3F6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 rounded-md"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#1D4ED8] text-white dark:bg-[#2563EB]">
            <Compass className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </span>
          <span className="font-display text-[17px] font-semibold tracking-[-0.02em]">
            Find<span className="font-accent text-[1.2em] font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">It</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-6 font-display text-[13.5px] font-medium tracking-[-0.01em] text-[#5B6472] dark:text-[#9BA3B0]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link-underline py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#14181F] dark:hover:text-[#F1F3F6]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="flex items-center rounded-md border border-[#E4E7EC] bg-[#F7F8FA] p-0.5 dark:border-[#2B313B] dark:bg-[#14171C]"
          >
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onChangeLanguage(opt.code)}
                title={opt.label}
                aria-pressed={language === opt.code}
                className={`px-2 py-1 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  language === opt.code
                    ? 'bg-white text-[#14181F] shadow-[0_1px_2px_rgba(20,24,31,0.06)] dark:bg-[#262B34] dark:text-[#F1F3F6]'
                    : 'text-[#5B6472] hover:text-[#14181F] dark:text-[#9BA3B0] dark:hover:text-[#F1F3F6]'
                }`}
              >
                {opt.short}
              </button>
            ))}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t.nav.toggleThemeLight : t.nav.toggleThemeDark}
            title={theme === 'dark' ? t.nav.toggleThemeLight : t.nav.toggleThemeDark}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-[#E4E7EC] bg-white text-[#5B6472] transition-colors hover:bg-[#F7F8FA] hover:text-[#14181F] dark:border-[#2B313B] dark:bg-[#1C2026] dark:text-[#9BA3B0] dark:hover:bg-[#262B34] dark:hover:text-[#F1F3F6] cursor-pointer shrink-0"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          {/* Primary CTA */}
          <button
            type="button"
            onClick={onOpenReport}
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#1D4ED8] px-3.5 text-[13px] font-medium text-white transition-colors hover:bg-[#1E40AF] active:scale-[0.98] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.nav.reportItem}</span>
          </button>
        </div>

        {/* Mobile Quick Controls */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t.nav.toggleThemeLight : t.nav.toggleThemeDark}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-[#E4E7EC] bg-white text-[#5B6472] dark:border-[#2B313B] dark:bg-[#1C2026] dark:text-[#9BA3B0] cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-[#E4E7EC] bg-white text-[#14181F] dark:border-[#2B313B] dark:bg-[#1C2026] dark:text-[#F1F3F6] cursor-pointer"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <div className="lg:hidden border-b border-[#E4E7EC] bg-white px-4 pb-5 pt-2.5 shadow-sm dark:border-[#2B313B] dark:bg-[#1C2026]">
          <nav aria-label="Mobile" className="flex flex-col gap-0.5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-10 items-center rounded-md px-3 font-display text-sm font-medium text-[#14181F] transition-colors hover:bg-[#F7F8FA] dark:text-[#E5E7EB] dark:hover:bg-[#262B34]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-3 flex flex-col gap-3 border-t border-[#E4E7EC] pt-3.5 dark:border-[#2B313B]">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-[#5B6472] dark:text-[#9BA3B0]">
                {t.nav.languageLabel}
              </span>
              <div
                role="group"
                aria-label={t.nav.languageLabel}
                className="flex items-center rounded-md border border-[#E4E7EC] bg-[#F7F8FA] p-0.5 dark:border-[#2B313B] dark:bg-[#14171C]"
              >
                {LANG_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => onChangeLanguage(opt.code)}
                    aria-pressed={language === opt.code}
                    className={`min-h-8 px-2.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                      language === opt.code
                        ? 'bg-white text-[#14181F] shadow-[0_1px_2px_rgba(20,24,31,0.06)] dark:bg-[#262B34] dark:text-[#F1F3F6]'
                        : 'text-[#5B6472] dark:text-[#9BA3B0]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenReport();
              }}
              className="flex min-h-10 w-full items-center justify-center gap-1.5 rounded-md bg-[#1D4ED8] px-4 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF] cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.reportItem}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
