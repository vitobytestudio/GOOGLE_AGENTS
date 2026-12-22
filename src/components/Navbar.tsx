import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SAYYER_DASHBOARD_URL, STUDIO_LOGO_PATH } from '../data/sayyerData';
import { Globe, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenCommand: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommand }) => {
  const { lang, setLang, t } = useLanguage();
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#060608]/75 backdrop-blur-2xl border-b border-white/[0.1] shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Lockup with Attached VITO BYTE STUDIO Emblem */}
        <a
          href="#top"
          className="inline-flex items-center gap-3 text-lg sm:text-xl font-bold tracking-tight text-white hover:text-[#FF6B00] transition-colors whitespace-nowrap shrink-0"
        >
          {!logoError ? (
            <img
              src={STUDIO_LOGO_PATH}
              alt="VITO BYTE STUDIO"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="w-8 h-8 rounded-lg object-cover border border-white/15 shrink-0"
            />
          ) : (
            <span className="w-8 h-8 rounded-lg bg-[#141418] border border-white/15 flex items-center justify-center text-xs font-mono text-[#FF6B00] shrink-0">
              V
            </span>
          )}
          <span>{t('brand.name')}</span>
        </a>

        {/* Zone 2: 4 Single-line Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400">
          <a
            href="#modules"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            {t('nav.modules')}
          </a>
          <a
            href="#ai-agent"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            {t('nav.ai')}
          </a>
          <a
            href="#why-sayyer"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            {t('nav.why')}
          </a>
          <a
            href="#about-contact"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            {t('nav.about')}
          </a>
        </nav>

        {/* Zone 3: Language Switch, Command Palette & Primary Dashboard CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
            className="px-3 py-2 rounded-lg border border-white/10 hover:border-white/25 text-xs font-medium text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 min-h-[40px]"
            aria-label="Toggle language"
          >
            <Globe className="w-3.5 h-3.5 text-[#FF6B00]" />
            <span>{lang === 'ar' ? 'EN' : 'العربية'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCommand}
            className="hidden sm:inline-flex px-2.5 py-2 rounded-lg border border-white/10 hover:border-white/25 text-xs font-mono text-zinc-400 hover:text-white transition-colors whitespace-nowrap shrink-0 min-h-[40px] items-center"
            title="Command Palette"
          >
            ⌘K
          </button>

          <a
            href={SAYYER_DASHBOARD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg bg-[#FF6B00] hover:bg-[#FF8533] text-black font-semibold text-xs transition-colors whitespace-nowrap shrink-0 min-h-[40px] inline-flex items-center gap-1.5"
          >
            <span>{t('nav.cta')}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
};
