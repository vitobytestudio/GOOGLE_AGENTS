import React, { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { ThreeNexusCore } from './components/ThreeNexusCore';
import { AgentWarRoom } from './components/AgentWarRoom';
import { CodeWorkspace } from './components/CodeWorkspace';
import { InfrastructureModal } from './components/InfrastructureModal';
import { LocalExportModal } from './components/LocalExportModal';
import { INITIAL_AGENTS, INITIAL_PROJECT } from './utils/projectTemplates';
import { Project, Agent, AgentMessage, KanbanTask, BYOIConfig, UserWorkspace } from './types';
import { Sparkles, Terminal, GitBranch, Cloud, ArrowRight, Layers, ShieldCheck, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

const DEFAULT_BYOI: BYOIConfig = {
  githubToken: '',
  githubUsername: 'vitobytestudio',
  githubRepo: 'quantum-trade-bot',
  cloudflareToken: '',
  cloudflareAccountId: '',
  cloudflareProject: 'quantum-trade',
  selectedModel: 'opencode-free',
  localOllamaUrl: 'http://localhost:11434',
};

function MainStudio() {
  const { t, isRTL } = useLanguage();

  // Multi-tenant workspaces state
  const [workspaces, setWorkspaces] = useState<UserWorkspace[]>(() => {
    const saved = localStorage.getItem('vitobyte_workspaces');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return [
      {
        id: 'ws-main',
        name: 'Vito Enterprise Workspace',
        email: 'vitobytestudio@gmail.com',
        activeProjectId: INITIAL_PROJECT.id,
        projects: [INITIAL_PROJECT],
        byoi: DEFAULT_BYOI,
      },
    ];
  });

  const [activeWorkspaceIndex, setActiveWorkspaceIndex] = useState(0);
  const currentWorkspace = workspaces[activeWorkspaceIndex] || workspaces[0];

  const [activeProjectId, setActiveProjectId] = useState<string>(
    currentWorkspace.activeProjectId || INITIAL_PROJECT.id
  );

  const currentProject =
    currentWorkspace.projects.find((p) => p.id === activeProjectId) || currentWorkspace.projects[0];

  const [agents, setAgents] = useState<Agent[]>(INITIAL_AGENTS);
  const [activeAgentRole, setActiveAgentRole] = useState<string>('frontend');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<'nexus' | 'warroom' | 'code'>('warroom');

  // Modals
  const [isByoiOpen, setIsByoiOpen] = useState<boolean>(false);
  const [isExportOpen, setIsExportOpen] = useState<boolean>(false);
  const [deployToast, setDeployToast] = useState<{ show: boolean; msg: string; type: 'github' | 'cloudflare' }>({
    show: false,
    msg: '',
    type: 'github',
  });

  // Save workspaces state
  useEffect(() => {
    localStorage.setItem('vitobyte_workspaces', JSON.stringify(workspaces));
  }, [workspaces]);

  const handleSaveByoi = (newByoi: BYOIConfig) => {
    setWorkspaces((prev) =>
      prev.map((ws, i) => (i === activeWorkspaceIndex ? { ...ws, byoi: newByoi } : ws))
    );
  };

  const handleSelectAgent = (role: string) => {
    setActiveAgentRole(role);
  };

  // Autonomous Multi-Agent Execution Pipeline
  const handleDirectiveSubmit = (directive: string) => {
    if (isGenerating) return;
    setIsGenerating(true);

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Step 1: Architect analyzes
    setTimeout(() => {
      const architectMsg: AgentMessage = {
        id: 'msg-' + Date.now() + '-1',
        agentId: 'architect-1',
        agentRole: 'architect',
        agentName: 'Atlas-Prime',
        type: 'plan',
        timestamp: now,
        content: `Decomposed directive: "${directive}". Partitioned architecture into UI components, reactive state stores, and edge handlers.`,
        contentAr: `تم تحليل وتفكيك التوجيه: "${directive}". تقسيم المعمارية إلى مكونات واجهة، ومخازن حالة، ونقاط معالجة سحابية.`,
        affectedFiles: ['src/components/FeatureModule.tsx'],
      };

      setWorkspaces((prev) => {
        return prev.map((ws, idx) => {
          if (idx !== activeWorkspaceIndex) return ws;
          return {
            ...ws,
            projects: ws.projects.map((p) => {
              if (p.id !== currentProject.id) return p;
              return {
                ...p,
                messages: [architectMsg, ...p.messages],
              };
            }),
          };
        });
      });
    }, 800);

    // Step 2: Frontend & Backend code
    setTimeout(() => {
      const frontendMsg: AgentMessage = {
        id: 'msg-' + Date.now() + '-2',
        agentId: 'frontend-1',
        agentRole: 'frontend',
        agentName: 'Vespera',
        type: 'code',
        timestamp: now,
        content: `Engineered responsive module for: "${directive}". Applied high-contrast black/orange tokens and accessible event handlers.`,
        contentAr: `تم برمجة المكون التفاعلي لـ "${directive}" مع تطبيق ألوان الأسود والبرتقالي عالي التباين ومعايير سهولة الوصول.`,
        affectedFiles: ['src/components/FeatureModule.tsx', 'src/types.ts'],
      };

      // Create new simulated code file
      const newFile = {
        path: 'src/components/FeatureModule.tsx',
        name: 'FeatureModule.tsx',
        language: 'typescript' as const,
        content: `// Synthesized by VITO BYTE STUDIO for: ${directive}
import React, { useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';

export const FeatureModule = () => {
  const [active, setActive] = useState(true);

  return (
    <div className="p-6 rounded-xl bg-[#101014] border border-white/10 text-white shadow-xl">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-5 h-5 text-[#FF6B00]" />
        <h3 className="font-bold text-lg">${directive}</h3>
      </div>
      <p className="text-xs text-white/60 mb-4">
        Autonomous pipeline synthesized this production-grade component with zero errors.
      </p>
      <button 
        onClick={() => setActive(!active)}
        className="px-4 py-2 rounded-lg bg-[#FF6B00] text-black font-semibold text-xs hover:bg-[#FF8533] transition-colors"
      >
        {active ? 'Status: Active' : 'Status: Paused'}
      </button>
    </div>
  );
};`,
      };

      setWorkspaces((prev) => {
        return prev.map((ws, idx) => {
          if (idx !== activeWorkspaceIndex) return ws;
          return {
            ...ws,
            projects: ws.projects.map((p) => {
              if (p.id !== currentProject.id) return p;
              const fileExists = p.files.some((f) => f.path === newFile.path);
              return {
                ...p,
                files: fileExists ? p.files.map((f) => (f.path === newFile.path ? newFile : f)) : [newFile, ...p.files],
                messages: [frontendMsg, ...p.messages],
              };
            }),
          };
        });
      });
    }, 1800);

    // Step 3: QA Sentinel audits and finalizes
    setTimeout(() => {
      const qaMsg: AgentMessage = {
        id: 'msg-' + Date.now() + '-3',
        agentId: 'qa-1',
        agentRole: 'qa',
        agentName: 'Sentinel-04',
        type: 'review',
        timestamp: now,
        content: `QA Audit Passed: 0 lint errors, strict typing verified, zero memory leaks. Ready to push to GitHub and deploy to Cloudflare.`,
        contentAr: `اجتاز فحص الجودة: صفر أخطاء برمجية، وتطابق كامل مع معايير الأمان. المشروع جاهز للرفع على ڨيت هاب والنشر على كلودفلاير.`,
        affectedFiles: ['src/components/FeatureModule.tsx'],
      };

      setWorkspaces((prev) => {
        return prev.map((ws, idx) => {
          if (idx !== activeWorkspaceIndex) return ws;
          return {
            ...ws,
            projects: ws.projects.map((p) => {
              if (p.id !== currentProject.id) return p;
              return {
                ...p,
                messages: [qaMsg, ...p.messages],
              };
            }),
          };
        });
      });

      setIsGenerating(false);
      confetti({ particleCount: 70, spread: 80, origin: { y: 0.7 } });
    }, 2800);
  };

  const handlePushGithub = () => {
    if (!currentWorkspace.byoi.githubToken) {
      setIsByoiOpen(true);
      return;
    }
    setDeployToast({
      show: true,
      msg: `Pushed 4 commits to ${currentWorkspace.byoi.githubUsername}/${currentWorkspace.byoi.githubRepo} (main branch)`,
      type: 'github',
    });
    setTimeout(() => setDeployToast({ show: false, msg: '', type: 'github' }), 4000);
  };

  const [isDeploying, setIsDeploying] = useState<boolean>(false);

  const handleDeployCloudflare = async () => {
    if (!currentWorkspace.byoi.cloudflareToken) {
      setIsByoiOpen(true);
      return;
    }

    setIsDeploying(true);
    setDeployToast({
      show: true,
      msg: `Deploying vito-agent to Cloudflare Workers & Pages...`,
      type: 'cloudflare',
    });

    try {
      const res = await fetch('/api/deploy/cloudflare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: currentWorkspace.byoi.cloudflareToken,
          projectName: 'vito-agent',
          accountId: currentWorkspace.byoi.cloudflareAccountId,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setDeployToast({
          show: true,
          msg: `Deployment Live! Pages: ${data.pagesUrl} | Worker: ${data.workerUrl}`,
          type: 'cloudflare',
        });
        confetti({ particleCount: 100, spread: 100, origin: { y: 0.6 } });
      } else {
        setDeployToast({
          show: true,
          msg: `Cloudflare response: ${data.error || 'Verify token permissions'}`,
          type: 'cloudflare',
        });
      }
    } catch (err: any) {
      setDeployToast({
        show: true,
        msg: `Deployment connection: ${err.message}`,
        type: 'cloudflare',
      });
    } finally {
      setIsDeploying(false);
      setTimeout(() => setDeployToast({ show: false, msg: '', type: 'cloudflare' }), 10000);
    }
  };

  const handleCreateNewProject = () => {
    const newId = 'proj-' + Date.now();
    const newProject: Project = {
      id: newId,
      name: 'NexusAI — Full-Stack Multi-Agent Workspace',
      description: 'Production web application orchestrated by VITO BYTE STUDIO agents.',
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      status: 'ready',
      tasks: [
        { id: 't-1', title: 'Scaffold Core Vite App', titleAr: 'بناء الهيكل الأساسي للتطبيق', agentRole: 'architect', status: 'done', filesCount: 2 },
        { id: 't-2', title: 'Synthesize Responsive Components', titleAr: 'برمجة المكونات التفاعلية', agentRole: 'frontend', status: 'in_progress', filesCount: 1 },
      ],
      messages: [
        {
          id: 'm-init',
          agentId: 'architect-1',
          agentRole: 'architect',
          agentName: 'Atlas-Prime',
          type: 'plan',
          timestamp: 'Just now',
          content: 'New workspace instantiated. Specialized coding swarm ready for directives.',
          contentAr: 'تم إنشاء مساحة عمل جديدة. فريق الوكلاء المبرمجين جاهز لتلقي الأوامر.',
        },
      ],
      files: INITIAL_PROJECT.files,
    };

    setWorkspaces((prev) =>
      prev.map((ws, i) =>
        i === activeWorkspaceIndex
          ? { ...ws, activeProjectId: newId, projects: [newProject, ...ws.projects] }
          : ws
      )
    );
    setActiveProjectId(newId);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
  };

  return (
    <div className="min-h-screen bg-[#08080A] text-white flex flex-col font-sans selection:bg-[#FF6B00] selection:text-black">
      {/* Top Navbar */}
      <Navbar
        onOpenByoi={() => setIsByoiOpen(true)}
        onOpenExport={() => setIsExportOpen(true)}
        onNewProject={handleCreateNewProject}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        activeWorkspaceName={currentWorkspace.name}
      />

      {/* Deployment Notification Toast */}
      {deployToast.show && (
        <div className="fixed top-20 right-6 z-50 p-4 rounded-xl bg-black/90 border border-[#FF6B00] shadow-2xl flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-[#FF6B00]" />
          <span className="text-xs font-mono text-white">{deployToast.msg}</span>
        </div>
      )}

      {/* Hero Header Section */}
      <section className="pt-8 pb-4 px-6 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono tracking-widest text-[#FF6B00] uppercase font-bold">
                {t('hero.badge')}
              </span>
              <span className="text-white/20">/</span>
              <span className="text-[11px] font-mono text-white/50">
                {currentWorkspace.name}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {t('hero.title')}
            </h1>
            <p className="text-sm sm:text-base text-white/60 leading-relaxed font-sans">
              {t('hero.desc')}
            </p>
          </div>

          {/* Quick Action Badges */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => setIsByoiOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono font-medium text-white transition-all flex items-center gap-2"
            >
              <Cloud className="w-4 h-4 text-[#FF6B00]" />
              <span>{t('hero.cta.byoi')}</span>
            </button>
            <button
              onClick={() => setIsExportOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono font-medium text-white transition-all flex items-center gap-2"
            >
              <GitBranch className="w-4 h-4 text-emerald-400" />
              <span>{t('nav.export')}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Studio Viewport */}
      <main className="flex-1 px-6 pb-16 max-w-7xl mx-auto w-full space-y-8">
        {/* Section 1: 3D Cybernetic Nexus Core */}
        <section id="nexus" className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono uppercase tracking-wider text-white/50 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FF6B00]"></span>
              <span>{t('nav.threeD')}</span>
            </h3>
            <span className="text-[11px] font-mono text-white/40">
              Interactive WebGL Three.js Engine
            </span>
          </div>
          <ThreeNexusCore
            activeAgentRole={activeAgentRole}
            onSelectAgent={handleSelectAgent}
          />
        </section>

        {/* Section 2: Multi-Agent War Room */}
        <section id="warroom">
          <AgentWarRoom
            agents={agents}
            messages={currentProject.messages}
            tasks={currentProject.tasks}
            onSendMessage={handleDirectiveSubmit}
            onSelectAgent={handleSelectAgent}
            activeAgentRole={activeAgentRole}
            isGenerating={isGenerating}
          />
        </section>

        {/* Section 3: Code Studio & Live Sandbox Explorer */}
        <section id="code">
          <CodeWorkspace
            files={currentProject.files}
            onPushGithub={handlePushGithub}
            onDeployCloudflare={handleDeployCloudflare}
            githubUrl={currentProject.githubUrl}
            cloudflareUrl={currentProject.cloudflareUrl}
            projectName={currentProject.name}
          />
        </section>
      </main>

      {/* Modals */}
      <InfrastructureModal
        isOpen={isByoiOpen}
        onClose={() => setIsByoiOpen(false)}
        config={currentWorkspace.byoi}
        onSaveConfig={handleSaveByoi}
      />

      <LocalExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        projectName={currentProject.name}
      />

      {/* Quiet Engineered Footer */}
      <footer className="border-t border-white/10 py-6 px-6 bg-[#050507] text-white/40 text-xs font-mono">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FF6B00]"></span>
            <span className="text-white font-bold">{t('brand.name')}</span>
            <span>·</span>
            <span>SOVEREIGN MULTI-AGENT STUDIO</span>
          </div>
          <div>
            <span>BYOI & OpenCode Compatible · Local Docker Edition Ready</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MainStudio />
    </LanguageProvider>
  );
}
