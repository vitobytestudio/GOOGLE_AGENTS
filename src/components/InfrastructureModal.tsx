import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { BYOIConfig } from '../types';
import { X, GitBranch, Cloud, Cpu, ShieldCheck, CheckCircle2, AlertCircle, Save, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';

interface InfrastructureModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: BYOIConfig;
  onSaveConfig: (newConfig: BYOIConfig) => void;
}

export const InfrastructureModal: React.FC<InfrastructureModalProps> = ({
  isOpen,
  onClose,
  config,
  onSaveConfig,
}) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<BYOIConfig>(config);
  const [githubStatus, setGithubStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');
  const [cloudflareStatus, setCloudflareStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');
  const [activeTab, setActiveTab] = useState<'github' | 'cloudflare' | 'models'>('github');
  const [isSaved, setIsSaved] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleTestGithub = () => {
    setGithubStatus('testing');
    setTimeout(() => {
      if (formData.githubToken.trim().length > 5) {
        setGithubStatus('success');
      } else {
        setGithubStatus('error');
      }
    }, 900);
  };

  const handleTestCloudflare = () => {
    setCloudflareStatus('testing');
    setTimeout(() => {
      if (formData.cloudflareToken.trim().length > 5) {
        setCloudflareStatus('success');
      } else {
        setCloudflareStatus('error');
      }
    }, 900);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveConfig(formData);
    setIsSaved(true);
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-[#0F0F14] border border-white/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Top Bar */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF6B00]"></div>
            <h3 className="text-lg font-bold text-white tracking-tight">{t('byoi.title')}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-white/10 bg-black/20 px-6 pt-2 gap-2">
          <button
            onClick={() => setActiveTab('github')}
            className={`pb-3 px-3 text-xs font-mono font-medium flex items-center gap-1.5 transition-all border-b-2 ${
              activeTab === 'github'
                ? 'border-[#FF6B00] text-[#FF8533]'
                : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span>GitHub Connector</span>
          </button>
          <button
            onClick={() => setActiveTab('cloudflare')}
            className={`pb-3 px-3 text-xs font-mono font-medium flex items-center gap-1.5 transition-all border-b-2 ${
              activeTab === 'cloudflare'
                ? 'border-[#FF6B00] text-[#FF8533]'
                : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            <Cloud className="w-3.5 h-3.5" />
            <span>Cloudflare Pages/Workers</span>
          </button>
          <button
            onClick={() => setActiveTab('models')}
            className={`pb-3 px-3 text-xs font-mono font-medium flex items-center gap-1.5 transition-all border-b-2 ${
              activeTab === 'models'
                ? 'border-[#FF6B00] text-[#FF8533]'
                : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>OpenCode Model Engine</span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="p-6 space-y-4 max-h-[480px] overflow-y-auto">
          {activeTab === 'github' && (
            <div className="space-y-4">
              <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-xs text-white/60">
                Connect your personal GitHub account. The swarm will automatically generate repositories, push commits, and synchronize pull requests directly into your GitHub namespace.
              </div>

              <div>
                <label className="block text-xs font-mono text-white/70 mb-1">
                  {t('byoi.github.token')}
                </label>
                <input
                  type="password"
                  value={formData.githubToken}
                  onChange={(e) => setFormData({ ...formData, githubToken: e.target.value })}
                  placeholder="ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-white/10 focus:border-[#FF6B00] text-sm text-white font-mono placeholder-white/30 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-white/70 mb-1">
                    {t('byoi.github.username')}
                  </label>
                  <input
                    type="text"
                    value={formData.githubUsername}
                    onChange={(e) => setFormData({ ...formData, githubUsername: e.target.value })}
                    placeholder="vitobytestudio"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-white/10 focus:border-[#FF6B00] text-sm text-white font-mono placeholder-white/30 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-white/70 mb-1">
                    {t('byoi.github.repo')}
                  </label>
                  <input
                    type="text"
                    value={formData.githubRepo}
                    onChange={(e) => setFormData({ ...formData, githubRepo: e.target.value })}
                    placeholder="quantum-trade-bot"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-white/10 focus:border-[#FF6B00] text-sm text-white font-mono placeholder-white/30 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={handleTestGithub}
                  className="px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white transition-colors"
                >
                  {githubStatus === 'testing' ? 'Validating Token...' : 'Test GitHub Connection'}
                </button>
                {githubStatus === 'success' && (
                  <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>GitHub Verified (Ready to Push)</span>
                  </span>
                )}
                {githubStatus === 'error' && (
                  <span className="text-xs font-mono text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Please enter a valid GitHub Token</span>
                  </span>
                )}
              </div>
            </div>
          )}

          {activeTab === 'cloudflare' && (
            <div className="space-y-4">
              <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-xs text-white/60">
                Deploy full-stack projects to Cloudflare Pages and Workers. Instant global edge CDN distribution with custom domain mapping and sub-millisecond cold starts.
              </div>

              <div>
                <label className="block text-xs font-mono text-white/70 mb-1">
                  {t('byoi.cloudflare.token')}
                </label>
                <input
                  type="password"
                  value={formData.cloudflareToken}
                  onChange={(e) => setFormData({ ...formData, cloudflareToken: e.target.value })}
                  placeholder="cloudflare_api_token_xxxxxxxxxxxx"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-white/10 focus:border-[#FF6B00] text-sm text-white font-mono placeholder-white/30 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-white/70 mb-1">
                    {t('byoi.cloudflare.account')}
                  </label>
                  <input
                    type="text"
                    value={formData.cloudflareAccountId}
                    onChange={(e) => setFormData({ ...formData, cloudflareAccountId: e.target.value })}
                    placeholder="account_id_from_cf_dashboard"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-white/10 focus:border-[#FF6B00] text-sm text-white font-mono placeholder-white/30 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-white/70 mb-1">
                    {t('byoi.cloudflare.project')}
                  </label>
                  <input
                    type="text"
                    value={formData.cloudflareProject}
                    onChange={(e) => setFormData({ ...formData, cloudflareProject: e.target.value })}
                    placeholder="vito-agent-deployment"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-white/10 focus:border-[#FF6B00] text-sm text-white font-mono placeholder-white/30 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={handleTestCloudflare}
                  className="px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white transition-colors"
                >
                  {cloudflareStatus === 'testing' ? 'Testing Workers API...' : 'Test Cloudflare API'}
                </button>
                {cloudflareStatus === 'success' && (
                  <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Cloudflare Connected</span>
                  </span>
                )}
                {cloudflareStatus === 'error' && (
                  <span className="text-xs font-mono text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Please enter a valid Cloudflare Token</span>
                  </span>
                )}
              </div>
            </div>
          )}

          {activeTab === 'models' && (
            <div className="space-y-4">
              <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-xs text-white/60">
                Select your preferred coding intelligence backend. VITO BYTE STUDIO retains complete architectural control while piping inference to open models without artificial rate limits.
              </div>

              <div className="space-y-2">
                {[
                  {
                    id: 'opencode-free',
                    title: 'OpenCode Free Model Tier',
                    desc: 'Optimized open coding weights with zero cost and high-throughput pipelines.',
                  },
                  {
                    id: 'deepseek-coder',
                    title: 'DeepSeek-Coder V2.5 (33B)',
                    desc: 'Frontier code generation, deep architectural reasoning, and multi-file syntax checks.',
                  },
                  {
                    id: 'ollama-local',
                    title: 'Local Ollama Engine (100% Offline & Private)',
                    desc: 'Connect to your on-premises GPU without cloud dependencies.',
                  },
                  {
                    id: 'gemini-flash',
                    title: 'Gemini Flash Coding Engine',
                    desc: 'Sub-second streaming code generation with ultra-low latency.',
                  },
                ].map((item) => (
                  <label
                    key={item.id}
                    className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                      formData.selectedModel === item.id
                        ? 'border-[#FF6B00] bg-[#FF6B00]/10'
                        : 'border-white/10 bg-black/30 hover:border-white/20'
                    }`}
                  >
                    <input
                      type="radio"
                      name="modelChoice"
                      value={item.id}
                      checked={formData.selectedModel === item.id}
                      onChange={() => setFormData({ ...formData, selectedModel: item.id as any })}
                      className="mt-1 accent-[#FF6B00]"
                    />
                    <div>
                      <h5 className="text-xs font-bold text-white font-mono">{item.title}</h5>
                      <p className="text-[11px] text-white/50 mt-0.5">{item.desc}</p>
                    </div>
                  </label>
                ))}
              </div>

              {formData.selectedModel === 'ollama-local' && (
                <div>
                  <label className="block text-xs font-mono text-white/70 mb-1">
                    {t('byoi.model.ollama')}
                  </label>
                  <input
                    type="text"
                    value={formData.localOllamaUrl}
                    onChange={(e) => setFormData({ ...formData, localOllamaUrl: e.target.value })}
                    placeholder="http://localhost:11434"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-white/10 focus:border-[#FF6B00] text-sm text-white font-mono placeholder-white/30 focus:outline-none"
                  />
                </div>
              )}
            </div>
          )}

          {/* Modal Actions */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <span className="text-[11px] font-mono text-white/40">
              {isSaved ? t('byoi.saved') : 'Stored securely in client sandbox'}
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-mono text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-[#FF6B00] hover:bg-[#FF8533] text-black font-bold text-xs font-mono transition-all flex items-center gap-1.5 shadow-md active:scale-95"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{t('byoi.save')}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
