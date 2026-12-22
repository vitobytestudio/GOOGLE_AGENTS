import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { COMMERCE_MODULES } from '../data/sayyerData';
import { CommerceNodeFocus } from '../types';
import { SpotlightGlassCard } from './SpotlightGlassCard';
import { ArrowUpRight, Wifi, WifiOff, Mic, Package, BarChart3, ShieldCheck } from 'lucide-react';

interface CommerceBentoProps {
  activeFocus: CommerceNodeFocus;
  onSelectFocus: (focus: CommerceNodeFocus) => void;
}

const DAILY_BARS = [42, 68, 55, 84, 72, 95];
const MONTHLY_BARS = [58, 64, 79, 75, 88, 98];

const STOCK_ITEMS = [
  { id: 'oil', labelAr: 'زيت 5ل · جملة', labelEn: 'Oil 5L · Bulk', qty: '420 ctn', pct: 84 },
  { id: 'sugar', labelAr: 'سكر 25كغ', labelEn: 'Sugar 25kg', qty: '190 bag', pct: 58 },
  { id: 'bev', labelAr: 'مشروبات غازية', labelEn: 'Beverages', qty: '640 box', pct: 92 },
];

const MODULE_ICONS: Record<string, React.FC<{ className?: string }>> = {
  inventory: Package,
  analytics: BarChart3,
  offline_cloud: Wifi,
  ai_agent: ShieldCheck,
};

