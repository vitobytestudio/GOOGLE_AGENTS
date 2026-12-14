export type AgentRole = 'architect' | 'frontend' | 'backend' | 'qa' | 'devops';

export interface Agent {
  id: string;
  role: AgentRole;
  name: string;
  nameAr: string;
  title: string;
  titleAr: string;
  specialty: string;
  specialtyAr: string;
  color: string;
  avatarBg: string;
  status: 'idle' | 'thinking' | 'coding' | 'reviewing' | 'completed' | 'ready';
}

export interface AgentMessage {
  id: string;
  agentId: string;
  agentRole: AgentRole;
  agentName: string;
  content: string;
  contentAr?: string;
  timestamp: string;
  type: 'thought' | 'plan' | 'code' | 'review' | 'system' | 'deploy';
  affectedFiles?: string[];
  executionTimeMs?: number;
}

export interface ProjectFile {
  path: string;
  name: string;
  language: 'typescript' | 'javascript' | 'html' | 'css' | 'json' | 'markdown' | 'dockerfile' | 'yaml';
  content: string;
}

export interface KanbanTask {
  id: string;
  title: string;
  titleAr: string;
  agentRole: AgentRole;
  status: 'backlog' | 'in_progress' | 'review' | 'done';
  filesCount?: number;
}

export interface BYOIConfig {
  githubToken: string;
  githubUsername: string;
  githubRepo: string;
  cloudflareToken: string;
  cloudflareAccountId: string;
  cloudflareProject: string;
  selectedModel: 'opencode-free' | 'deepseek-coder' | 'qwen-coder' | 'ollama-local' | 'gemini-flash';
  localOllamaUrl: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  files: ProjectFile[];
  tasks: KanbanTask[];
  messages: AgentMessage[];
  status: 'ready' | 'generating' | 'synced' | 'deployed';
  githubUrl?: string;
  cloudflareUrl?: string;
}

export interface UserWorkspace {
  id: string;
  name: string;
  email: string;
  activeProjectId: string;
  projects: Project[];
  byoi: BYOIConfig;
}
