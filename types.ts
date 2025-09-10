import React from 'react';

export enum TabId {
  LEGAL_ANALYSIS = 'legal_analysis',
  CASE_RESEARCH = 'case_research',
  DOCUMENT_ANALYSIS = 'document_analysis',
  ANALYTICS_DASHBOARD = 'analytics_dashboard',
  LEGAL_TOOLS = 'legal_tools',
  SYSTEM_MANAGEMENT = 'system_management',
}

export interface Tab {
  id: TabId;
  label: string;
  // FIX: Use React.FC to match the type of the icon components.
  icon: React.FC<{ className?: string }>;
}

export interface Source {
  uri: string;
  title: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  sources?: Source[];
}

export interface DocumentAnalysisResult {
  summary: string;
  entities: { type: string; name: string }[];
  citations: string[];
}

export interface SystemStatus {
  api: 'online' | 'degraded' | 'offline';
  db: 'online' | 'offline';
}