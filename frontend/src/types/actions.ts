import type { Project } from "./ai";

export type FilterProjectsAction = {
  action: "FILTER_PROJECTS";
  params: {
    type?: string;
    status?: string;
    year?: number;
    titleContains?: string;
  };
};

export type OpenProjectAction = {
  action: "OPEN_PROJECT";
  params: {
    projectId?: string;
    titleContains?: string;
    type?: string;
    latest?: boolean;
  };
};

export type SortProjectsAction = {
  action: "SORT_PROJECTS";
  params: {
    order: "latest" | "oldest";
  };
};

export type ResetFiltersAction = {
  action: "RESET_FILTERS";
};

export type NeedsClarificationAction = {
  action: "NEEDS_CLARIFICATION";
  reason: string;
};

export type ProjectSelector = {
  latest?: boolean;
  type?: Project;
  titleContains?: string;
  reference?: "LAST_OPENED" | "LAST_MENTIONED";
};

export type AIAction =
  | FilterProjectsAction
  | SortProjectsAction
  | OpenProjectAction
  | ResetFiltersAction
  | NeedsClarificationAction;

export type AIConfidence = number; // 0 → 1

export type AIResponse = {
  action: AIAction;
  confidence: number;
  message?: string;
};

export type ClarificationPayload = {
  message: string; // Human-friendly
  options?: string[]; // Titles, short labels
  reason?: string; // Optional, for debugging
};
