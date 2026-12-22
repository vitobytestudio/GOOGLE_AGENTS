import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { SAYYER_DASHBOARD_URL, STUDIO_LOGO_PATH } from '../data/sayyerData';
import { Globe, ArrowUpRight, ArrowUpLeft, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenCommand: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommand }) => {
  const { lang, setLang, t, isRTL } = useLanguage();
  const [logoError, setLogoError] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const ArrowCta = isRTL ? ArrowUpLeft : ArrowUpRight;

  const navLinks = [
    { href: '#modules', label: t('nav.modules') },
    { href: '#ai-agent', label: t('nav.ai') },
    { href: '#why-sayyer', label: t('nav.why') },
    { href: '#about-contact', label: t('nav.about') },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#060608]/80 backdrop-blur-2xl border-b border-white/[0.1] shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Zone 1: Brand Lockup with Attached VITO BYTE STUDIO Emblem */}
        <a
          href="#top"
          onClick={() => setMobileMenuOpen(false)}
          className="inline-flex items-center gap-2.5 sm:gap-3 text-base sm:text-xl font-bold tracking-tight text-white hover:text-[#FF6B00] transition-colors whitespace-nowrap shrink-0"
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

        {/* Zone 2: Desktop & Tablet-Landscape Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-zinc-400">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switch, Command Palette, Primary CTA & Mobile/Tablet Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
            className="px-2.5 sm:px-3 py-2 rounded-lg border border-white/10 hover:border-white/25 text-xs font-medium text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 min-h-[38px]"
            aria-label="Toggle language"
          >
            <Globe className="w-3.5 h-3.5 text-[#FF6B00]" />
            <span>{lang === 'ar' ? 'EN' : 'العربية'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCommand}
            className="hidden sm:inline-flex px-2.5 py-2 rounded-lg border border-white/10 hover:border-white/25 text-xs font-mono text-zinc-400 hover:text-white transition-colors whitespace-nowrap shrink-0 min-h-[38px] items-center"
            title="Command Palette"
          >
            ⌘K
          </button>

          <a
            href={SAYYER_DASHBOARD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex px-3.5 sm:px-4 py-2 rounded-lg bg-[#FF6B00] hover:bg-[#FF8533] text-black font-semibold text-xs transition-colors whitespace-nowrap shrink-0 min-h-[38px] items-center gap-1.5"
          >
            <span>{t('nav.cta')}</span>
            <ArrowCta className="w-3.5 h-3.5" />
          </a>

          {/* Mobile & Portrait Tablet Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg border border-white/10 hover:border-white/25 text-zinc-200 hover:text-white transition-colors min-h-[38px] min-w-[38px] inline-flex items-center justify-center"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden border-t border-white/[0.08] bg-[#08090D]/95 backdrop-blur-2xl"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-3">
              <nav className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] text-sm font-medium text-zinc-200 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <a
                href={SAYYER_DASHBOARD_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="sm:hidden w-full px-4 py-3 rounded-xl bg-[#FF6B00] hover:bg-[#FF8533] text-black font-bold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <span>{t('nav.cta')}</span>
                <ArrowCta className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
