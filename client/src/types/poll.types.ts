export type ResponseMode = 'anonymous' | 'authenticated';

export interface Option {
  _id: string;
  text: string;
}

export interface Question {
  _id: string;
  text: string;
  options: Option[];
  isMandatory: boolean;
  type: 'single';
}

export interface Poll {
  _id: string;
  title: string;
  description?: string;
  creator: string;
  questions: Question[];
  responseMode: ResponseMode;
  expiresAt: string;
  isPublished: boolean;
  shareSlug: string;
  createdAt: string;
}

export interface PollAnalytics {
  totalResponses: number;
  lastResponseAt: string | null;
  questions: Array<{
    questionId: string;
    text: string;
    totalAnswers: number;
    options: Array<{
      optionId: string;
      text: string;
      count: number;
      percentage: number;
    }>;
  }>;
}