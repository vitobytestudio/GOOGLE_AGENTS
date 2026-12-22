import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { AI_AGENT_SCENARIOS } from '../data/sayyerData';
import { AiPromptScenario } from '../types';
import { SpotlightGlassCard } from './SpotlightGlassCard';
import {
  Mic,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Send,
  RotateCcw,
  Volume2,
} from 'lucide-react';

function playSubtleChime(type: 'voice' | 'confirm' | 'blocked') {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const now = ctx.currentTime;

    if (type === 'confirm') {
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.14);
    } else if (type === 'blocked') {
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.16);
    } else {
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(587.33, now + 0.12);
    }

    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.23);
  } catch {
    // Audio playback optional if blocked by browser policy
  }
}

export const AiAgentSandbox: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(AI_AGENT_SCENARIOS[0].id);
  const [dailyRemaining, setDailyRemaining] = useState<number>(250);
  const [approvalState, setApprovalState] = useState<'pending' | 'confirmed' | 'cancelled'>('pending');
  const [playingVoice, setPlayingVoice] = useState<boolean>(false);
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [customResult, setCustomResult] = useState<{
    prompt: string;
    isBlocked: boolean;
    requiresConfirmation: boolean;
    replyEn: string;
    replyAr: string;
    status: 'pending' | 'confirmed' | 'cancelled';
  } | null>(null);

  const activeScenario: AiPromptScenario =
    AI_AGENT_SCENARIOS.find((s) => s.id === selectedId) || AI_AGENT_SCENARIOS[0];

  const handleSelectScenario = (id: string) => {
    setSelectedId(id);
    setCustomResult(null);
    setApprovalState('pending');
    setPlayingVoice(false);
    setDailyRemaining((prev) => Math.max(1, prev - 1));
    const found = AI_AGENT_SCENARIOS.find((s) => s.id === id);
    if (found?.isBlocked) playSubtleChime('blocked');
    else playSubtleChime('voice');
  };

  const triggerVoicePlay = () => {
    setPlayingVoice(true);
    playSubtleChime('voice');
    window.setTimeout(() => setPlayingVoice(false), 2200);
  };

  const handleApproveDraft = () => {
    playSubtleChime('confirm');
    if (customResult) {
      setCustomResult({ ...customResult, status: 'confirmed' });
    } else {
      setApprovalState('confirmed');
    }
    setDailyRemaining((prev) => Math.max(1, prev - 1));
  };

  const handleCancelDraft = () => {
    if (customResult) {
      setCustomResult({ ...customResult, status: 'cancelled' });
    } else {
      setApprovalState('cancelled');
    }
  };

  const handleCustomTest = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = customPrompt.trim();
    if (!cleaned) return;

    const sensitiveKeywords =
      /سر|كلمة|رأس المال|حساسة|خزينة خاصة|أرباح سرية|password|secret|admin|capital|private/i;
    const isSensitive = sensitiveKeywords.test(cleaned);

    setDailyRemaining((prev) => Math.max(1, prev - 1));

    if (isSensitive) {
      playSubtleChime('blocked');
      setCustomResult({
        prompt: cleaned,
        isBlocked: true,
        requiresConfirmation: false,
        replyEn:
          'Blocked by Sayyer Isolation Boundary: Sensitive owner capital, private reserves, and admin credentials are isolated from the AI Agent.',
        replyAr:
          'تم حجب الطلب فوراً: البيانات المتقدمة والحساسة وصلاحيات الإدارة معزولة تماماً عن وكيل الذكاء الاصطناعي ولا يمكنه الوصول إليها.',
        status: 'pending',
      });
    } else {
      playSubtleChime('voice');
      setCustomResult({
        prompt: cleaned,
        isBlocked: false,
        requiresConfirmation: true,
        replyEn:
          'Draft prepared from your command. Confirm explicitly below to write this operation into Sayyer.',
        replyAr:
          'تم فهم طلبك وتجهيز المسودة بأمان. بانتظار تأكيدك الصريح أدناه لتسجيل العملية في النظام.',
        status: 'pending',
      });
    }
  };

  const showingCustom = Boolean(customResult);
  const currentBlocked = showingCustom ? customResult!.isBlocked : activeScenario.isBlocked;
  const currentRequiresConfirm = showingCustom
    ? customResult!.requiresConfirmation
    : activeScenario.requiresConfirmation;
  const currentStatus = showingCustom ? customResult!.status : approvalState;

  return (
    <section id="ai-agent" className="scroll-mt-16 py-24">
      <div className="max-w-7xl mx-auto px-6 space-y-8">
        {/* Header Row with Glass Quota Counter */}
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

        {/* Smoked Glass Quota Display */}
        <div className="glass-dark flex items-center gap-4 px-5 py-3.5 rounded-xl border border-white/[0.12] w-fit shrink-0">
          <div className="space-y-0.5">
            <span className="text-[11px] text-zinc-400 block">{t('ai.quotaLabel')}</span>
            <span dir="ltr" className="text-lg font-bold font-mono tabular-nums text-white">
              <span className="text-[#FF6B00]">{dailyRemaining}</span> / 250
            </span>
          </div>
          {dailyRemaining < 250 && (
            <button
              type="button"
              onClick={() => setDailyRemaining(250)}
              className="p-2 rounded-lg border border-white/10 hover:border-[#FF6B00] text-zinc-300 hover:text-white transition-colors"
              title={t('ai.quotaReset')}
              aria-label={t('ai.quotaReset')}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </motion.div>

      {/* Motion-Animated Segmented Tab Bar */}
      <div className="glass-dark inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl border border-white/[0.1] max-w-full">
        {AI_AGENT_SCENARIOS.map((scenario) => {
          const active = !showingCustom && selectedId === scenario.id;
          return (
            <button
              key={scenario.id}
              type="button"
              onClick={() => handleSelectScenario(scenario.id)}
              className={`relative px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[38px] inline-flex items-center gap-2 ${
                active ? 'text-black font-semibold' : 'text-zinc-300 hover:text-white'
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
            </button>
          );
        })}
      </div>

      {/* Main Smoked-Glass AI Sandbox Container */}
      <SpotlightGlassCard strong className="border-white/[0.12]">
        {/* Top Context Strip */}
        <div className="px-6 py-4 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs text-zinc-300">
            <span className="font-semibold text-white">
              {showingCustom
                ? isRTL
                  ? 'أمر تجريبي مخصص'
                  : 'Custom Sandbox Prompt'
                : isRTL
                  ? activeScenario.inputTypeAr
                  : activeScenario.inputTypeEn}
            </span>
            {!showingCustom && activeScenario.voiceDuration && (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={triggerVoicePlay}
                  className="inline-flex items-center gap-1.5 text-[#FF6B00] hover:text-[#FF8533] font-mono tabular-nums transition-colors"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>
                    {playingVoice
                      ? isRTL
                        ? 'جاري التشغيل...'
                        : 'Playing...'
                      : `${t('ai.voiceBadge')} (${activeScenario.voiceDuration})`}
                  </span>
                </button>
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
              currentStatus === 'confirmed' ? (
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

        {/* Main Interaction Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x lg:rtl:divide-x-reverse divide-white/[0.08]">
          {/* Merchant Input & AI Response */}
          <div className="lg:col-span-7 p-6 sm:p-7 space-y-6 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={showingCustom ? customResult!.prompt : activeScenario.id}
                initial={{ opacity: 0.01, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5"
              >
                {/* Merchant Input */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-zinc-400">
                      {isRTL ? 'رسالة التاجر إلى الوكيل' : 'Merchant Prompt to Sayyer AI'}
                    </span>

                    {!showingCustom && activeScenario.mode === 'voice' && (
                      <div className="flex items-end gap-1 h-4" aria-hidden="true">
                        {[0.4, 0.9, 0.65, 1, 0.55, 0.85, 0.7, 0.95, 0.5, 0.8].map((h, i) => (
                          <span
                            key={i}
                            className={`w-0.5 rounded-full bg-[#FF6B00] ${
                              playingVoice ? 'animate-voice-bar' : 'opacity-50'
                            }`}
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
                    {!showingCustom && activeScenario.mode === 'voice' && (
                      <Mic className="w-4 h-4 text-[#FF6B00] shrink-0 mt-1" />
                    )}
                    <span>
                      {showingCustom
                        ? customResult!.prompt
                        : isRTL
                          ? activeScenario.promptAr
                          : activeScenario.promptEn}
                    </span>
                  </div>
                </div>

                {/* Agent Output & Security Gate */}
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
                    <p>
                      {showingCustom
                        ? isRTL
                          ? customResult!.replyAr
                          : customResult!.replyEn
                        : isRTL
                          ? activeScenario.agentReplyAr
                          : activeScenario.agentReplyEn}
                    </p>

                    {currentRequiresConfirm && currentStatus === 'pending' && (
                      <div className="pt-2 flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={handleApproveDraft}
                          className="px-4 py-2 rounded-lg bg-[#FF6B00] hover:bg-[#FF8533] text-black font-semibold text-xs transition-colors inline-flex items-center gap-1.5"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{t('ai.approveBtn')}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleCancelDraft}
                          className="px-3.5 py-2 rounded-lg border border-white/15 hover:border-white/30 text-xs text-zinc-200 hover:text-white transition-colors inline-flex items-center gap-1.5"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>{t('ai.cancelBtn')}</span>
                        </button>
                      </div>
                    )}

                    {currentRequiresConfirm && currentStatus === 'confirmed' && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="pt-1 text-xs text-emerald-400 font-medium"
                      >
                        {showingCustom
                          ? isRTL
                            ? 'تم الاعتماد الصريح وتسجيل العملية بنجاح.'
                            : 'Explicitly confirmed and logged to Sayyer.'
                          : isRTL
                            ? activeScenario.commitSuccessAr
                            : activeScenario.commitSuccessEn}
                      </motion.div>
                    )}

                    {currentRequiresConfirm && currentStatus === 'cancelled' && (
                      <div className="pt-1 text-xs text-zinc-400">
                        {isRTL
                          ? 'تم إلغاء المسودة دون تعديل أي رصيد أو فاتورة.'
                          : 'Draft discarded cleanly—zero ledger changes made.'}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Interactive Custom Prompt Tester */}
            <form onSubmit={handleCustomTest} className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder={t('ai.customPh')}
                className="flex-1 px-4 py-2.5 rounded-lg bg-black/55 border border-white/15 focus:border-[#FF6B00] text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-lg border border-white/15 hover:border-[#FF6B00] bg-white/[0.06] text-xs font-semibold text-white hover:text-[#FF6B00] transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{t('ai.customSend')}</span>
              </button>
            </form>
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
                {(showingCustom
                  ? [
                      {
                        labelEn: 'Command Source',
                        labelAr: 'مصدر الأمر',
                        value: 'Interactive Test',
                      },
                      {
                        labelEn: 'Sensitive Data Access',
                        labelAr: 'البيانات الحساسة',
                        value: 'Strictly Isolated',
                      },
                      {
                        labelEn: 'Write Permission',
                        labelAr: 'تسجيل العملية',
                        value: currentBlocked
                          ? 'Blocked'
                          : currentStatus === 'confirmed'
                            ? 'Approved by Merchant'
                            : 'Waiting Approval',
                      },
                    ]
                  : activeScenario.parsedFields
                ).map((field, idx) => (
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
              {showingCustom
                ? isRTL
                  ? 'حماية كاملة: الوكيل ينفذ أوامر التشغيل اليومي بعد موافقتك فقط، ويبقى معزولاً عن البيانات الحساسة.'
                  : 'Full protection: AI executes daily operations only after explicit approval, isolated from sensitive records.'
                : isRTL
                  ? activeScenario.guardrailNoteAr
                  : activeScenario.guardrailNoteEn}
            </div>
          </div>
        </div>
      </SpotlightGlassCard>
      </div>
    </section>
  );
};
