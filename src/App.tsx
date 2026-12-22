import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { InteractiveBackdrop } from './components/InteractiveBackdrop';
import { KineticFlowDiagram } from './components/KineticFlowDiagram';
import { CommerceBento } from './components/CommerceBento';
import { AiAgentSandbox } from './components/AiAgentSandbox';
import { ImpactComparison } from './components/ImpactComparison';
import { TeamContactHub } from './components/TeamContactHub';
import { CommandPalette } from './components/CommandPalette';
import {
  SAYYER_DASHBOARD_URL,
  OFFICIAL_PHONE_RAW,
  OFFICIAL_WA_HREF,
  OFFICIAL_IG_HANDLE,
  OFFICIAL_IG_HREF,
} from './data/sayyerData';
import { CommerceNodeFocus } from './types';
import { ArrowUpRight, Mic } from 'lucide-react';

function SayyerShowcase() {
  const { t } = useLanguage();
  const [activeFocus, setActiveFocus] = useState<CommerceNodeFocus>('overview');
  const [isCommandOpen, setIsCommandOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div id="top" className="min-h-screen text-white flex flex-col relative">
      {/* Living Mouse- & Scroll-Reactive Luminous Backdrop */}
      <InteractiveBackdrop />

      <Navbar onOpenCommand={() => setIsCommandOpen(true)} />

      <main className="relative z-10 flex-1 w-full">
        {/* Band 1 (Dark Atmospheric): Hero + Kinetic Warehouse-Cloud-Voice AI Flow Diagram */}
        <section className="max-w-7xl mx-auto px-6 pt-14 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <motion.p
                initial={{ opacity: 0.01, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs font-mono tracking-wide text-[#FF6B00]"
              >
                {t('hero.kicker')}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0.01, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.18] text-balance"
              >
                {t('hero.title')}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0.01, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm sm:text-base text-zinc-200/85 leading-relaxed max-w-xl"
              >
                {t('hero.desc')}
              </motion.p>

              <motion.div
                initial={{ opacity: 0.01, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                <a
                  href={SAYYER_DASHBOARD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 rounded-xl bg-[#FF6B00] hover:bg-[#FF8533] text-black font-bold text-sm transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 shadow-[0_14px_34px_-8px_rgba(255,107,0,0.6)]"
                >
                  <span>{t('hero.cta.primary')}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href="#ai-agent"
                  className="glass-dark px-4 py-3.5 rounded-xl border border-white/15 hover:border-white/30 text-sm font-medium text-zinc-100 hover:text-white transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <Mic className="w-4 h-4 text-[#FF6B00]" />
                  <span>{t('hero.cta.secondary')}</span>
                </a>
              </motion.div>

              <motion.p
                initial={{ opacity: 0.01 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.35, delay: 0.24 }}
                className="text-xs text-zinc-400 pt-1"
              >
                {t('hero.offerLine')}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0.01, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <KineticFlowDiagram
                activeFocus={activeFocus}
                onSelectFocus={setActiveFocus}
              />
            </motion.div>
          </div>
        </section>

        {/* Band 2 (Crisp Architectural Daylight Contrast): Bento Capabilities & Interactive Widgets */}
        <CommerceBento
          activeFocus={activeFocus}
          onSelectFocus={setActiveFocus}
        />

        {/* Band 3 (Dark Smoked Glass): Interactive AI Voice & Security Isolation Sandbox */}
        <AiAgentSandbox />

        {/* Band 4 (Crisp Architectural Daylight Contrast): Quantified Proof & Comparison Matrix */}
        <ImpactComparison />

        {/* Band 5 (Dark Studio Finale): Jan 10 Offer, VITO BYTE STUDIO / AS2 Story & Contacts */}
        <TeamContactHub />
      </main>

      {/* Quiet Glassmorphic Footer */}
      <footer className="relative z-10 border-t border-white/[0.1] py-8 px-6 bg-[#08090D]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
            <span className="text-sm font-bold text-white">{t('brand.name')}</span>
            <span aria-hidden="true">·</span>
            <span>{t('footer.note')}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href={SAYYER_DASHBOARD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FF6B00] hover:underline transition-colors"
            >
              sayyer.vitobytestudio.workers.dev
            </a>
            <a
              href={OFFICIAL_WA_HREF}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="font-mono hover:text-white transition-colors"
            >
              {OFFICIAL_PHONE_RAW}
            </a>
            <a
              href={OFFICIAL_IG_HREF}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="font-mono hover:text-white transition-colors"
            >
              {OFFICIAL_IG_HANDLE}
            </a>
          </div>
        </div>
      </footer>

      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onFocusNode={setActiveFocus}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <SayyerShowcase />
    </LanguageProvider>
  );
}
