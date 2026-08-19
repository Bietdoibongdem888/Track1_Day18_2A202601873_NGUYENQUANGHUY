export interface TranscriptSection {
  id: string;
  sectionNumber: string;
  title: string;
  content: string;
  keyTerms: string[];
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  sourceSectionId: string;
  sourceSectionNumber: string;
  sourceQuote: string;
  certaintyLevel: 'high' | 'medium' | 'low';
  certaintyScore: number;
  userEdited?: boolean;
  userFlagged?: boolean;
}

export interface NoteBullet {
  id: string;
  text: string;
  sourceSectionId: string;
  sourceSectionNumber: string;
  sourceQuote: string;
  certaintyLevel: 'high' | 'medium' | 'low';
  certaintyScore: number;
  included: boolean;
  userEdited?: boolean;
  compactDiffAdded?: string;
  compactDiffRemoved?: string;
}

export interface DiffActionLog {
  id: string;
  timestamp: string;
  actionType: 'GENERATE' | 'EDIT' | 'DELETE' | 'RESTORE' | 'FLAG_ERROR';
  description: string;
  previousValue?: string;
  newValue?: string;
}

export type OptionType = 'A' | 'B' | 'C';

export interface UserScenario {
  title: string;
  course: string;
  topic: string;
  situation: string;
  task: string;
  desiredOutcome: string;
  disclaimer: string;
}
