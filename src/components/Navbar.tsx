import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Globe, GitBranch, Cloud, Layers, Plus, Server } from 'lucide-react';

interface NavbarProps {
  onOpenByoi: () => void;
  onOpenExport: () => void;
  onNewProject: () => void;
  activeSection: 'warroom' | 'code' | 'nexus';
  setActiveSection: (sec: 'warroom' | 'code' | 'nexus') => void;
  activeWorkspaceName: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenByoi,
  onOpenExport,
  onNewProject,
  activeSection,
  setActiveSection,
  activeWorkspaceName,
}) => {
  const { lang, setLang, t, isRTL } = useLanguage();

  return (
    <header className="sticky top-0 z-40 w-full bg-[#08080A]/90 backdrop-blur-md border-b border-white/10 px-6 py-3.5 flex items-center justify-between gap-8">
      {/* Zone 1: Brand Wordmark (Single text element with orange dot) */}
      <div className="flex items-center gap-3 shrink-0">
        <a
          href="/"
          className="text-lg font-extrabold tracking-tight text-white hover:text-[#FF8533] transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B00] shadow-[0_0_12px_#FF6B00]"></span>
          <span>{t('brand.name')}</span>
        </a>
        <span className="hidden sm:inline-block text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/50">
          STUDIO v2.5
        </span>
      </div>

      {/* Zone 2: 4 Single-line Navigation Links */}
      <nav className="hidden lg:flex items-center gap-6 text-xs font-mono font-medium text-white/60">
        <button
          onClick={() => setActiveSection('nexus')}
          className={`hover:text-white transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 ${
            activeSection === 'nexus' ? 'text-[#FF8533] border-[#FF6B00]' : 'border-transparent'
          }`}
        >
          {t('nav.threeD')}
        </button>

        <button
          onClick={() => setActiveSection('warroom')}
          className={`hover:text-white transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 ${
            activeSection === 'warroom' ? 'text-[#FF8533] border-[#FF6B00]' : 'border-transparent'
          }`}
        >
          {t('nav.warRoom')}
        </button>

        <button
          onClick={() => setActiveSection('code')}
          className={`hover:text-white transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 ${
            activeSection === 'code' ? 'text-[#FF8533] border-[#FF6B00]' : 'border-transparent'
          }`}
        >
          {t('nav.codeStudio')}
        </button>

        <button
          onClick={onOpenByoi}
          className="hover:text-white transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 text-white/70"
        >
          <Cloud className="w-3.5 h-3.5 text-[#FF6B00]" />
          <span>{t('nav.byoi')}</span>
        </button>

        <button
          onClick={onOpenExport}
          className="hover:text-white transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 text-white/70"
        >
          <Server className="w-3.5 h-3.5 text-emerald-400" />
          <span>{t('nav.export')}</span>
        </button>
      </nav>

      {/* Zone 3: Primary Action & Utilities Lockup */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Language Switcher */}
        <button
          onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
          className="px-2.5 py-1.5 rounded-lg bg-black/60 hover:bg-white/10 border border-white/10 text-xs font-mono text-white/80 hover:text-white transition-colors flex items-center gap-1.5"
          title="Switch Language / تبديل اللغة"
        >
          <Globe className="w-3.5 h-3.5 text-[#FF6B00]" />
          <span>{lang === 'en' ? 'العربية' : 'English'}</span>
        </button>

        {/* New Build CTA */}
        <button
          onClick={onNewProject}
          className="px-3.5 py-1.5 rounded-lg bg-[#FF6B00] hover:bg-[#FF8533] text-black font-bold text-xs font-mono transition-all flex items-center gap-1.5 shadow-md active:scale-95 whitespace-nowrap shrink-0"
        >
          <Plus className="w-3.5 h-3.5 stroke-[3]" />
          <span>{t('nav.newProject')}</span>
        </button>
      </div>
    </header>
  );
};
