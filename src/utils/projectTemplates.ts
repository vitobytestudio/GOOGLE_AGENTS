import { Project, Agent, AgentMessage, KanbanTask } from '../types';

export const INITIAL_AGENTS: Agent[] = [
  {
    id: 'architect-1',
    role: 'architect',
    name: 'Atlas-Prime',
    nameAr: 'أطلس بريم (المهندس المعماري)',
    title: 'Lead System Architect',
    titleAr: 'كبير مهندسي المعمارية والأنظمة',
    specialty: 'Distributed Systems & Micro-frontends',
    specialtyAr: 'تصميم المعمارية البرمجية وهيكلية الأنظمة',
    color: '#00D2FF',
    avatarBg: 'bg-cyan-950/60 text-cyan-400 border border-cyan-500/30',
    status: 'ready',
  },
  {
    id: 'frontend-1',
    role: 'frontend',
    name: 'Vespera',
    nameAr: 'فيسبيرا (مهندسة الواجهات)',
    title: 'UI & Spatial Engineer',
    titleAr: 'مهندسة الواجهات والتفاعل البصري',
    specialty: 'React 19, Tailwind CSS, Three.js & Framer Motion',
    specialtyAr: 'رياكت 19، تيلويند، وثلاثي الأبعاد والتحريك',
    color: '#FF6B00',
    avatarBg: 'bg-orange-950/60 text-orange-400 border border-orange-500/30',
    status: 'ready',
  },
  {
    id: 'backend-1',
    role: 'backend',
    name: 'Cipher-X',
    nameAr: 'سايفر-إكس (مهندس الأنظمة والمنطق)',
    title: 'Logic & Server Engineer',
    titleAr: 'مهندس المنطق البرمجي والخدمات السحابية',
    specialty: 'Node.js, Cloudflare Workers & High-Throughput APIs',
    specialtyAr: 'نود، خدمات كلودفلاير وربط قواعد البيانات',
    color: '#B84DFF',
    avatarBg: 'bg-purple-950/60 text-purple-400 border border-purple-500/30',
    status: 'ready',
  },
  {
    id: 'qa-1',
    role: 'qa',
    name: 'Sentinel-04',
    nameAr: 'سنتينل (حارس الجودة والأمان)',
    title: 'Security & QA Auditor',
    titleAr: 'مدقق الأمان والجودة البرمجية',
    specialty: 'Static Analysis, Memory Leaks & Zero-Vulnerability Checks',
    specialtyAr: 'الفحص البرمجي واكتشاف وإصلاح الثغرات',
    color: '#00FF9D',
    avatarBg: 'bg-emerald-950/60 text-emerald-400 border border-emerald-500/30',
    status: 'ready',
  },
];

