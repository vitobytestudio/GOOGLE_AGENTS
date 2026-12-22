import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { SpotlightGlassCard } from './SpotlightGlassCard';
import {
  SAYYER_DASHBOARD_URL,
  STUDIO_LOGO_PATH,
  OFFICIAL_PHONE_RAW,
  OFFICIAL_PHONE_DISPLAY,
  OFFICIAL_TEL_HREF,
  OFFICIAL_WA_HREF,
  OFFICIAL_IG_HANDLE,
  OFFICIAL_IG_HREF,
} from '../data/sayyerData';
import {
  Phone,
  MessageSquare,
  Copy,
  Check,
  AlertCircle,
  CheckCircle2,
  ArrowUpRight,
  ArrowUpLeft,
  Instagram,
} from 'lucide-react';

export const TeamContactHub: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const ArrowCta = isRTL ? ArrowUpLeft : ArrowUpRight;
  const [copied, setCopied] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(OFFICIAL_PHONE_RAW);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg(t('contact.form.errorName'));
      return;
    }
    const digitsOnly = phone.replace(/[^0-9]/g, '');
    if (digitsOnly.length < 8) {
      setErrorMsg(t('contact.form.errorPhone'));
      return;
    }
    setErrorMsg(null);
    setSubmitted(true);
  };

  const whatsappPrefillHref = `${OFFICIAL_WA_HREF}?text=${encodeURIComponent(
    isRTL
      ? `مرحباً فريق AS2 في VITO BYTE STUDIO، أنا ${name || 'تاجر مهتم'} (${business || 'تجارة الجملة / المستودعات'})، أرغب في الاستفادة من عرض نهاية السنة لمنصة سيّر حتى 10 جانفي. رقمي: ${phone}`
      : `Hello AS2 Team at VITO BYTE STUDIO, I am ${name || 'a merchant'} (${business || 'Wholesale / Warehouse'}), interested in Sayyer's Year-End Free Dashboard access until Jan 10. Phone: ${phone}`
  )}`;

  return (
    <div className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 space-y-14 sm:space-y-20">
      {/* Year-End Free Dashboard Offer Banner */}
      <motion.section
        initial={{ opacity: 0.01, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <SpotlightGlassCard
          strong
          className="p-5 sm:p-8 lg:p-10 border-[#FF6B00]/45 shadow-[0_30px_90px_-20px_rgba(255,107,0,0.22)]"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-mono tracking-wide text-[#FF6B00]">
                {t('offer.kicker')}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
                {t('offer.title')}
              </h2>
              <p className="text-sm sm:text-base text-zinc-200/85 leading-relaxed">
                {t('offer.desc')}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 w-full lg:w-auto">
              <a
                href={SAYYER_DASHBOARD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 sm:px-6 py-3.5 rounded-xl bg-[#FF6B00] hover:bg-[#FF8533] text-black font-bold text-sm transition-colors inline-flex items-center justify-center gap-2 text-center whitespace-normal sm:whitespace-nowrap shrink-0 shadow-[0_12px_32px_-8px_rgba(255,107,0,0.65)]"
              >
                <span>{t('offer.cta')}</span>
                <ArrowCta className="w-4 h-4 shrink-0" />
              </a>

              <a
                href={OFFICIAL_WA_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl border border-white/15 hover:border-white/30 bg-white/[0.04] text-xs sm:text-sm font-medium text-zinc-100 hover:text-white transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4 text-[#FF6B00]" />
                <span>{t('offer.whatsapp')}</span>
              </a>
            </div>
          </div>
        </SpotlightGlassCard>
      </motion.section>

      {/* Who We Are (VITO BYTE STUDIO · AS2) + Official Contact Channels */}
      <section id="about-contact" className="scroll-mt-24 space-y-12">
        <motion.div
          initial={{ opacity: 0.01, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl space-y-3"
        >
          <p className="text-xs font-mono tracking-wide text-[#FF6B00]">
            {t('about.kicker')}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
            {t('about.title')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left/Start Column: Studio Identity + Official Phone/WhatsApp + Instagram */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            {/* VITO BYTE STUDIO Identity Glass Card with Attached Logo */}
            <SpotlightGlassCard className="p-6 sm:p-7">
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                  <div className="relative shrink-0 w-fit">
                    <div
                      aria-hidden="true"
                      className="absolute -inset-2 rounded-2xl bg-[#FF6B00]/25 blur-xl"
                    />
                    {!logoError ? (
                      <img
                        src={STUDIO_LOGO_PATH}
                        alt="VITO BYTE STUDIO Logo"
                        referrerPolicy="no-referrer"
                        onError={() => setLogoError(true)}
                        className="relative w-16 h-16 rounded-xl object-cover border border-white/20"
                      />
                    ) : (
                      <div className="relative w-16 h-16 rounded-xl bg-[#141418] border border-white/20 flex items-center justify-center text-2xl font-bold text-[#FF6B00]">
                        V
                      </div>
                    )}
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      VITO BYTE STUDIO
                    </h3>
                    <p className="text-xs font-mono text-[#FF6B00]">
                      AS2 Engineering Team · Sayyer Commerce
                    </p>
                  </div>
                </div>

                <p className="text-sm text-zinc-200/85 leading-relaxed">
                  {t('about.story')}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/[0.08] text-xs">
                  <div className="space-y-1">
                    <span className="text-zinc-400 block">{t('about.directorLabel')}</span>
                    <span className="text-white font-semibold block">
                      {t('about.directorName')}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-zinc-400 block">{t('about.teamLabel')}</span>
                    <span className="text-white font-semibold block">
                      {t('about.teamName')}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-zinc-400 block">{t('about.targetLabel')}</span>
                    <span className="text-zinc-200 font-medium block">
                      {t('about.targetValue')}
                    </span>
                  </div>
                </div>
              </div>
            </SpotlightGlassCard>

            {/* Official Contact Glass Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Unified WhatsApp & Call Card */}
              <SpotlightGlassCard className="p-6">
                <div className="flex flex-col justify-between gap-5 h-full">
                  <div className="space-y-1.5">
                    <h4 className="text-base font-bold text-white">
                      {t('contact.whatsappTitle')}
                    </h4>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {t('contact.whatsappSub')}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <a
                      href={OFFICIAL_TEL_HREF}
                      dir="ltr"
                      className="block text-2xl font-bold font-mono tabular-nums text-white hover:text-[#FF6B00] transition-colors"
                    >
                      {OFFICIAL_PHONE_DISPLAY}
                    </a>

                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={OFFICIAL_WA_HREF}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-lg bg-[#FF6B00] hover:bg-[#FF8533] text-black font-semibold text-xs transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 min-h-[38px]"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{t('contact.whatsapp')}</span>
                      </a>

                      <a
                        href={OFFICIAL_TEL_HREF}
                        className="px-3 py-2 rounded-lg border border-white/15 hover:border-white/30 bg-white/[0.04] text-xs font-medium text-zinc-100 hover:text-white transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 min-h-[38px]"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#FF6B00]" />
                        <span>{t('contact.call')}</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopy}
                        className="px-2.5 py-2 rounded-lg border border-white/15 hover:border-white/30 bg-white/[0.04] text-xs text-zinc-300 hover:text-white transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 min-h-[38px]"
                        aria-label={t('contact.copy')}
                      >
                        {copied ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copied ? t('contact.copied') : t('contact.copy')}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </SpotlightGlassCard>

              {/* Official Instagram Card */}
              <SpotlightGlassCard className="p-6">
                <div className="flex flex-col justify-between gap-5 h-full">
                  <div className="space-y-1.5">
                    <h4 className="text-base font-bold text-white">
                      {t('contact.igTitle')}
                    </h4>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {t('contact.igSub')}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <a
                      href={OFFICIAL_IG_HREF}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="block text-lg sm:text-xl font-bold font-mono text-white hover:text-[#FF6B00] transition-colors break-all sm:break-normal"
                    >
                      {OFFICIAL_IG_HANDLE}
                    </a>

                    <a
                      href={OFFICIAL_IG_HREF}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-lg border border-white/15 hover:border-[#FF6B00] bg-white/[0.04] text-xs font-semibold text-white hover:text-[#FF6B00] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 min-h-[38px] w-fit"
                    >
                      <Instagram className="w-3.5 h-3.5 text-[#FF6B00]" />
                      <span>{t('contact.visitIg')}</span>
                      <ArrowCta className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </SpotlightGlassCard>
            </div>
          </div>

          {/* Right/End Column: Direct WhatsApp Inquiry Composer */}
          <SpotlightGlassCard className="lg:col-span-5 p-5 sm:p-7">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0.01 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5 h-full flex flex-col justify-between"
                  noValidate
                >
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white">{t('contact.form.title')}</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {t('contact.form.desc')}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="sayyer-name"
                        className="block text-xs font-medium text-zinc-300 mb-1.5"
                      >
                        {t('contact.form.name')}
                      </label>
                      <input
                        id="sayyer-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t('contact.form.namePh')}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-black/55 border border-white/15 focus:border-[#FF6B00] text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="sayyer-business"
                        className="block text-xs font-medium text-zinc-300 mb-1.5"
                      >
                        {t('contact.form.business')}
                      </label>
                      <input
                        id="sayyer-business"
                        type="text"
                        value={business}
                        onChange={(e) => setBusiness(e.target.value)}
                        placeholder={t('contact.form.businessPh')}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-black/55 border border-white/15 focus:border-[#FF6B00] text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="sayyer-phone"
                        className="block text-xs font-medium text-zinc-300 mb-1.5"
                      >
                        {t('contact.form.phone')}
                      </label>
                      <input
                        id="sayyer-phone"
                        type="tel"
                        dir="ltr"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t('contact.form.phonePh')}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-black/55 border border-white/15 focus:border-[#FF6B00] text-sm font-mono tabular-nums text-white placeholder-zinc-600 focus:outline-none transition-colors"
                      />
                    </div>

                    {errorMsg && (
                      <div className="flex items-center gap-2 text-xs text-red-400">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{errorMsg}</span>
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 rounded-lg bg-[#FF6B00] hover:bg-[#FF8533] text-black font-semibold text-sm transition-colors shadow-[0_10px_28px_-8px_rgba(255,107,0,0.6)]"
                  >
                    {t('contact.form.submit')}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col justify-between gap-6 py-2"
                >
                  <div className="space-y-3">
                    <CheckCircle2 className="w-8 h-8 text-[#FF6B00]" />
                    <h3 className="text-xl font-bold text-white">
                      {t('contact.form.successTitle')}
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {t('contact.form.successDesc')}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-black/55 border border-white/[0.1] space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-zinc-500">{t('contact.form.name')}</span>
                      <span className="text-white font-medium">{name}</span>
                    </div>
                    {business && (
                      <div className="flex justify-between">
                        <span className="text-zinc-500">{t('contact.form.business')}</span>
                        <span className="text-white font-medium">{business}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-zinc-500">{t('contact.form.phone')}</span>
                      <span
                        dir="ltr"
                        className="text-[#FF6B00] font-mono tabular-nums font-semibold"
                      >
                        {phone}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <a
                      href={whatsappPrefillHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-4 rounded-lg bg-[#FF6B00] hover:bg-[#FF8533] text-black font-semibold text-xs text-center transition-colors inline-flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>
                        {t('contact.whatsapp')} · {OFFICIAL_PHONE_RAW}
                      </span>
                    </a>

                    <div className="flex gap-3">
                      <a
                        href={SAYYER_DASHBOARD_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2.5 px-3 rounded-lg border border-white/15 hover:border-[#FF6B00] text-xs text-white text-center transition-colors inline-flex items-center justify-center gap-1"
                      >
                        <span>{t('nav.cta')}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setBusiness('');
                          setPhone('');
                        }}
                        className="py-2.5 px-4 rounded-lg border border-white/15 hover:border-white/30 text-xs text-zinc-300 hover:text-white transition-colors"
                      >
                        {t('contact.form.reset')}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </SpotlightGlassCard>
        </div>
      </section>
    </div>
  );
};
