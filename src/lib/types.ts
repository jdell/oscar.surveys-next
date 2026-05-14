export enum QuestionType {
  Single = 0,
  Multiple = 1,
  Text = 2,
  Info = 3,
}

export interface SurveyAnswer {
  id: number;
  text: string;
}

export interface SurveyQuestion {
  id: number;
  text: string;
  type: QuestionType;
  answers: SurveyAnswer[];
}

export interface Survey {
  id: number;
  name: string;
  description?: string | null;
  questions: SurveyQuestion[];
  languageIso: string;
}

export interface SurveySubmission {
  token: string;
  selectedAnswerIds: number[];
  textResponses: { questionId: number; text: string }[];
}

export type SurveyLoadResult =
  | { kind: "ok"; survey: Survey }
  | { kind: "completed" }
  | { kind: "not-found" }
  | { kind: "error"; message: string };

export type AnswerValue = number | number[] | string | undefined;
export type AnswerMap = Record<number, AnswerValue>;

export type LanguageCode = "en" | "es";
