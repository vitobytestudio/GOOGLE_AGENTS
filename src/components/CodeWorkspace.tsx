import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ProjectFile } from '../types';
import { FileCode, Folder, Copy, Check, Download, Play, RefreshCw, GitBranch, Cloud, ExternalLink, Code2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CodeWorkspaceProps {
  files: ProjectFile[];
  onPushGithub: () => void;
  onDeployCloudflare: () => void;
  githubUrl?: string;
  cloudflareUrl?: string;
  projectName: string;
}

export const CodeWorkspace: React.FC<CodeWorkspaceProps> = ({
  files,
  onPushGithub,
  onDeployCloudflare,
  githubUrl,
  cloudflareUrl,
  projectName,
}) => {
  const { t } = useLanguage();
  const [selectedFilePath, setSelectedFilePath] = useState<string>(files[0]?.path || '');
  const [copied, setCopied] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'code' | 'preview'>('code');
  const [previewKey, setPreviewKey] = useState<number>(0);

  const selectedFile = files.find((f) => f.path === selectedFilePath) || files[0];

  const handleCopy = () => {
    if (!selectedFile) return;
    navigator.clipboard.writeText(selectedFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadFile = () => {
    if (!selectedFile) return;
    const blob = new Blob([selectedFile.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = selectedFile.name;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#0D0D11] border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col gap-6">
      {/* Workspace Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h3 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <Code2 className="w-5 h-5 text-[#FF6B00]" />
            <span>{t('code.title')}</span>
          </h3>
          <p className="text-xs text-white/50 font-mono mt-0.5">
            PROJECT: {projectName} · {files.length} SYNTHESIZED ARTIFACTS
          </p>
        </div>

        {/* View Switcher (Code vs Interactive Preview) */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-black/60 border border-white/10 rounded-lg">
            <button
              onClick={() => setViewMode('code')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all flex items-center gap-1.5 ${
                viewMode === 'code' ? 'bg-[#FF6B00] text-black font-semibold shadow-sm' : 'text-white/60 hover:text-white'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>Source Code</span>
            </button>
            <button
              onClick={() => setViewMode('preview')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all flex items-center gap-1.5 ${
                viewMode === 'preview' ? 'bg-[#FF6B00] text-black font-semibold shadow-sm' : 'text-white/60 hover:text-white'
              }`}
            >
              <Play className="w-3.5 h-3.5" />
              <span>{t('code.preview')}</span>
            </button>
          </div>

          {/* Direct Deployment Action Buttons */}
          <button
            onClick={() => {
              onPushGithub();
              confetti({ particleCount: 30, spread: 60, origin: { y: 0.8 } });
            }}
            className="px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono font-medium text-white transition-all flex items-center gap-1.5 shrink-0"
            title="Push to GitHub repository"
          >
            <GitBranch className="w-3.5 h-3.5 text-white/70" />
            <span className="hidden md:inline">{t('code.pushGithub')}</span>
          </button>

          <button
            onClick={() => {
              onDeployCloudflare();
              confetti({ particleCount: 50, spread: 70, origin: { y: 0.8 } });
            }}
            className="px-3.5 py-2 rounded-lg bg-[#FF6B00] hover:bg-[#FF8533] text-xs font-mono font-bold text-black transition-all flex items-center gap-1.5 shrink-0 shadow-md"
            title="Deploy to Cloudflare Pages/Workers"
          >
            <Cloud className="w-3.5 h-3.5 text-black" />
            <span>{t('code.deployCloudflare')}</span>
          </button>
        </div>
      </div>

      {/* Main Work Area */}
      {viewMode === 'code' ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 min-h-[460px]">
          {/* File Explorer Tree (Col 4) */}
          <div className="md:col-span-4 bg-black/50 border border-white/10 rounded-xl p-4 flex flex-col gap-3">
            <span className="text-xs font-mono text-white/40 uppercase tracking-wider flex items-center gap-1.5">
              <Folder className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span>{t('code.files')}</span>
            </span>

            <div className="space-y-1 overflow-y-auto max-h-[420px]">
              {files.map((file) => {
                const isActive = file.path === selectedFile?.path;
                return (
                  <button
                    key={file.path}
                    onClick={() => setSelectedFilePath(file.path)}
                    className={`w-full px-3 py-2 rounded-lg text-left text-xs font-mono transition-all flex items-center gap-2 ${
                      isActive
                        ? 'bg-[#FF6B00]/15 text-[#FF8533] border border-[#FF6B00]/40 font-semibold'
                        : 'text-white/60 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <FileCode className={`w-3.5 h-3.5 ${isActive ? 'text-[#FF6B00]' : 'text-white/40'}`} />
                    <span className="truncate">{file.path}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Code Viewer Panel (Col 8) */}
          <div className="md:col-span-8 bg-black/70 border border-white/10 rounded-xl overflow-hidden flex flex-col">
            {/* File Path & Utilities */}
            <div className="h-11 px-4 border-b border-white/10 bg-black/40 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono text-white/70">
                <span className="text-[#FF6B00] font-semibold">{selectedFile?.path}</span>
                <span className="text-white/20">·</span>
                <span className="text-white/40 uppercase">{selectedFile?.language}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-[11px] font-mono text-white/70 hover:text-white transition-colors flex items-center gap-1"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? t('code.copied') : t('code.copy')}</span>
                </button>
                <button
                  onClick={handleDownloadFile}
                  className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-[11px] font-mono text-white/70 hover:text-white transition-colors flex items-center gap-1"
                  title="Download file"
                >
                  <Download className="w-3 h-3" />
                  <span>{t('code.downloadFile')}</span>
                </button>
              </div>
            </div>

            {/* Code Content with Line Numbers */}
            <div className="flex-1 p-4 overflow-x-auto overflow-y-auto max-h-[400px] font-mono text-xs leading-relaxed text-white/90">
              <pre className="flex gap-4">
                <code className="text-white/25 select-none text-right">
                  {selectedFile?.content.split('\n').map((_, idx) => (
                    <div key={idx}>{idx + 1}</div>
                  ))}
                </code>
                <code className="text-white/90 flex-1 whitespace-pre">{selectedFile?.content}</code>
              </pre>
            </div>
          </div>
        </div>
      ) : (
        /* Live Sandbox Interactive Preview Runner */
        <div className="flex flex-col gap-3">
          <div className="h-10 px-4 bg-black/80 border border-white/10 rounded-lg flex items-center justify-between text-xs font-mono">
            <div className="flex items-center gap-2 text-white/60">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>SANDBOX INSTANCE RUNNING</span>
              <span className="text-white/30">|</span>
              <span className="text-white/80">http://localhost:3000/preview</span>
            </div>
            <button
              onClick={() => setPreviewKey((k) => k + 1)}
              className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center gap-1.5"
            >
              <RefreshCw className="w-3 h-3" />
              <span>{t('code.refresh')}</span>
            </button>
          </div>

          {/* Interactive Simulated Preview Frame */}
          <div
            key={previewKey}
            className="w-full min-h-[460px] bg-[#08080A] border border-white/10 rounded-xl overflow-hidden shadow-inner p-6 flex flex-col gap-6"
          >
            {/* Simulated Live Application UI */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#FF6B00] flex items-center justify-center font-bold text-black text-sm">
                  QT
                </div>
                <div>
                  <h4 className="text-base font-bold text-white tracking-tight">QuantumTrade Live</h4>
                  <span className="text-[11px] font-mono text-emerald-400">● REALTIME ORACLE ACTIVE</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-mono text-white/40 block">BTC/USDT</span>
                <span className="text-xl font-bold font-mono text-[#FF6B00]">$94,280.45</span>
              </div>
            </div>

            {/* Interactive Sandbox Candlestick Visualizer */}
            <div className="h-44 bg-black/60 border border-white/5 rounded-lg p-4 flex flex-col justify-between">
              <div className="flex justify-between text-xs font-mono text-white/40">
                <span>ORDERBOOK DEPTH: $15.4M</span>
                <span className="text-emerald-400">+4.82% (24H)</span>
              </div>
              <div className="flex items-end justify-between gap-1 h-28 px-2">
                {[60, 45, 80, 70, 95, 85, 110, 105, 130, 120, 145, 135, 155, 140, 160].map((h, i) => (
                  <div
                    key={i}
                    style={{ height: `${h * 0.6}px` }}
                    className={`flex-1 rounded-sm transition-all duration-300 ${
                      i % 2 === 0 ? 'bg-[#FF6B00]' : 'bg-emerald-400'
                    } hover:brightness-150`}
                  />
                ))}
              </div>
              <div className="flex justify-between text-[11px] font-mono text-white/30">
                <span>EDGE ENGINE: CLOUDFLARE WORKER</span>
                <span>STATE: DEPLOYED</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-lg bg-white/5 border border-white/5 text-xs font-mono">
                <span className="text-white/40 block">PING LATENCY</span>
                <span className="text-white font-bold text-sm">1.4ms</span>
              </div>
              <div className="p-3 rounded-lg bg-white/5 border border-white/5 text-xs font-mono">
                <span className="text-white/40 block">AUTOMATED TRADES</span>
                <span className="text-[#FF8533] font-bold text-sm">1,489</span>
              </div>
              <div className="p-3 rounded-lg bg-white/5 border border-white/5 text-xs font-mono">
                <span className="text-white/40 block">SECURITY STATUS</span>
                <span className="text-emerald-400 font-bold text-sm">HARDENED</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
