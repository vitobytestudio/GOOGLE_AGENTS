import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { IMPACT_METRICS, COMPARISON_ROWS } from '../data/sayyerData';
import { SpotlightGlassCard } from './SpotlightGlassCard';
import {
  CheckCircle2,
  XCircle,
  WifiOff,
  Bot,
  CalendarCheck,
  ShieldCheck,
  Mic,
  BarChart3,
  CloudCog,
} from 'lucide-react';

const KPI_ICONS = [WifiOff, Bot, CalendarCheck, ShieldCheck];
const ROW_ICONS = [Mic, CloudCog, ShieldCheck, BarChart3];

const SAYYER_METRICS_TAGS = [
  { ar: 'تأكيد صريح', en: 'Explicit Gate' },
  { ar: '72 ساعة محلياً', en: '72h Offline' },
  { ar: 'عزل أمني 100%', en: '100% Isolated' },
  { ar: 'تقارير فورية', en: 'Live Reports' },
];

export const ImpactComparison: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const [viewMode, setViewMode] = useState<'both' | 'sayyer'>('both');

  return (
    <section
      id="why-sayyer"
      className="scroll-mt-16 relative py-16 sm:py-24 lg:py-28 bg-[#F4F5F8] text-[#111216] overflow-hidden"
    >
      {/* Comfortable Eye-Friendly Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 w-[560px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.09)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-14">
        {/* Section Header + Spring-Animated Mode Toggle */}
        <motion.div
          initial={{ opacity: 0.01, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-mono tracking-wide text-[#D95800] font-semibold">
              {t('proof.kicker')}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#111216] text-balance">
              {t('proof.title')}
            </h2>
          </div>

          <div className="inline-flex items-center gap-1 p-1.5 rounded-xl bg-white/95 border border-zinc-200/80 shadow-sm w-full sm:w-fit shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('both')}
              className={`relative flex-1 sm:flex-initial text-center px-3 sm:px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'both' ? 'text-black' : 'text-zinc-600 hover:text-black'
              }`}
            >
              {viewMode === 'both' && (
                <motion.span
                  layoutId="comparisonTogglePill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-[#FF6B00]"
                />
              )}
              <span className="relative z-10">
                {isRTL ? 'مقارنة مع التقليدي' : 'Compare vs Legacy'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('sayyer')}
              className={`relative flex-1 sm:flex-initial text-center px-3 sm:px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'sayyer' ? 'text-black' : 'text-zinc-600 hover:text-black'
              }`}
            >
              {viewMode === 'sayyer' && (
                <motion.span
                  layoutId="comparisonTogglePill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-[#FF6B00]"
                />
              )}
              <span className="relative z-10">
                {isRTL ? 'مزايا سيّر فقط' : 'Sayyer Only'}
              </span>
            </button>
          </div>
        </motion.div>

        {/* 4 Independent Floating KPI Cards (Localized Numbers + Animated Progress Bars) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {IMPACT_METRICS.map((item, idx) => {
            const Icon = KPI_ICONS[idx % KPI_ICONS.length];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0.01, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <SpotlightGlassCard tone="light" className="p-6 sm:p-7 h-full">
                  <div className="flex flex-col justify-between gap-6 h-full">
                    <div className="flex items-center justify-between gap-4">
                      <span className="w-10 h-10 rounded-xl bg-[#FF6B00]/12 text-[#D95800] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </span>
                      <div className="h-2 w-16 rounded-full bg-zinc-200/80 overflow-hidden">
                        <motion.span
                          initial={{ width: '0%' }}
                          whileInView={{ width: `${item.pct}%` }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                          className="block h-full bg-[#FF6B00] rounded-full"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="text-3xl sm:text-4xl font-bold tabular-nums text-[#111216] tracking-tight">
                        {isRTL ? item.valueAr : item.valueEn}
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-600 font-medium">
                        {isRTL ? item.labelAr : item.labelEn}
                      </p>
                    </div>
                  </div>
                </SpotlightGlassCard>
              </motion.div>
            );
          })}
        </div>

        {/* Visual Comparison / Sayyer Spotlight Cards */}
        <div
          className={`grid grid-cols-1 gap-6 ${
            viewMode === 'sayyer' ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-2'
          }`}
        >
          {COMPARISON_ROWS.map((row, idx) => {
            const Icon = ROW_ICONS[idx % ROW_ICONS.length];
            const tag = SAYYER_METRICS_TAGS[idx % SAYYER_METRICS_TAGS.length];

            return (
              <motion.div
                key={idx}
                layout
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <SpotlightGlassCard
                  tone="light"
                  active={viewMode === 'sayyer'}
                  className="p-6 sm:p-7 h-full"
                >
                  <div className="space-y-5 h-full flex flex-col justify-between">
                    {/* Card Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="w-10 h-10 rounded-xl bg-[#111216] text-[#FF6B00] flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" />
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-[#111216]">
                          {isRTL ? row.criterionAr : row.criterionEn}
                        </h3>
                      </div>

                      {viewMode === 'sayyer' && (
                        <span className="text-[11px] font-mono font-bold text-[#D95800] whitespace-nowrap shrink-0 pt-1">
                          {isRTL ? tag.ar : tag.en}
                        </span>
                      )}
                    </div>

                    {/* Dynamic Surface Blocks with AnimatePresence */}
                    <div className="space-y-3">
                      <div
                        className={`p-4 rounded-xl transition-colors flex items-start gap-3 ${
                          viewMode === 'sayyer'
                            ? 'bg-[#FF6B00]/14'
                            : 'bg-[#FF6B00]/[0.08]'
                        }`}
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#D95800] shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <span className="text-[11px] font-mono font-bold text-[#D95800] block">
                            {isRTL ? 'مع منصة سيّر' : 'With Sayyer'}
                          </span>
                          <p className="text-sm font-semibold text-[#111216] leading-relaxed">
                            {isRTL ? row.sayyerAr : row.sayyerEn}
                          </p>
                        </div>
                      </div>

                      <AnimatePresence initial={false}>
                        {viewMode === 'both' && (
                          <motion.div
                            key="legacy"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="p-4 rounded-xl bg-zinc-200/60 flex items-start gap-3">
                              <XCircle className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
                              <div className="space-y-0.5">
                                <span className="text-[11px] font-mono text-zinc-500 block">
                                  {isRTL ? 'الطريقة التقليدية' : 'Legacy Approach'}
                                </span>
                                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                                  {isRTL ? row.legacyAr : row.legacyEn}
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </SpotlightGlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
