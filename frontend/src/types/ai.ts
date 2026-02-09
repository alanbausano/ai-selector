export type ProjectType = "frontend" | "ai" | "experiment";
export type ProjectStatus = "draft" | "finished";

export type Project = {
  id: string;
  title: string;
  type: ProjectType;
  status: ProjectStatus;
  year: number;
};

export type AIContext = {
  lastOpenedProjectId?: string;
  lastMentionedProjectIds?: string[];
  lastAIMessage?: string;
};
