import { Router } from "express";
import Groq from "groq-sdk";
import { AIResponseSchema } from "../ai/schema.ts";
import { SYSTEM_PROMPT } from "../ai/prompt.ts";

const router = Router();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

router.post("/", async (req, res) => {
  const { input, context } = req.body;
  if (!input || typeof input !== "string") {
    return res.status(400).json({
      action: {
        action: "NEEDS_CLARIFICATION",
        reason: "Invalid input",
      },
      confidence: 0,
      message: "Please type a command I can understand.",
    });
  }

  const aiContextDescription = context
    ? `
Previous conversational context:
- Last opened project ID: ${context.lastOpenedProjectId ?? "none"}
- Last mentioned project IDs: ${
        context.lastMentionedProjectIds?.join(", ") ?? "none"
      }
`
    : "No previous conversational context.";

  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: `${SYSTEM_PROMPT}
      
      ${aiContextDescription}
      
      Rules for context:
      - If user says "that one" or "the previous", prefer lastOpenedProjectId
      - If no context exists, return NEEDS_CLARIFICATION
      `,
        },
        { role: "user", content: input },
      ],
      temperature: 0,
      response_format: { type: "json_object" },
    });

    const raw = completion.choices[0]?.message?.content;

    if (!raw) {
      return res.status(500).json({
        action: {
          action: "NEEDS_CLARIFICATION",
          reason: "Empty AI response",
        },
        confidence: 0,
        message: "I didn't get a response. Please try again.",
      });
    }

    let parsedJson: unknown;

    try {
      parsedJson = JSON.parse(raw);
    } catch {
      return res.status(500).json({
        action: {
          action: "NEEDS_CLARIFICATION",
          reason: "Invalid JSON from AI",
        },
        confidence: 0,
        message: "I had trouble understanding the command. Please rephrase.",
      });
    }

    const validated = AIResponseSchema.safeParse(parsedJson);

    if (!validated.success) {
      return res.status(500).json({
        action: {
          action: "NEEDS_CLARIFICATION",
          reason: "AI response did not match schema",
        },
        confidence: 0,
        message: "I'm not sure how to handle that yet.",
      });
    }

    res.json(validated.data);
  } catch (error) {
    console.error("AI interpretation error:", error);

    res.status(500).json({
      action: {
        action: "NEEDS_CLARIFICATION",
        reason: "Failed to interpret command",
      },
      confidence: 0,
      message: "Something went wrong while interpreting your command.",
    });
  }
});

export default router;