export const CommerceBento: React.FC<CommerceBentoProps> = ({
  activeFocus,
  onSelectFocus,
}) => {
  const { t, isRTL } = useLanguage();
  const [chartPeriod, setChartPeriod] = useState<'daily' | 'monthly'>('monthly');
  const [simOffline, setSimOffline] = useState<boolean>(false);
  const [selectedStockIdx, setSelectedStockIdx] = useState<number>(0);

  const activeBars = chartPeriod === 'daily' ? DAILY_BARS : MONTHLY_BARS;

  return (
    <section
      id="modules"
      className="scroll-mt-16 relative py-16 sm:py-24 lg:py-28 bg-[#F4F5F8] text-[#111216] overflow-hidden"
    >
      {/* Soft Warm Ambient Wash (Comfortable on Eyes, Zero Harsh White Glare) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 w-[620px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.1)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-[520px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(15,23,42,0.04)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-12">
        <motion.div
          initial={{ opacity: 0.01, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl space-y-3"
        >
          <p className="text-xs font-mono tracking-wide text-[#D95800] font-semibold">
            {t('modules.kicker')}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#111216] text-balance">
            {t('modules.title')}
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            {t('modules.desc')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
          {COMMERCE_MODULES.map((mod, index) => {
            const isSelected = activeFocus === mod.id;
            const colSpan = mod.spanWide ? 'lg:col-span-7' : 'lg:col-span-5';
            const Icon = MODULE_ICONS[mod.id] || Package;

            return (
              <motion.div
                key={mod.id}
                className={colSpan}
                initial={{ opacity: 0.01, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <SpotlightGlassCard
                  tone="light"
                  asButton
                  active={isSelected}
                  onClick={() => onSelectFocus(mod.id)}
                  className="h-full p-5 sm:p-6 lg:p-8 group"
                >
                  <div className="flex flex-col justify-between gap-6 h-full">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="w-9 h-9 rounded-xl bg-[#FF6B00]/10 text-[#D95800] flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" />
                          </span>
                          <span className="text-xs font-mono text-zinc-400 font-semibold">
                            {mod.number}
                          </span>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[#D95800] transition-colors" />
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-[#111216] tracking-tight">
                        {isRTL ? mod.titleAr : mod.titleEn}
                      </h3>

                      <p className="text-sm text-zinc-600 leading-relaxed">
                        {isRTL ? mod.summaryAr : mod.summaryEn}
                      </p>
                    </div>

                    {/* Soft Recessed Visual Widgets (Zero Harsh Borders) */}
                    {mod.id === 'inventory' && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="p-4 rounded-xl bg-[#F4F5F8] space-y-3"
                      >
                        <div className="flex flex-wrap gap-1.5">
                          {STOCK_ITEMS.map((item, idx) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setSelectedStockIdx(idx)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                                selectedStockIdx === idx
                                  ? 'bg-[#FF6B00] text-black font-semibold shadow-sm'
                                  : 'bg-white text-zinc-700 hover:text-black'
                              }`}
                            >
                              {isRTL ? item.labelAr : item.labelEn}
                            </button>
                          ))}
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs font-mono">
                            <span className="text-zinc-500">
                              {isRTL ? 'الرصيد المتوفر بالمستودع' : 'Available Stock'}
                            </span>
                            <span dir="ltr" className="text-[#D95800] font-bold tabular-nums">
                              {STOCK_ITEMS[selectedStockIdx].qty}
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-zinc-200/80 overflow-hidden">
                            <motion.div
                              className="h-full bg-[#FF6B00] rounded-full"
                              initial={false}
                              animate={{ width: `${STOCK_ITEMS[selectedStockIdx].pct}%` }}
                              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {mod.id === 'analytics' && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="p-4 rounded-xl bg-[#F4F5F8] space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs text-zinc-600 font-mono font-medium">
                            {chartPeriod === 'daily'
                              ? isRTL
                                ? 'مقارنة الأيام'
                                : 'Daily Pace'
                              : isRTL
                                ? 'نمو شهري +18.4%'
                                : 'Monthly +18.4%'}
                          </span>
                          <div className="flex items-center gap-1 p-0.5 rounded-lg bg-white">
                            <button
                              type="button"
                              onClick={() => setChartPeriod('daily')}
                              className={`px-2.5 py-1 rounded-md text-[11px] transition-colors ${
                                chartPeriod === 'daily'
                                  ? 'bg-[#FF6B00] text-black font-semibold'
                                  : 'text-zinc-600 hover:text-black'
                              }`}
                            >
                              {isRTL ? 'يومي' : 'Daily'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setChartPeriod('monthly')}
                              className={`px-2.5 py-1 rounded-md text-[11px] transition-colors ${
                                chartPeriod === 'monthly'
                                  ? 'bg-[#FF6B00] text-black font-semibold'
                                  : 'text-zinc-600 hover:text-black'
                              }`}
                            >
                              {isRTL ? 'شهري' : 'Monthly'}
                            </button>
                          </div>
                        </div>
                        <div className="h-14 flex items-end gap-2 pt-1">
                          {activeBars.map((val, i) => (
                            <motion.div
                              key={i}
                              className="flex-1 rounded-t-md bg-gradient-to-t from-[#FF6B00]/65 to-[#FF6B00]"
                              initial={false}
                              animate={{ height: `${val}%` }}
                              transition={{
                                duration: 0.35,
                                delay: i * 0.03,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {mod.id === 'offline_cloud' && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="p-4 rounded-xl bg-[#F4F5F8] flex flex-wrap items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-2.5 text-xs">
                          {simOffline ? (
                            <WifiOff className="w-4 h-4 text-[#D95800] shrink-0" />
                          ) : (
                            <Wifi className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                          <span className="text-[#111216] font-semibold">
                            {simOffline
                              ? isRTL
                                ? 'حفظ محلي مستمر · 72 ساعة'
                                : 'Local Vault Active · 72h'
                              : isRTL
                                ? 'متزامن سحابياً عن بُعد'
                                : 'Cloud Synced Live'}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSimOffline(!simOffline)}
                          className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#FF6B00] hover:text-black text-xs font-semibold text-[#111216] transition-colors whitespace-nowrap shrink-0 shadow-xs"
                        >
                          {simOffline
                            ? isRTL
                              ? 'إعادة الشبكة'
                              : 'Reconnect'
                            : isRTL
                              ? 'جرّب انقطاع النت'
                              : 'Test Offline'}
                        </button>
                      </div>
                    )}

                    {mod.id === 'ai_agent' && (
                      <div
                        onClick={(e) => {
                          e.stopPropagation();
                          document.getElementById('ai-agent')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="p-4 rounded-xl bg-[#F4F5F8] flex items-center justify-between gap-4 hover:bg-[#FF6B00]/10 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 text-xs text-[#111216] font-semibold">
                          <Mic className="w-4 h-4 text-[#D95800] shrink-0" />
                          <span>
                            {isRTL ? 'موجة أوامر صوتية بلهجتك' : 'Dialect Voice Command Engine'}
                          </span>
                        </div>

                        <div className="flex items-end gap-1 h-5 shrink-0" aria-hidden="true">
                          {[0.5, 0.9, 0.6, 1, 0.7, 0.85, 0.45, 0.95, 0.65].map((h, i) => (
                            <span
                              key={i}
                              className="w-1 rounded-full bg-[#FF6B00] animate-voice-bar"
                              style={{
                                height: `${Math.round(h * 18)}px`,
                                animationDelay: `${i * 95}ms`,
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="pt-2 flex items-baseline justify-between gap-4">
                      <span className="text-xs text-zinc-500">
                        {isRTL ? mod.metricLabelAr : mod.metricLabelEn}
                      </span>
                      <span
                        dir="ltr"
                        className="text-xl font-bold font-mono tabular-nums text-[#111216]"
                      >
                        {mod.metricValue}
                      </span>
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
