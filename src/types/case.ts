export type ClueRole = "surface" | "direct" | "root" | "contributing";

export type EvidenceMediaType = "text" | "image" | "audio";

export interface CaseMeta {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  aircraft: string;
  route: string;
  location: string;
  themeId: string;
}

export interface EvidenceCategory {
  id: string;
  label: string;
  description: string;
}

export interface ClueItem {
  id: string;
  label: string;
  description: string;
  role: ClueRole;
  isKey: boolean;
}

export interface EvidenceItem {
  id: string;
  categoryId: string;
  title: string;
  mediaType: EvidenceMediaType;
  summary: string;
  content: string[];
  clueIds: string[];
}

export interface ReportOption {
  id: string;
  label: string;
}

export interface ReportQuestion {
  id: string;
  prompt: string;
  options: ReportOption[];
  correctOptionId: string;
  explanation: string;
}

export interface CaseData {
  meta: CaseMeta;
  briefing: string[];
  initialFacts: string[];
  evidenceCategories: EvidenceCategory[];
  clues: ClueItem[];
  evidence: EvidenceItem[];
  reportQuestions: ReportQuestion[];
}
