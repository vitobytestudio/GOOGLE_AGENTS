export type Language = 'en' | 'ar';

export type CommerceNodeFocus =
  | 'overview'
  | 'inventory'
  | 'analytics'
  | 'offline_cloud'
  | 'ai_agent';

export interface CommerceModule {
  id: CommerceNodeFocus;
  number: string;
  titleEn: string;
  titleAr: string;
  summaryEn: string;
  summaryAr: string;
  metricValue: string;
  metricLabelEn: string;
  metricLabelAr: string;
  spanWide?: boolean;
}

export interface AiParsedField {
  labelEn: string;
  labelAr: string;
  value: string;
}

export interface AiPromptScenario {
  id: string;
  mode: 'voice' | 'text' | 'security';
  tabEn: string;
  tabAr: string;
  inputTypeEn: string;
  inputTypeAr: string;
  promptEn: string;
  promptAr: string;
  voiceDuration?: string;
  requiresConfirmation: boolean;
  isBlocked: boolean;
  agentReplyEn: string;
  agentReplyAr: string;
  guardrailNoteEn: string;
  guardrailNoteAr: string;
  parsedFields: AiParsedField[];
  commitSuccessEn?: string;
  commitSuccessAr?: string;
}

export interface ComparisonRow {
  criterionEn: string;
  criterionAr: string;
  legacyEn: string;
  legacyAr: string;
  sayyerEn: string;
  sayyerAr: string;
}
