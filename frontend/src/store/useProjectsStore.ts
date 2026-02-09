import { create, type StateCreator } from "zustand";
import { type Project, type AIContext } from "../types/ai";
import { type AIAction } from "../types/actions";
import { PROJECTS } from "../data/projects";

/* ---------- STATE ---------- */

export type ProjectsState = {
  allProjects: Project[];
  visibleProjects: Project[];
  selectedProjectId: string | null;
  lastAIMessage: string | null;
  aiContext: AIContext;
};

/* ---------- ACTIONS ---------- */

export type ProjectsActions = {
  executeCommand: (action: AIAction) => void;
  updateAIContext: (ctx: Partial<AIContext>) => void;
};

/* ---------- STORE TYPE ---------- */

export type ProjectsStore = ProjectsState & ProjectsActions;

/* ---------- STORE IMPLEMENTATION ---------- */

type SetState = Parameters<StateCreator<ProjectsStore>>[0];
const storeCreator: StateCreator<ProjectsStore> = (set: SetState) => ({
  allProjects: PROJECTS,
  visibleProjects: PROJECTS,
  selectedProjectId: null,
  lastAIMessage: null,
  aiContext: {
    lastOpenedProjectId: undefined,
    lastMentionedProjectIds: [],
  },

  updateAIContext: (ctx) =>
    set((state) => ({ aiContext: { ...state.aiContext, ...ctx } })),

  executeCommand: (action: AIAction) => {
    set((state) => {
      switch (action.action) {
        case "NEEDS_CLARIFICATION":
          return {
            ...state,
            lastAIMessage: action.reason,
          };

        case "FILTER_PROJECTS": {
          const filtered = state.allProjects.filter((p) => {
            if (action.params.type && p.type !== action.params.type)
              return false;
            if (action.params.status && p.status !== action.params.status)
              return false;
            if (action.params.year && p.year !== action.params.year)
              return false;
            if (
              action.params.titleContains &&
              !p.title
                .toLowerCase()
                .includes(action.params.titleContains.toLowerCase())
            )
              return false;
            return true;
          });

          return {
            visibleProjects: filtered,
            lastAIMessage: null,
          };
        }

        case "SORT_PROJECTS": {
          const sorted = [...state.visibleProjects].sort((a, b) =>
            action.params.order === "latest"
              ? b.year - a.year
              : a.year - b.year,
          );

          return {
            visibleProjects: sorted,
            lastAIMessage: null,
          };
        }

        case "OPEN_PROJECT": {
          let project = null;

          if (action.params.projectId) {
            project = state.allProjects.find(
              (p) => p.id === action.params.projectId,
            );
          }

          if (!project && action.params.latest) {
            project = [...state.allProjects].sort((a, b) => b.year - a.year)[0];
          }

          if (!project && action.params.titleContains) {
            const matches = state.allProjects.filter((p) =>
              p.title
                .toLowerCase()
                .includes(action.params.titleContains!.toLowerCase()),
            );

            if (matches.length === 1) {
              project = matches[0];
            }

            if (matches.length > 1) {
              return {
                ...state,
                lastAIMessage:
                  "Which project did you mean? Please be more specific.",
              };
            }
          }

          if (!project && action.params.type) {
            const matches = state.allProjects.filter(
              (p) => p.type === action.params.type,
            );

            if (matches.length === 1) {
              project = matches[0];
            }

            if (matches.length > 1) {
              return {
                ...state,
                lastAIMessage:
                  "There are multiple projects of that type. Can you clarify?",
              };
            }
          }

          if (!project) {
            return {
              ...state,
              lastAIMessage: "I couldn't find a matching project.",
            };
          }

          return {
            ...state,
            selectedProjectId: project.id,
            lastAIMessage: null,
            aiContext: {
              ...state.aiContext,
              lastOpenedProjectId: project.id,
              lastMentionedProjectIds: [project.id],
            },
          };
        }

        case "RESET_FILTERS":
          return {
            visibleProjects: state.allProjects,
            selectedProjectId: null,
            lastAIMessage: null,
          };

        default:
          return state;
      }
    });
  },
});

export const useProjectsStore = create<ProjectsStore>(storeCreator);
