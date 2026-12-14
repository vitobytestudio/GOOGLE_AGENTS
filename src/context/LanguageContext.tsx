import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'ar';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Brand & Header
    'brand.name': 'VITO BYTE STUDIO',
    'brand.tagline': 'Autonomous Multi-Agent AI Coding Platform',
    'nav.warRoom': 'Agent War Room',
    'nav.codeStudio': 'Code Studio & Preview',
    'nav.threeD': '3D Cyber Core',
    'nav.byoi': 'Cloudflare & GitHub (BYOI)',
    'nav.export': 'Local Edition',
    'nav.newProject': '+ New Build',
    
    // Hero & 3D Core
    'hero.badge': 'MULTI-AGENT SWARM · OPENCODE COMPATIBLE',
    'hero.title': 'Autonomous AI Agents that Code, Review & Deploy Together',
    'hero.desc': 'Deploy a specialized team of autonomous AI software engineers. Connect your GitHub and Cloudflare accounts for sovereign deployments, or export the entire platform to run locally with OpenCode models.',
    'hero.cta.start': 'Deploy Coding Swarm',
    'hero.cta.preview': 'Inspect Live Preview',
    'hero.cta.byoi': 'Connect Infrastructure',
    'hero.input.placeholder': 'Describe what you want to build (e.g. Next.js SaaS with Auth, Trading Dashboard, CRM API)...',
    
    // 3D HUD
    'three.hud.title': 'Cybernetic Agent Nexus',
    'three.hud.speed': 'Orbit Rotation',
    'three.hud.wireframe': 'Wireframe Mode',
    'three.hud.particles': 'Quantum Stream',
    'three.hud.reset': 'Reset View',
    'three.hud.hide': 'Hide 3D HUD',
    'three.hud.show': 'Show 3D HUD',
    
    // Agents
    'agent.architect': 'Lead System Architect',
    'agent.architect.desc': 'Analyzes system constraints, breaks down features, and plans file hierarchy.',
    'agent.frontend': 'UI & Spatial Engineer',
    'agent.frontend.desc': 'Crafts responsive interfaces, interactive components, and high-fidelity visuals.',
    'agent.backend': 'Systems & Logic Engineer',
    'agent.backend.desc': 'Builds server endpoints, API contracts, database schemas, and state pipelines.',
    'agent.qa': 'QA & Security Sentinel',
    'agent.qa.desc': 'Performs static analysis, fixes runtime flaws, and verifies syntax integrity.',
    
    // War Room
    'warroom.title': 'Agent War Room',
    'warroom.subtitle': 'Autonomous collaboration stream and live reasoning matrix',
    'warroom.activeAgents': 'Active Agents in Swarm',
    'warroom.kanban': 'Live Build Pipeline',
    'warroom.kanban.backlog': 'Planned',
    'warroom.kanban.in_progress': 'In Coding',
    'warroom.kanban.review': 'QA Verification',
    'warroom.kanban.done': 'Completed',
    'warroom.thinking': 'Reasoning & Synthesis',
    'warroom.send': 'Transmit Directive',
    'warroom.status.ready': 'Agents Synchronized & Ready',
    'warroom.status.busy': 'Swarm Executing Tasks...',
    
    // Code Studio
    'code.title': 'Workspace Explorer & Live Sandbox',
    'code.files': 'Project Files',
    'code.copy': 'Copy Code',
    'code.copied': 'Copied to Clipboard!',
    'code.downloadFile': 'Download File',
    'code.preview': 'Interactive Sandbox',
    'code.refresh': 'Hot Reload',
    'code.pushGithub': 'Push to GitHub',
    'code.deployCloudflare': 'Deploy to Cloudflare',
    'code.empty': 'Select a file from the project explorer to inspect code.',
    
    // BYOI Modal
    'byoi.title': 'Bring Your Own Infrastructure (BYOI)',
    'byoi.desc': 'Connect your personal GitHub and Cloudflare accounts for zero-trust, sovereign deployments.',
    'byoi.github.heading': 'GitHub Repository Sync',
    'byoi.github.token': 'GitHub Personal Access Token (PAT)',
    'byoi.github.username': 'GitHub Username / Org',
    'byoi.github.repo': 'Target Repository Name',
    'byoi.cloudflare.heading': 'Cloudflare Pages / Workers Deploy',
    'byoi.cloudflare.token': 'Cloudflare API Token',
    'byoi.cloudflare.account': 'Account ID',
    'byoi.cloudflare.project': 'Project / Worker Name',
    'byoi.model.heading': 'OpenCode & AI Engine Selection',
    'byoi.model.select': 'Inference Backend',
    'byoi.model.ollama': 'Local Ollama Endpoint (Offline / Unlimited)',
    'byoi.save': 'Save & Test Credentials',
    'byoi.saved': 'Credentials Encrypted & Stored Locally',
    
    // Local Export Modal
    'export.title': 'VITO BYTE STUDIO — Local Self-Hosted Edition',
    'export.desc': 'Download and run the entire multi-agent platform on your personal machine or private server with unlimited OpenCode or Ollama models.',
    'export.feature1': 'Includes Dockerfile & docker-compose.yml for one-command launch',
    'export.feature2': 'Full compatibility with local Ollama (DeepSeek-Coder, Qwen2.5-Coder)',
    'export.feature3': 'Zero telemetry, 100% offline private execution',
    'export.download': 'Download Local Package (.ZIP)',
    'export.command': 'Run in your terminal:',
    
    // Workspaces
    'workspace.title': 'Developer Workspaces',
    'workspace.switch': 'Switch Workspace',
    'workspace.current': 'Current Workspace',
    'workspace.multiTenant': 'Multi-Tenant Isolated Storage',
  },
  ar: {
    // Brand & Header
    'brand.name': 'فيتو بايت ستوديو',
    'brand.tagline': 'منصة وكلاء الذكاء الاصطناعي البرمجية المتكاملة',
    'nav.warRoom': 'غرفة عمليات الوكلاء',
    'nav.codeStudio': 'محرر الكود والمعاينة',
    'nav.threeD': 'النواة ثلاثية الأبعاد',
    'nav.byoi': 'ربط كلودفلاير و ڨيت هاب',
    'nav.export': 'النسخة المحلية',
    'nav.newProject': '+ مشروع جديد',
    
    // Hero & 3D Core
    'hero.badge': 'فريق وكلاء برمجي متكامل · متوافق مع نماذج أوبن كود',
    'hero.title': 'وكلاء ذكاء اصطناعي يبرمجون، يراجعون، وينشرون معاً بتكامل تام',
    'hero.desc': 'أطلق فريقاً متخصصاً من مهندسي البرمجيات المستقلين. اربط حساباتك في كلودفلاير و ڨيت هاب للنشر المباشر على خوادمك، أو حمّل المنصة بالكامل لتشغيلها محلياً وبشكل غير محدود عبر نماذج أوبن كود.',
    'hero.cta.start': 'تشغيل فريق الوكلاء',
    'hero.cta.preview': 'معاينة التطبيق المباشر',
    'hero.cta.byoi': 'ربط بنيتك التحتية',
    'hero.input.placeholder': 'اكتب فكرة التطبيق التي تريد بناؤها (مثال: منصة تجارة إلكترونية، لوحة تحكم ذكية، بوت تداول، نظام إدارة)...',
    
    // 3D HUD
    'three.hud.title': 'نواة الوكلاء السيبرانية',
    'three.hud.speed': 'دوران المدار',
    'three.hud.wireframe': 'النمط الشبكي 3D',
    'three.hud.particles': 'تدفق الجسيمات',
    'three.hud.reset': 'إعادة ضبط الكاميرا',
    'three.hud.hide': 'إخفاء تحكم 3D',
    'three.hud.show': 'إظهار تحكم 3D',
    
    // Agents
    'agent.architect': 'مهندس المعمارية والأنظمة',
    'agent.architect.desc': 'يحلل متطلبات المشروع، ويوزع المهام، ويحدد هيكلية المجلدات والملفات.',
    'agent.frontend': 'مهندس الواجهات والتفاعل',
    'agent.frontend.desc': 'يبني الواجهات التفاعلية العصرية ومكونات React مع تناغم فائق.',
    'agent.backend': 'مهندس الأنظمة والمنطق',
    'agent.backend.desc': 'يبرمج المنطق البرمجي، نقاط الاتصال API، ومخططات قواعد البيانات.',
    'agent.qa': 'حارس الجودة والأمان البرمجي',
    'agent.qa.desc': 'يفحص الكود البرمجي، ويكتشف الثغرات والأخطاء ويصلحها فورياً.',
    
    // War Room
    'warroom.title': 'غرفة عمليات الوكلاء',
    'warroom.subtitle': 'بث التفكير التعاوني المباشر ومصفوفة توزيع المهام',
    'warroom.activeAgents': 'الوكلاء النشطون في الفريق',
    'warroom.kanban': 'لوحة تتبع مراحل البرمجة',
    'warroom.kanban.backlog': 'المخطط لها',
    'warroom.kanban.in_progress': 'قيد البرمجة',
    'warroom.kanban.review': 'فحص الجودة',
    'warroom.kanban.done': 'مكتملة بنجاح',
    'warroom.thinking': 'التفكير البرمجي وبناء الكود',
    'warroom.send': 'إرسال توجيه للوكلاء',
    'warroom.status.ready': 'فريق الوكلاء متزامن وجاهز',
    'warroom.status.busy': 'الفريق ينفذ المهام البرمجية...',
    
    // Code Studio
    'code.title': 'مستكشف الملفات والمعاينة الحية',
    'code.files': 'ملفات المشروع',
    'code.copy': 'نسخ الكود',
    'code.copied': 'تم النسخ بنجاح!',
    'code.downloadFile': 'تحميل الملف',
    'code.preview': 'المعاينة التفاعلية الحية',
    'code.refresh': 'تحديث المعاينة',
    'code.pushGithub': 'رفع إلى ڨيت هاب (GitHub)',
    'code.deployCloudflare': 'نشر على كلودفلاير (Cloudflare)',
    'code.empty': 'اختر ملفاً من شجرة الملفات لمعاينة وتعديل الكود.',
    
    // BYOI Modal
    'byoi.title': 'ربط بنيتك التحتية السحابية (BYOI)',
    'byoi.desc': 'اربط حساباتك الخاصة في ڨيت هاب وكلودفلاير لنشر تطبيقاتك والتحكم فيها بسيادة وأمان تام.',
    'byoi.github.heading': 'مزامنة مستودع ڨيت هاب (GitHub)',
    'byoi.github.token': 'رمز الوصول الشخصي (GitHub PAT)',
    'byoi.github.username': 'اسم المستخدم أو المنظمة',
    'byoi.github.repo': 'اسم المستودع الهدف',
    'byoi.cloudflare.heading': 'نشر كلودفلاير (Cloudflare Pages/Workers)',
    'byoi.cloudflare.token': 'رمز API كلودفلاير (API Token)',
    'byoi.cloudflare.account': 'معرف الحساب (Account ID)',
    'byoi.cloudflare.project': 'اسم المشروع في Pages أو Worker',
    'byoi.model.heading': 'اختيار محرك نماذج أوبن كود (OpenCode)',
    'byoi.model.select': 'محرك المعالجة والاستدلال',
    'byoi.model.ollama': 'رابط Ollama المحلي (مجاني وغير محدود بلا إنترنت)',
    'byoi.save': 'حفظ واختبار الاتصال',
    'byoi.saved': 'تم تشفير وحفظ البيانات في متصفحك بأمان',
    
    // Local Export Modal
    'export.title': 'فيتو بايت ستوديو — النسخة المحلية المستقلة',
    'export.desc': 'حمّل المنصة بالكامل وشغلها على حاسوبك الشخصي أو سيرفرك الخاص بلا حدود وباستخدام نماذج أوبن كود أو Ollama محلياً.',
    'export.feature1': 'تتضمن ملف Dockerfile و docker-compose.yml لتشغيل فوري بنقرة واحدة',
    'export.feature2': 'توافق كامل مع نماذج Ollama المحلية (DeepSeek-Coder، Qwen2.5-Coder)',
    'export.feature3': 'خصوصية 100% وبدون أي اتصال خارجي عند الرغبة',
    'export.download': 'تحميل الحزمة المحلية (.ZIP)',
    'export.command': 'أمر التشغيل في الطرفية (Terminal):',
    
    // Workspaces
    'workspace.title': 'مساحات عمل المطورين',
    'workspace.switch': 'تبديل مساحة العمل',
    'workspace.current': 'مساحة العمل الحالية',
    'workspace.multiTenant': 'عزل تخزين البيانات لكل مستخدم',
  }
};

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
  t: (key) => key,
  isRTL: false,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('vitobyte_lang');
    return (saved === 'ar' || saved === 'en') ? saved : 'en';
  });

  const isRTL = lang === 'ar';

  useEffect(() => {
    localStorage.setItem('vitobyte_lang', lang);
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    if (isRTL) {
      document.body.classList.add('font-arabic');
    } else {
      document.body.classList.remove('font-arabic');
    }
  }, [lang, isRTL]);

  const t = (key: string): string => {
    return translations[lang][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
