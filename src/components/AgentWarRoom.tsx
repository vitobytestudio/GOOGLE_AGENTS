import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Agent, AgentMessage, KanbanTask, ProjectFile } from '../types';
import { Send, Terminal, CheckCircle2, Clock, FileCode, Sparkles, Layers, ShieldCheck, Play } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AgentWarRoomProps {
  agents: Agent[];
  messages: AgentMessage[];
  tasks: KanbanTask[];
  onSendMessage: (text: string) => void;
  onSelectAgent: (role: string) => void;
  activeAgentRole?: string;
  isGenerating: boolean;
}

export const AgentWarRoom: React.FC<AgentWarRoomProps> = ({
  agents,
  messages,
  tasks,
  onSendMessage,
  onSelectAgent,
  activeAgentRole,
  isGenerating,
}) => {
  const { t, isRTL } = useLanguage();
  const [inputText, setInputText] = useState('');
  const [activeTab, setActiveTab] = useState<'stream' | 'kanban'>('stream');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isGenerating) return;
    onSendMessage(inputText);
    setInputText('');
  };

  const getAgentColor = (role: string) => {
    switch (role) {
      case 'architect':
        return 'text-[#00D2FF] border-[#00D2FF]/30 bg-[#00D2FF]/10';
      case 'frontend':
        return 'text-[#FF6B00] border-[#FF6B00]/30 bg-[#FF6B00]/10';
      case 'backend':
        return 'text-[#B84DFF] border-[#B84DFF]/30 bg-[#B84DFF]/10';
      case 'qa':
        return 'text-[#00FF9D] border-[#00FF9D]/30 bg-[#00FF9D]/10';
      default:
        return 'text-white/70 border-white/20 bg-white/5';
    }
  };

  return (
    <div className="bg-[#0D0D11] border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col gap-6">
      {/* War Room Header & Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF6B00] animate-pulse"></div>
            <h2 className="text-xl font-bold tracking-tight text-white">{t('warroom.title')}</h2>
            <span className="text-xs px-2 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-white/50">
              {isGenerating ? t('warroom.status.busy') : t('warroom.status.ready')}
            </span>
          </div>
          <p className="text-xs text-white/50 mt-1">{t('warroom.subtitle')}</p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 p-1 bg-black/60 border border-white/10 rounded-lg">
          <button
            onClick={() => setActiveTab('stream')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all flex items-center gap-1.5 ${
              activeTab === 'stream' ? 'bg-[#FF6B00] text-black font-semibold shadow-sm' : 'text-white/60 hover:text-white'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Collaboration Stream</span>
          </button>
          <button
            onClick={() => setActiveTab('kanban')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all flex items-center gap-1.5 ${
              activeTab === 'kanban' ? 'bg-[#FF6B00] text-black font-semibold shadow-sm' : 'text-white/60 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{t('warroom.kanban')}</span>
          </button>
        </div>
      </div>

      {/* Agents Roster Strip */}
      <div>
        <span className="text-[11px] font-mono uppercase text-white/40 block mb-2 tracking-wider">
          {t('warroom.activeAgents')} (4 SPECIALISTS)
        </span>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {agents.map((agent) => {
            const isSelected = activeAgentRole === agent.role;
            return (
              <div
                key={agent.id}
                onClick={() => onSelectAgent(agent.role)}
                className={`p-3 rounded-xl border transition-all cursor-pointer relative overflow-hidden group ${
                  isSelected
                    ? 'border-[#FF6B00] bg-[#FF6B00]/10 shadow-lg'
                    : 'border-white/10 bg-black/40 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded border uppercase ${getAgentColor(agent.role)}`}>
                    {agent.role}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                </div>
                <h4 className="text-sm font-bold text-white group-hover:text-[#FF8533] transition-colors">
                  {isRTL ? agent.nameAr : agent.name}
                </h4>
                <p className="text-[11px] text-white/40 truncate mt-0.5">
                  {isRTL ? agent.titleAr : agent.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Content Area: Stream vs Kanban */}
      {activeTab === 'stream' ? (
        <div className="flex flex-col gap-4">
          <div className="h-[360px] overflow-y-auto pr-2 space-y-3 flex flex-col">
            {messages.map((msg) => {
              const roleColor = getAgentColor(msg.agentRole);
              return (
                <div
                  key={msg.id}
                  className="p-4 rounded-xl bg-black/50 border border-white/5 hover:border-white/10 transition-colors flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className={`font-mono text-[11px] px-2 py-0.5 rounded border ${roleColor}`}>
                        {msg.agentName}
                      </span>
                      <span className="text-white/30 text-[11px] font-mono uppercase">
                        [{msg.type}]
                      </span>
                    </div>
                    <span className="text-white/30 font-mono text-[11px]">{msg.timestamp}</span>
                  </div>

                  <p className="text-sm text-white/90 leading-relaxed font-sans">
                    {isRTL && msg.contentAr ? msg.contentAr : msg.content}
                  </p>

                  {/* Affected Files Badge Strip */}
                  {msg.affectedFiles && msg.affectedFiles.length > 0 && (
                    <div className="flex items-center gap-1.5 flex-wrap pt-1 border-t border-white/5 mt-1">
                      <span className="text-[10px] font-mono text-white/40">Synthesized:</span>
                      {msg.affectedFiles.map((f) => (
                        <span
                          key={f}
                          className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-[#FF8533] border border-white/5"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {isGenerating && (
              <div className="p-4 rounded-xl bg-[#FF6B00]/10 border border-[#FF6B00]/30 animate-pulse flex items-center gap-3">
                <div className="w-4 h-4 border-2 border-[#FF6B00] border-t-transparent rounded-full animate-spin"></div>
                <span className="text-xs font-mono text-[#FF8533]">
                  Autonomous Agent Pipeline is actively generating and reviewing code...
                </span>
              </div>
            )}
          </div>

          {/* Directive Input Bar */}
          <form onSubmit={handleSubmit} className="flex gap-2 pt-2 border-t border-white/10">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isGenerating}
              placeholder={t('hero.input.placeholder')}
              className="flex-1 bg-black/60 border border-white/15 focus:border-[#FF6B00] rounded-xl px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none transition-colors"
            />
            <button
              type="submit"
              disabled={isGenerating || !inputText.trim()}
              className="px-6 py-3 rounded-xl bg-[#FF6B00] hover:bg-[#FF8533] disabled:opacity-50 text-black font-bold text-sm transition-all flex items-center gap-2 shrink-0 active:scale-95"
            >
              <span>{t('warroom.send')}</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      ) : (
        /* Kanban Board View */
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {(['backlog', 'in_progress', 'review', 'done'] as const).map((statusKey) => {
            const columnTasks = tasks.filter((t) => t.status === statusKey);
            const statusLabel =
              statusKey === 'backlog'
                ? t('warroom.kanban.backlog')
                : statusKey === 'in_progress'
                ? t('warroom.kanban.in_progress')
                : statusKey === 'review'
                ? t('warroom.kanban.review')
                : t('warroom.kanban.done');

            return (
              <div key={statusKey} className="flex flex-col gap-3 p-3 rounded-xl bg-black/40 border border-white/5">
                <div className="flex items-center justify-between text-xs font-mono text-white/50 border-b border-white/10 pb-2">
                  <span className="uppercase">{statusLabel}</span>
                  <span className="px-1.5 py-0.5 rounded bg-white/10 text-white font-bold">
                    {columnTasks.length}
                  </span>
                </div>

                <div className="space-y-2">
                  {columnTasks.map((task) => (
                    <div
                      key={task.id}
                      className="p-3 rounded-lg bg-[#141419] border border-white/10 hover:border-[#FF6B00]/40 transition-colors flex flex-col gap-2"
                    >
                      <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border w-fit uppercase ${getAgentColor(task.agentRole)}`}>
                        {task.agentRole}
                      </span>
                      <p className="text-xs font-medium text-white/90">
                        {isRTL ? task.titleAr : task.title}
                      </p>
                      {task.filesCount && (
                        <div className="flex items-center gap-1 text-[10px] font-mono text-white/40">
                          <FileCode className="w-3 h-3 text-[#FF6B00]" />
                          <span>{task.filesCount} files generated</span>
                        </div>
                      )}
                    </div>
                  ))}
                  {columnTasks.length === 0 && (
                    <div className="py-8 text-center text-xs font-mono text-white/20">
                      Empty
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
