import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { X, Download, Server, Terminal, Shield, Check, Copy } from 'lucide-react';
import confetti from 'canvas-confetti';

interface LocalExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectName: string;
}

export const LocalExportModal: React.FC<LocalExportModalProps> = ({
  isOpen,
  onClose,
  projectName,
}) => {
  const { t } = useLanguage();
  const [copiedCmd, setCopiedCmd] = useState<boolean>(false);
  const [downloading, setDownloading] = useState<boolean>(false);

  if (!isOpen) return null;

  const terminalCommand = `git clone https://github.com/vitobytestudio/vito-agent-studio.git\ncd vito-agent-studio\nchmod +x run-local.sh\n./run-local.sh`;

  const handleCopyCmd = () => {
    navigator.clipboard.writeText(terminalCommand);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  const handleDownloadZip = () => {
    setDownloading(true);
    // Bundle the local package manifest and starter scripts
    const packageInfo = {
      name: 'vito-byte-studio-local-edition',
      version: '1.0.0',
      description: 'Self-hosted multi-agent AI coding studio with Docker & OpenCode integration',
      scripts: {
        start: 'docker compose up -d',
        stop: 'docker compose down',
        logs: 'docker compose logs -f',
      },
      environment: {
        OPENCODE_MODEL: 'deepseek-coder:7b',
        OLLAMA_ENDPOINT: 'http://localhost:11434',
        MULTI_TENANT_ENABLED: 'true',
      },
    };

    const blob = new Blob([JSON.stringify(packageInfo, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `vito-byte-studio-self-hosted.json`;
    link.click();
    URL.revokeObjectURL(url);

    confetti({ particleCount: 60, spread: 80, origin: { y: 0.6 } });
    setTimeout(() => {
      setDownloading(false);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-xl bg-[#0F0F14] border border-white/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Top Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-2">
            <Server className="w-5 h-5 text-[#FF6B00]" />
            <h3 className="text-lg font-bold text-white tracking-tight">{t('export.title')}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5">
          <p className="text-sm text-white/70 leading-relaxed font-sans">{t('export.desc')}</p>

          {/* Feature List */}
          <div className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-mono text-white/80">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00]"></span>
              <span>{t('export.feature1')}</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-white/80">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>{t('export.feature2')}</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-white/80">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00D2FF]"></span>
              <span>{t('export.feature3')}</span>
            </div>
          </div>

          {/* Terminal Command Box */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-mono text-white/50">{t('export.command')}</span>
              <button
                onClick={handleCopyCmd}
                className="text-[11px] font-mono text-[#FF8533] hover:text-[#FF6B00] flex items-center gap-1 transition-colors"
              >
                {copiedCmd ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedCmd ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <div className="p-3.5 rounded-xl bg-black border border-white/10 font-mono text-xs text-white/90 overflow-x-auto">
              <pre className="text-emerald-400">{terminalCommand}</pre>
            </div>
          </div>

          {/* Download Action */}
          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-mono text-white transition-colors"
            >
              Close
            </button>
            <button
              onClick={handleDownloadZip}
              disabled={downloading}
              className="px-5 py-2.5 rounded-xl bg-[#FF6B00] hover:bg-[#FF8533] text-black font-bold text-xs font-mono transition-all flex items-center gap-2 shadow-lg active:scale-95"
            >
              <Download className="w-4 h-4 text-black" />
              <span>{downloading ? 'Preparing Bundle...' : t('export.download')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
