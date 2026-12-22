import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CommerceNodeFocus } from '../types';
import { SAYYER_DASHBOARD_URL, OFFICIAL_PHONE_RAW } from '../data/sayyerData';
import { Search, ArrowRight, Phone, Globe, Box, ArrowUpRight, Copy } from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onFocusNode: (node: CommerceNodeFocus) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onFocusNode,
}) => {
  const { lang, setLang, t } = useLanguage();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      id: 'dashboard',
      label: t('offer.cta'),
      icon: ArrowUpRight,
      run: () => {
        window.open(SAYYER_DASHBOARD_URL, '_blank', 'noopener,noreferrer');
      },
    },
    {
      id: 'modules',
      label: t('nav.modules'),
      icon: Box,
      run: () => {
        document.getElementById('modules')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'ai-agent',
      label: t('nav.ai'),
      icon: ArrowRight,
      run: () => {
        document.getElementById('ai-agent')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'why',
      label: t('nav.why'),
      icon: ArrowRight,
      run: () => {
        document.getElementById('why-sayyer')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'about',
      label: t('nav.about'),
      icon: Phone,
      run: () => {
        document.getElementById('about-contact')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'copy-phone',
      label: `${t('contact.copy')} · ${OFFICIAL_PHONE_RAW}`,
      icon: Copy,
      run: () => {
        navigator.clipboard.writeText(OFFICIAL_PHONE_RAW);
      },
    },
    {
      id: 'focus-ai',
      label: `${t('three.title')} — ${t('three.node.ai_agent')}`,
      icon: Box,
      run: () => {
        onFocusNode('ai_agent');
        document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'lang',
      label: lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية (Reem Kufi)',
      icon: Globe,
      run: () => {
        setLang(lang === 'ar' ? 'en' : 'ar');
      },
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/65 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl glass-dark-strong border border-white/20 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3.5 border-b border-white/[0.08] flex items-center gap-3">
          <Search className="w-4 h-4 text-zinc-500 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('cmd.placeholder')}
            className="flex-1 bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
          />
          <span className="text-[11px] font-mono text-zinc-500 shrink-0">
            {t('cmd.esc')}
          </span>
        </div>

        <div className="p-2 max-h-72 overflow-y-auto">
          {filtered.length > 0 ? (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    item.run();
                    onClose();
                    setQuery('');
                  }}
                  className="w-full px-3.5 py-2.5 rounded-lg text-start text-sm text-zinc-200 hover:bg-white/[0.06] hover:text-[#FF6B00] transition-colors flex items-center justify-between gap-3"
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-zinc-500" />
                    <span>{item.label}</span>
                  </span>
                </button>
              );
            })
          ) : (
            <div className="py-8 text-center text-xs text-zinc-500">
              {t('cmd.noResults')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
