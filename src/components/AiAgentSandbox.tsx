import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { AI_AGENT_SCENARIOS, SAYYER_DASHBOARD_URL } from '../data/sayyerData';
import { AiPromptScenario } from '../types';
import { SpotlightGlassCard } from './SpotlightGlassCard';
import {
  Mic,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  Volume2,
  ArrowUpRight,
  ArrowUpLeft,
  Sparkles,
  Lock,
} from 'lucide-react';

const CYCLE_DURATION_MS = 5600;

export const AiAgentSandbox: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [simulatedApproval, setSimulatedApproval] = useState<'pending' | 'confirmed'>('pending');

  const ArrowCta = isRTL ? ArrowUpLeft : ArrowUpRight;

  // Hands-free automatic visual cycle through all 3 showcase scenarios
  useEffect(() => {
    setSimulatedApproval('pending');

    let confirmTimer: number | undefined;
    if (AI_AGENT_SCENARIOS[activeIndex]?.requiresConfirmation) {
      confirmTimer = window.setTimeout(() => {
        setSimulatedApproval('confirmed');
      }, 2700);
    }

    const cycleTimer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % AI_AGENT_SCENARIOS.length);
    }, CYCLE_DURATION_MS);

    return () => {
      if (confirmTimer) window.clearTimeout(confirmTimer);
      window.clearTimeout(cycleTimer);
    };
  }, [activeIndex]);

  const activeScenario: AiPromptScenario = AI_AGENT_SCENARIOS[activeIndex] || AI_AGENT_SCENARIOS[0];
  const currentBlocked = activeScenario.isBlocked;
  const currentRequiresConfirm = activeScenario.requiresConfirmation;

  return (
    <section id="ai-agent" className="scroll-mt-16 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6 sm:space-y-8">
        {/* Header Row with Passive Quota Showcase */}
        <motion.div
          initial={{ opacity: 0.01, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-mono tracking-wide text-[#FF6B00]">
              {t('ai.kicker')}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              {t('ai.title')}
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              {t('ai.desc')}
            </p>
          </div>

          {/* Passive Smoked Glass Quota Display */}
          <div className="glass-dark flex items-center gap-4 px-5 py-3.5 rounded-xl border border-white/[0.12] w-fit shrink-0 select-none">
            <div className="space-y-0.5">
              <span className="text-[11px] text-zinc-400 block">{t('ai.quotaLabel')}</span>
              <span dir="ltr" className="text-lg font-bold font-mono tabular-nums text-white">
                <span className="text-[#FF6B00]">250</span> / 250
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-300 border-s border-white/10 ps-4">
              <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-pulse" />
              <span>{isRTL ? 'عرض تلقائي' : 'Auto Demo'}</span>
            </span>
          </div>
        </motion.div>

        {/* Non-Interactive Visual Stage Indicator Strip */}
        <div
          aria-hidden="true"
          className="glass-dark inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl border border-white/[0.1] max-w-full pointer-events-none select-none"
        >
          {AI_AGENT_SCENARIOS.map((scenario, idx) => {
            const active = activeIndex === idx;
            return (
              <div
                key={scenario.id}
                className={`relative px-3 sm:px-3.5 py-2 rounded-lg text-xs font-medium sm:whitespace-nowrap shrink-0 min-h-[38px] inline-flex items-center gap-2 transition-colors ${
                  active ? 'text-black font-semibold' : 'text-zinc-400'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="aiTabActivePill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#FF6B00]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  {scenario.mode === 'voice' && <Mic className="w-3.5 h-3.5" />}
                  {scenario.mode === 'security' && <ShieldAlert className="w-3.5 h-3.5" />}
                  <span>{isRTL ? scenario.tabAr : scenario.tabEn}</span>
                </span>
              </div>
            );
          })}
        </div>

        {/* Visual-Only Hands-Free Smoked-Glass Showcase */}
        <div className="pointer-events-none select-none" aria-label={t('ai.kicker')}>
          <SpotlightGlassCard strong className="border-white/[0.12] overflow-hidden">
            {/* Automatic Cycle Progress Line */}
            <div className="h-[2px] w-full bg-white/[0.06] overflow-hidden">
              <motion.div
                key={`progress-${activeScenario.id}`}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: CYCLE_DURATION_MS / 1000, ease: 'linear' }}
                className="h-full bg-[#FF6B00]"
              />
            </div>

            {/* Top Context Strip */}
            <div className="px-6 py-4 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-xs text-zinc-300">
                <span className="font-semibold text-white">
                  {isRTL ? activeScenario.inputTypeAr : activeScenario.inputTypeEn}
                </span>
                {activeScenario.voiceDuration && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1.5 text-[#FF6B00] font-mono tabular-nums">
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>
                        {t('ai.voiceBadge')} ({activeScenario.voiceDuration})
                      </span>
                    </span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2 text-xs font-mono">
                {currentBlocked ? (
                  <span className="text-red-400 flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4" />
                    <span>{t('ai.blockedStatus')}</span>
                  </span>
                ) : currentRequiresConfirm ? (
                  simulatedApproval === 'confirmed' ? (
                    <span className="text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{t('ai.confirmedStatus')}</span>
                    </span>
                  ) : (
                    <span className="text-[#FF6B00] flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4" />
                      <span>{t('ai.awaitingStatus')}</span>
                    </span>
                  )
                ) : (
                  <span className="text-zinc-200 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#FF6B00]" />
                    <span>{t('ai.safeStatus')}</span>
                  </span>
                )}
              </div>
            </div>

            {/* Main Visual Showcase Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x lg:rtl:divide-x-reverse divide-white/[0.08]">
              {/* Simulated Merchant Request & AI Agent Guardrail Response */}
              <div className="lg:col-span-7 p-6 sm:p-7 space-y-6 flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeScenario.id}
                    initial={{ opacity: 0.01, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-5"
                  >
                    {/* Merchant Sample Message */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-mono text-zinc-400">
                          {isRTL ? 'مثال لرسالة التاجر إلى الوكيل' : 'Sample Merchant Prompt to Sayyer AI'}
                        </span>

                        {activeScenario.mode === 'voice' && (
                          <div className="flex items-end gap-1 h-4" aria-hidden="true">
                            {[0.4, 0.9, 0.65, 1, 0.55, 0.85, 0.7, 0.95, 0.5, 0.8].map((h, i) => (
                              <span
                                key={i}
                                className="w-0.5 rounded-full bg-[#FF6B00] animate-voice-bar"
                                style={{
                                  height: `${Math.round(h * 14)}px`,
                                  animationDelay: `${i * 75}ms`,
                                }}
                              />
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="p-4 rounded-xl bg-black/50 border border-white/[0.08] text-sm text-white leading-relaxed flex items-start gap-3">
                        {activeScenario.mode === 'voice' && (
                          <Mic className="w-4 h-4 text-[#FF6B00] shrink-0 mt-1" />
                        )}
                        <span>{isRTL ? activeScenario.promptAr : activeScenario.promptEn}</span>
                      </div>
                    </div>

                    {/* Agent Response & Simulated Security Gate */}
                    <div className="space-y-2">
                      <span className="text-[11px] font-mono text-zinc-400 block">
                        {isRTL ? 'استجابة وكيل سيّر وحدود الصلاحية' : 'Sayyer Agent Response & Boundary'}
                      </span>
                      <div
                        className={`p-4 rounded-xl border text-sm leading-relaxed space-y-3 transition-colors ${
                          currentBlocked
                            ? 'bg-red-950/35 border-red-500/40 text-red-100'
                            : 'bg-white/[0.04] border-white/[0.1] text-zinc-100'
                        }`}
                      >
                        <p>{isRTL ? activeScenario.agentReplyAr : activeScenario.agentReplyEn}</p>

                        {currentRequiresConfirm && (
                          <AnimatePresence mode="wait">
                            {simulatedApproval === 'pending' ? (
                              <motion.div
                                key="sim-pending"
                                initial={{ opacity: 0.4 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="pt-1 flex items-center gap-2 text-xs text-[#FF6B00] font-medium"
                              >
                                <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-ping" />
                                <span>
                                  {isRTL
                                    ? 'محاكاة: الوكيل ينتظر موافقة التاجر الصريحة قبل التعديل...'
                                    : 'Simulated: Awaiting explicit merchant approval before commit...'}
                                </span>
                              </motion.div>
                            ) : (
                              <motion.div
                                key="sim-confirmed"
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="pt-1 flex items-center gap-2 text-xs text-emerald-400 font-medium"
                              >
                                <CheckCircle2 className="w-4 h-4 shrink-0" />
                                <span>
                                  {isRTL
                                    ? activeScenario.commitSuccessAr
                                    : activeScenario.commitSuccessEn}
                                </span>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Locked Showcase Notice replacing Text Input */}
                <div className="pt-2 border-t border-white/[0.07] flex items-center justify-between gap-3 text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5 text-[#FF6B00] shrink-0" />
                    <span>
                      {isRTL
                        ? 'عرض بصري فقط — التحدث وتجريب الوكيل الحقيقي يتم داخل مساحتك بعد التسجيل.'
                        : 'Visual demonstration only — live AI chat opens inside your workspace after registration.'}
                    </span>
                  </span>
                </div>
              </div>

              {/* Structured Parsing & Guardrail Telemetry Panel */}
              <div className="lg:col-span-5 p-6 sm:p-7 bg-black/35 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-400">
                      {isRTL ? 'نطاق الأمان والصلاحيات' : 'Execution Scope & Security'}
                    </span>
                    <span className="font-mono text-[#FF6B00]">AS2 Guardrail</span>
                  </div>

                  <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                    {activeScenario.parsedFields.map((field, idx) => (
                      <div key={idx} className="py-3.5 flex items-center justify-between gap-4 text-xs">
                        <span className="text-zinc-400">
                          {isRTL ? field.labelAr : field.labelEn}
                        </span>
                        <span
                          dir="ltr"
                          className={`font-mono tabular-nums font-medium ${
                            currentBlocked ? 'text-red-400' : 'text-white'
                          }`}
                        >
                          {field.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-black/50 border border-white/[0.08] text-xs text-zinc-300 leading-relaxed">
                  {isRTL ? activeScenario.guardrailNoteAr : activeScenario.guardrailNoteEn}
                </div>
              </div>
            </div>
          </SpotlightGlassCard>
        </div>

        {/* Dedicated Registration CTA to Unlock & Talk With the Real AI Agent */}
        <SpotlightGlassCard strong className="border-[#FF6B00]/30 p-6 sm:p-7">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#FF6B00]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isRTL ? 'التجربة الفعلية داخل المنصة' : 'Real Agent Inside Your Workspace'}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                {t('ai.liveGateTitle')}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {t('ai.liveGateDesc')}
              </p>
            </div>

            <a
              href={SAYYER_DASHBOARD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto px-5 sm:px-6 py-3.5 rounded-xl bg-[#FF6B00] hover:bg-[#FF8533] text-black font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 text-center whitespace-normal sm:whitespace-nowrap shrink-0 shadow-[0_10px_28px_rgba(255,107,0,0.3)]"
            >
              <span>{t('ai.liveGateCta')}</span>
              <ArrowCta className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </SpotlightGlassCard>
      </div>
    </section>
  );
};
