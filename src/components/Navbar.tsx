import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SAYYER_DASHBOARD_URL, STUDIO_LOGO_PATH } from '../data/sayyerData';
import { Globe, ArrowUpRight, ArrowUpLeft } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { lang, setLang, t, isRTL } = useLanguage();
  const [logoError, setLogoError] = useState(false);

  const ArrowCta = isRTL ? ArrowUpLeft : ArrowUpRight;

  return (
    <header className="sticky top-0 z-40 w-full bg-[#060608]/80 backdrop-blur-2xl border-b border-white/[0.1] shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Lockup with Attached VITO BYTE STUDIO Emblem */}
        <a
          href="#top"
          className="inline-flex items-center gap-2 sm:gap-3 text-sm sm:text-xl font-bold tracking-tight text-white hover:text-[#FF6B00] transition-colors whitespace-nowrap shrink-0"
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

        {/* Language Switch & Primary Dashboard CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
            className="px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg border border-white/10 hover:border-white/25 text-[11px] sm:text-xs font-medium text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 min-h-[36px] sm:min-h-[38px]"
            aria-label="Toggle language"
          >
            <Globe className="w-3.5 h-3.5 text-[#FF6B00]" />
            <span>{lang === 'ar' ? 'EN' : 'العربية'}</span>
          </button>

          <a
            href={SAYYER_DASHBOARD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-[#FF6B00] hover:bg-[#FF8533] text-black font-semibold text-[11px] sm:text-xs transition-colors whitespace-nowrap shrink-0 min-h-[36px] sm:min-h-[38px] items-center gap-1.5"
          >
            <span>{t('nav.cta')}</span>
            <ArrowCta className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </div>
    </header>
  );
};
