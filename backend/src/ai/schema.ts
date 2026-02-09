import { z } from "zod";

export const ProjectSelectorSchema = z.object({
  latest: z.boolean().optional(),
  type: z.enum(["frontend", "ai", "experiment"]).optional(),
  titleContains: z.string().optional(),
  reference: z.enum(["LAST_OPENED", "LAST_MENTIONED"]).optional(),
});

export const AIActionSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("OPEN_PROJECT"),
    params: ProjectSelectorSchema,
  }),
  z.object({
    action: z.literal("FILTER_PROJECTS"),
    params: z.object({
      type: z.string().optional(),
      status: z.string().optional(),
      year: z.number().optional(),
      titleContains: z.string().optional(),
    }),
  }),
  z.object({
    action: z.literal("SORT_PROJECTS"),
    params: z.object({
      order: z.enum(["latest", "oldest"]),
    }),
  }),
  z.object({
    action: z.literal("RESET_FILTERS"),
  }),
  z.object({
    action: z.literal("NEEDS_CLARIFICATION"),
    reason: z.string(),
  }),
]);

export const AIResponseSchema = z.object({
  action: AIActionSchema,
  confidence: z.number().min(0).max(1),
  message: z.string().nullish(),
});