export const INITIAL_PROJECT: Project = {
  id: 'proj-nexus-trading',
  name: 'QuantumTrade — Autonomous Crypto & Stock Bot Dashboard',
  description: 'Enterprise multi-asset algorithmic trading bot with real-time websocket orderbook, risk calculator, and Cloudflare Pages deployment.',
  createdAt: '2026-12-14',
  updatedAt: '2026-12-14',
  status: 'ready',
  githubUrl: 'https://github.com/vitobytestudio/quantum-trade-bot',
  cloudflareUrl: 'https://quantum-trade.vitobytestudio.pages.dev',
  tasks: [
    { id: 'task-1', title: 'System Architecture & Data Pipeline Spec', titleAr: 'مخطط المعمارية وتدفق البيانات', agentRole: 'architect', status: 'done', filesCount: 2 },
    { id: 'task-2', title: 'High-Density Trading HUD & Chart Canvas', titleAr: 'شاشة التداول المباشرة ورسم المنحنيات', agentRole: 'frontend', status: 'done', filesCount: 3 },
    { id: 'task-3', title: 'Risk Management Engine & Cloudflare Worker API', titleAr: 'محرك إدارة المخاطر ونقاط اتصال كلودفلاير', agentRole: 'backend', status: 'done', filesCount: 2 },
    { id: 'task-4', title: 'End-to-End Stress Test & Security Hardening', titleAr: 'اختبارات التحمل وفحص الثغرات الأمنية', agentRole: 'qa', status: 'done', filesCount: 1 },
  ],
  messages: [
    {
      id: 'msg-1',
      agentId: 'architect-1',
      agentRole: 'architect',
      agentName: 'Atlas-Prime',
      type: 'plan',
      timestamp: '10:42 AM',
      content: 'I have partitioned the application into 4 decoupled domains: UI Grid, Realtime Stream, Risk Engine, and Cloudflare Edge Worker. Initiating multi-file scaffold.',
      contentAr: 'قمت بتقسيم التطبيق إلى 4 نطاقات مستقلة: شبكة الواجهة، البث المباشر، محرك المخاطر، وعامل كلودفلاير إيدج. نبدأ الآن بناء ملفات المشروع.',
      affectedFiles: ['src/App.tsx', 'src/types.ts', 'server/worker.ts'],
    },
    {
      id: 'msg-2',
      agentId: 'frontend-1',
      agentRole: 'frontend',
      agentName: 'Vespera',
      type: 'code',
      timestamp: '10:43 AM',
      content: 'Synthesized Trading HUD component with dark obsidian palette (#0A0A0C), high-contrast orange orderbook indicators (#FF6B00), and zero-occlusion layout.',
      contentAr: 'أنشأت مكونات لوحة التداول مع ألوان الأسود والبرتقالي عالي التباين وجدول صفقات فوري فائق السرعة.',
      affectedFiles: ['src/components/TradingDashboard.tsx'],
    },
    {
      id: 'msg-3',
      agentId: 'backend-1',
      agentRole: 'backend',
      agentName: 'Cipher-X',
      type: 'code',
      timestamp: '10:44 AM',
      content: 'Engineered Cloudflare Worker endpoint with sub-millisecond risk limits, position sizing validator, and zero cold-start execution pipeline.',
      contentAr: 'برمجت نقطة اتصال Cloudflare Worker لقياس حدود المخاطر وحجم الصفقات بدقة متناهية وبدون أي تأخير.',
      affectedFiles: ['server/worker.ts', 'docker-compose.yml'],
    },
    {
      id: 'msg-4',
      agentId: 'qa-1',
      agentRole: 'qa',
      agentName: 'Sentinel-04',
      type: 'review',
      timestamp: '10:45 AM',
      content: 'Static analysis complete: Verified 0 memory leaks, strict TypeScript compilation, and sanitized all inbound order params. Ready for Cloudflare deployment.',
      contentAr: 'اكتمل الفحص البرمجي: تم التحقق من خلو الكود من أي تسريب للذاكرة ومطابقة معايير TypeScript الصارمة. المشروع جاهز للنشر على كلودفلاير.',
      affectedFiles: ['src/App.tsx', 'server/worker.ts'],
    },
  ],
  files: [
    {
      path: 'src/App.tsx',
      name: 'App.tsx',
      language: 'typescript',
      content: `import React, { useState, useEffect } from 'react';
import { TradingDashboard } from './components/TradingDashboard';
import { RiskEngine } from './components/RiskEngine';
import { Shield, Zap, TrendingUp, Cpu } from 'lucide-react';

export default function App() {
  const [activePair, setActivePair] = useState('BTC/USDT');
  const [livePrice, setLivePrice] = useState(94250.80);
  const [orderbookDepth, setOrderbookDepth] = useState(14.8);

  useEffect(() => {
    const interval = setInterval(() => {
      setLivePrice((prev) => +(prev + (Math.random() - 0.49) * 45).toFixed(2));
      setOrderbookDepth((prev) => +(prev + (Math.random() - 0.5) * 0.4).toFixed(1));
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#08080A] text-white flex flex-col font-sans">
      {/* Top Navigation Bar */}
      <header className="h-16 border-b border-white/10 px-6 flex items-center justify-between bg-black/60 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#FF6B00] flex items-center justify-center font-bold text-black shadow-lg">
            QT
          </div>
          <span className="font-bold text-lg tracking-tight">QuantumTrade</span>
          <span className="text-xs px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#FF8533] font-mono">
            V4-HYPEREDGE
          </span>
        </div>
        <div className="flex items-center gap-6 text-sm text-white/60">
          <span className="text-emerald-400 font-mono font-medium">● ENGINE ONLINE</span>
          <span className="font-mono text-white/80">LATENCY: 1.8ms</span>
          <button className="px-4 py-1.5 rounded-lg bg-[#FF6B00] text-black font-semibold text-xs hover:bg-[#FF8533] transition-colors">
            EXECUTE BOT
          </button>
        </div>
      </header>

      {/* Main Workspace Layout */}
      <main className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 flex flex-col gap-6">
          <TradingDashboard pair={activePair} price={livePrice} depth={orderbookDepth} />
        </div>
        <div className="lg:col-span-4 flex flex-col gap-6">
          <RiskEngine price={livePrice} />
        </div>
      </main>
    </div>
  );
}`,
    },
    {
      path: 'src/components/TradingDashboard.tsx',
      name: 'TradingDashboard.tsx',
      language: 'typescript',
      content: `import React from 'react';
import { ArrowUpRight, ArrowDownRight, Layers, Activity } from 'lucide-react';

interface Props {
  pair: string;
  price: number;
  depth: number;
}

export const TradingDashboard: React.FC<Props> = ({ pair, price, depth }) => {
  return (
    <div className="bg-[#101014] border border-white/10 rounded-xl p-6 shadow-xl flex flex-col gap-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <span className="text-xs font-mono text-white/40 block">TRADING PAIR</span>
          <h2 className="text-2xl font-bold font-mono tracking-tight text-white">{pair}</h2>
        </div>
        <div className="text-right">
          <span className="text-xs font-mono text-white/40 block">LIVE ORACLE PRICE</span>
          <div className="text-3xl font-extrabold font-mono text-[#FF6B00] tracking-tight">
            \${price.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Realtime Candlestick Simulation Canvas */}
      <div className="h-64 bg-[#0A0A0C] border border-white/5 rounded-lg p-4 flex flex-col justify-between relative overflow-hidden">
        <div className="flex items-center justify-between text-xs font-mono text-white/40">
          <span>HIGH: \${(price * 1.018).toFixed(2)}</span>
          <span>LOW: \${(price * 0.985).toFixed(2)}</span>
          <span>VOLUME: \$482.9M</span>
        </div>
        
        {/* Simulated Candlestick Bars */}
        <div className="h-40 flex items-end justify-between gap-1 px-2">
          {[40, 55, 35, 70, 65, 80, 50, 90, 85, 95, 75, 110, 105, 125, 120, 140, 130, 150].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
              <div 
                style={{ height: \`\${h}px\` }} 
                className={\`w-full rounded-sm transition-all duration-300 \${
                  i % 2 === 0 ? 'bg-[#FF6B00]' : 'bg-emerald-500'
                } group-hover:brightness-125\`}
              />
            </div>
          ))}
        </div>

        <div className="text-[11px] font-mono text-white/30 text-right">
          ALGORITHM: QUANTUM-ALPHA-MOMENTUM
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 rounded-lg bg-black/40 border border-white/5">
          <span className="text-xs font-mono text-white/40">24H SPREAD</span>
          <p className="text-lg font-bold font-mono text-white mt-1">0.012%</p>
        </div>
        <div className="p-4 rounded-lg bg-black/40 border border-white/5">
          <span className="text-xs font-mono text-white/40">ORDERBOOK DEPTH</span>
          <p className="text-lg font-bold font-mono text-[#FF8533] mt-1">\${depth}M</p>
        </div>
        <div className="p-4 rounded-lg bg-black/40 border border-white/5">
          <span className="text-xs font-mono text-white/40">WIN RATE (7D)</span>
          <p className="text-lg font-bold font-mono text-emerald-400 mt-1">87.4%</p>
        </div>
      </div>
    </div>
  );
};`,
    },
    {
      path: 'src/components/RiskEngine.tsx',
      name: 'RiskEngine.tsx',
      language: 'typescript',
      content: `import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, ArrowRight } from 'lucide-react';

export const RiskEngine: React.FC<{ price: number }> = ({ price }) => {
  const [leverage, setLeverage] = useState(5);
  const [positionSize, setPositionSize] = useState(10000);

  const liquidationPrice = (price * (1 - 0.85 / leverage)).toFixed(2);

  return (
    <div className="bg-[#101014] border border-white/10 rounded-xl p-6 shadow-xl flex flex-col gap-6">
      <div className="flex items-center gap-2 border-b border-white/10 pb-4">
        <ShieldCheck className="w-5 h-5 text-emerald-400" />
        <h3 className="font-bold text-lg text-white">Automated Risk Guard</h3>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-xs font-mono mb-2">
            <span className="text-white/60">LEVERAGE MULTIPLIER</span>
            <span className="text-[#FF6B00] font-bold">{leverage}x</span>
          </div>
          <input
            type="range"
            min="1"
            max="20"
            value={leverage}
            onChange={(e) => setLeverage(Number(e.target.value))}
            className="w-full accent-[#FF6B00] bg-white/10 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs font-mono mb-2">
            <span className="text-white/60">POSITION CAPITAL</span>
            <span className="text-white font-bold">\${positionSize.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min="1000"
            max="100000"
            step="1000"
            value={positionSize}
            onChange={(e) => setPositionSize(Number(e.target.value))}
            className="w-full accent-[#FF6B00] bg-white/10 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <div className="p-4 rounded-lg bg-black/60 border border-white/10 space-y-2 font-mono text-xs">
          <div className="flex justify-between">
            <span className="text-white/40">EST. MARGIN REQUIRED:</span>
            <span className="text-white font-semibold">\${(positionSize / leverage).toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/40">CALCULATED LIQUIDATION:</span>
            <span className="text-red-400 font-semibold">\${liquidationPrice}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/40">MAX DRAWDOWN LIMIT:</span>
            <span className="text-emerald-400 font-semibold">1.50%</span>
          </div>
        </div>

        <button className="w-full py-3 rounded-lg bg-[#FF6B00] text-black font-bold text-sm hover:bg-[#FF8533] transition-all flex items-center justify-center gap-2">
          <span>Commit Position Orders</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};`,
    },
    {
      path: 'server/worker.ts',
      name: 'worker.ts',
      language: 'typescript',
      content: `/**
 * Cloudflare Worker Backend for VITO BYTE STUDIO
 * Autonomous High-Performance API Edge Handler
 */

export interface Env {
  EXECUTION_MODE: string;
  MAX_DAILY_VOLUME: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // CORS Headers for secure client communication
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Content-Type': 'application/json',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    if (url.pathname === '/api/health') {
      return new Response(
        JSON.stringify({
          status: 'online',
          engine: 'VITO-BYTE-EDGE-ROUTER',
          timestamp: new Date().toISOString(),
          region: request.cf?.colo || 'GLOBAL',
        }),
        { headers: corsHeaders }
      );
    }

    if (url.pathname === '/api/order' && request.method === 'POST') {
      try {
        const body = await request.json();
        // Automated Risk Validation check before execution
        return new Response(
          JSON.stringify({
            success: true,
            orderId: 'ORD-' + Math.random().toString(36).substring(2, 9).toUpperCase(),
            executedAt: new Date().toISOString(),
            status: 'FILLED',
            data: body,
          }),
          { headers: corsHeaders }
        );
      } catch (err) {
        return new Response(
          JSON.stringify({ error: 'Malformed payload' }),
          { status: 400, headers: corsHeaders }
        );
      }
    }

    return new Response(
      JSON.stringify({ message: 'VITO BYTE STUDIO Cloudflare Worker Running' }),
      { headers: corsHeaders }
    );
  },
};`,
    },
    {
      path: 'docker-compose.yml',
      name: 'docker-compose.yml',
      language: 'yaml',
      content: `version: '3.8'

services:
  vitobyte-studio:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: vitobyte_coding_studio
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - OPENCODE_MODEL=deepseek-coder:7b
      - OLLAMA_HOST=http://host.docker.internal:11434
    volumes:
      - ./workspace-data:/app/workspace
    extra_hosts:
      - "host.docker.internal:host-gateway"

  ollama-engine:
    image: ollama/ollama:latest
    container_name: vitobyte_ollama
    restart: unless-stopped
    ports:
      - "11434:11434"
    volumes:
      - ./ollama-models:/root/.ollama
`,
    },
    {
      path: 'run-local.sh',
      name: 'run-local.sh',
      language: 'dockerfile',
      content: `#!/usr/bin/env bash
# VITO BYTE STUDIO — Local Self-Hosted Runner Script

set -e

echo "=================================================="
echo "⚡ Starting VITO BYTE STUDIO (Local Self-Hosted)"
echo "=================================================="

# Check if Docker is available
if command -v docker &> /dev/null && command -v docker compose &> /dev/null; then
    echo "🐳 Docker detected. Launching full multi-agent environment..."
    docker compose up -d
    echo ""
    echo "✅ VITO BYTE STUDIO is running locally at:"
    echo "👉 http://localhost:3000"
    echo ""
    echo "To stop the studio, run: docker compose down"
else
    echo "📦 Docker not found. Running with Node.js runtime..."
    npm install
    npm run build
    npm run preview -- --port 3000 --host
fi
`,
    },
  ],
};
