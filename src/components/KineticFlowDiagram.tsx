import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { SpotlightGlassCard } from './SpotlightGlassCard';
import { CommerceNodeFocus } from '../types';
import {
  Package,
  HardDrive,
  Cloud,
  Mic,
  BarChart3,
  ShieldCheck,
  WifiOff,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

interface KineticFlowDiagramProps {
  activeFocus: CommerceNodeFocus;
  onSelectFocus: (focus: CommerceNodeFocus) => void;
}

type FlowMode = 'cloud' | 'offline' | 'voice';

export const KineticFlowDiagram: React.FC<KineticFlowDiagramProps> = ({
  activeFocus,
  onSelectFocus,
}) => {
  const { isRTL } = useLanguage();
  const [flowMode, setFlowMode] = useState<FlowMode>('cloud');
  const [voiceApproved, setVoiceApproved] = useState<boolean>(false);

  const modes: Array<{ id: FlowMode; labelAr: string; labelEn: string }> = [
    { id: 'cloud', labelAr: 'عمل سحابي متصل', labelEn: 'Live Cloud Sync' },
    { id: 'offline', labelAr: 'انقطاع نت · 3 أيام محلي', labelEn: '72h Offline Mode' },
    { id: 'voice', labelAr: 'أمر صوتي ذكي', labelEn: 'Voice AI Flow' },
  ];

  const handleModeChange = (m: FlowMode) => {
    setFlowMode(m);
    setVoiceApproved(false);
    if (m === 'offline') onSelectFocus('offline_cloud');
    else if (m === 'voice') onSelectFocus('ai_agent');
    else onSelectFocus('overview');
  };

  const nodes: Array<{
    id: CommerceNodeFocus;
    icon: React.FC<{ className?: string }>;
    titleAr: string;
    titleEn: string;
    subAr: string;
    subEn: string;
    badge: string;
  }> = [
    {
      id: 'inventory',
      icon: Package,
      titleAr: 'المستودع والمخزون والفواتير',
      titleEn: 'Warehouse, Stock & Invoices',
      subAr: 'مبيعات · مشتريات · جرد لحظي',
      subEn: 'Sales · Purchases · Live SKU count',
      badge: 'POS + Depot',
    },
    {
      id: 'offline_cloud',
      icon: flowMode === 'offline' ? HardDrive : Cloud,
      titleAr: flowMode === 'offline' ? 'الخزينة المحلية (3 أيام دون نت)' : 'المزامنة السحابية الآمنة',
      titleEn: flowMode === 'offline' ? '72h Local Offline Vault' : 'Remote Cloud Sync',
      subAr:
        flowMode === 'offline'
          ? 'تعمل الفواتير محلياً وتنتظر عودة الشبكة'
          : 'متابعة عن بُعد مع نسخة محلية احتياطية',
      subEn:
        flowMode === 'offline'
          ? 'Zero interruption · queued locally'
          : 'Remote owner access + 72h fallback',
      badge: flowMode === 'offline' ? '72h Local' : 'Cloud + 72h',
    },
    {
      id: 'ai_agent',
      icon: Mic,
      titleAr: 'وكيل الذكاء الصوتي الآمن',
      titleEn: 'Guardrailed Voice AI',
      subAr: 'يفهم لهجتك · معزول عن الحساسة',
      subEn: 'Dialect fluent · Sensitive data isolated',
      badge: '250 / Day',
    },
    {
      id: 'analytics',
      icon: BarChart3,
      titleAr: 'التحليلات والمقارنات',
      titleEn: 'Daily & Monthly Analytics',
      subAr: 'مقارنة يومية وشهرية فورية',
      subEn: 'Day-vs-day & month-vs-month',
      badge: '+18.4%',
    },
  ];

  return (
    <SpotlightGlassCard strong className="p-4 sm:p-6 lg:p-7 border-white/[0.14]">
      <div className="space-y-5 sm:space-y-6">
        {/* Top Interactive Mode Switcher */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
          <div className="space-y-0.5">
            <span className="text-[11px] font-mono text-[#FF6B00] block">
              {isRTL ? 'مخطط تدفق البيانات الحي' : 'Live Architecture Flow'}
            </span>
            <h3 className="text-sm sm:text-base font-bold text-white">
              {isRTL
                ? 'كيف تتصل تجارتك بالمستودع والسحابة والوكيل الصوتي'
                : 'How Warehouse, 3-Day Vault, Cloud & Voice AI Connect'}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-black/50 border border-white/[0.1] w-full sm:w-fit">
            {modes.map((m) => {
              const active = flowMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleModeChange(m.id)}
                  className={`relative flex-1 sm:flex-initial text-center px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active ? 'text-black font-semibold' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="flowModePill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#FF6B00]"
                    />
                  )}
                  <span className="relative z-10">{isRTL ? m.labelAr : m.labelEn}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Kinetic Flow Topology Canvas */}
        <div className="relative py-2">
          {/* Animated SVG Connector Lines (Desktop 2x2 Grid Overlay) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 220"
            className="hidden sm:block pointer-events-none absolute inset-0 w-full h-full z-0"
            preserveAspectRatio="none"
          >
            {/* Horizontal flow: Inventory <-> Offline/Cloud */}
            <path
              d="M 180 56 L 420 56"
              stroke={flowMode === 'offline' ? 'rgba(255,107,0,0.65)' : 'rgba(255,255,255,0.16)'}
              strokeWidth="2"
              strokeDasharray="6 6"
              fill="none"
            />
            {/* Vertical flow: Offline/Cloud -> Analytics */}
            <path
              d="M 455 84 L 455 142"
              stroke={flowMode === 'offline' ? 'rgba(255,255,255,0.08)' : 'rgba(255,107,0,0.55)'}
              strokeWidth="2"
              strokeDasharray="6 6"
              fill="none"
            />
            {/* Voice AI -> Inventory Approval Path */}
            <path
              d="M 145 142 L 145 84"
              stroke={
                flowMode === 'voice' || voiceApproved
                  ? 'rgba(255,107,0,0.85)'
                  : 'rgba(255,255,255,0.14)'
              }
              strokeWidth="2"
              strokeDasharray="5 5"
              fill="none"
            />
            {/* Horizontal bottom link: AI <-> Analytics */}
            <path
              d="M 180 168 L 420 168"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
              strokeDasharray="5 5"
              fill="none"
            />

            {/* Animated Signal Packets */}
            <motion.circle
              r="4.5"
              fill="#FF6B00"
              animate={{
                cx: flowMode === 'offline' ? [190, 410] : [190, 410, 190],
                cy: [56, 56, 56],
              }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            {flowMode !== 'offline' && (
              <motion.circle
                r="4"
                fill="#FFFFFF"
                animate={{ cy: [88, 140], cx: [455, 455] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
            {(flowMode === 'voice' || flowMode === 'cloud') && (
              <motion.circle
                r="4.5"
                fill="#FF6B00"
                animate={{ cy: [140, 88], cx: [145, 145] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
          </svg>

          {/* 4 Interactive Architecture Nodes */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {nodes.map((node) => {
              const Icon = node.icon;
              const isFocused = activeFocus === node.id;
              const isHighlighted =
                isFocused ||
                (flowMode === 'offline' && (node.id === 'offline_cloud' || node.id === 'inventory')) ||
                (flowMode === 'voice' && (node.id === 'ai_agent' || node.id === 'inventory'));

              return (
                <motion.button
                  key={node.id}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => onSelectFocus(node.id)}
                  className={`text-start p-4 rounded-xl border transition-all duration-200 flex flex-col justify-between gap-3 ${
                    isHighlighted
                      ? 'bg-[#171419]/90 border-[#FF6B00]/75 shadow-[0_10px_30px_-10px_rgba(255,107,0,0.35)]'
                      : 'bg-black/55 border-white/[0.1] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`w-9 h-9 rounded-lg flex items-center justify-center border ${
                        isHighlighted
                          ? 'bg-[#FF6B00] text-black border-[#FF6B00]'
                          : 'bg-white/[0.05] text-[#FF6B00] border-white/10'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>

                    <span
                      dir="ltr"
                      className="text-[11px] font-mono tabular-nums text-zinc-300"
                    >
                      {node.badge}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-sm font-bold text-white">
                      {isRTL ? node.titleAr : node.titleEn}
                    </div>
                    <div className="text-xs text-zinc-400">
                      {isRTL ? node.subAr : node.subEn}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Live Status & Interactive Action Footer Inside Flow Diagram */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${flowMode}-${voiceApproved}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="p-4 rounded-xl bg-black/55 border border-white/[0.1] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            {flowMode === 'offline' ? (
              <>
                <div className="flex items-center gap-2.5 text-xs text-zinc-200">
                  <WifiOff className="w-4 h-4 text-[#FF6B00] shrink-0" />
                  <span>
                    {isRTL
                      ? 'وضع انقطاع الشبكة نشط: المستودع يحفظ الفواتير محلياً حتى 3 أيام دون أي توقف.'
                      : 'Network cut simulated: Warehouse saves invoices locally for up to 3 days seamlessly.'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleModeChange('cloud')}
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0"
                >
                  {isRTL ? 'مزامنة سحابية الآن' : 'Sync Cloud Now'}
                </button>
              </>
            ) : flowMode === 'voice' ? (
              <>
                <div className="flex items-center gap-2.5 text-xs text-zinc-200">
                  {voiceApproved ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <ShieldCheck className="w-4 h-4 text-[#FF6B00] shrink-0" />
                  )}
                  <span>
                    {voiceApproved
                      ? isRTL
                        ? 'تم التأكيد الصريح! سُجلت حركة المخزون مع بقاء البيانات الحساسة معزولة.'
                        : 'Explicitly confirmed! Stock entry logged while sensitive data remains isolated.'
                      : isRTL
                        ? 'أمر صوتي جاهز: «سجّل دخول 50 كرتون» — ينتظر تأكيدك الصريح قبل التسجيل.'
                        : 'Voice draft ready: "Log 50 incoming cartons" — awaiting explicit confirmation.'}
                  </span>
                </div>
                {!voiceApproved && (
                  <button
                    type="button"
                    onClick={() => setVoiceApproved(true)}
                    className="px-3.5 py-1.5 rounded-lg bg-[#FF6B00] hover:bg-[#FF8533] text-black font-semibold text-xs transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
                  >
                    <span>{isRTL ? 'تأكيد صريح' : 'Confirm'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </>
            ) : (
              <>
                <div className="flex items-center gap-2.5 text-xs text-zinc-200">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    {isRTL
                      ? 'ربط متكامل: المستودع + حفظ محلي 3 أيام + مزامنة سحابية + 250 رسالة AI يومياً.'
                      : 'Unified live flow: Warehouse + 3-Day local vault + cloud remote sync + 250 daily AI messages.'}
                  </span>
                </div>
                <a
                  href="#ai-agent"
                  className="text-xs font-semibold text-[#FF6B00] hover:underline whitespace-nowrap shrink-0"
                >
                  {isRTL ? 'اختبر الوكيل الذكي ←' : 'Test AI Sandbox →'}
                </a>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </SpotlightGlassCard>
  );
};
