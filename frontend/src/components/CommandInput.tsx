import { useEffect, useRef, useState } from "react";
import { TextField } from "@mui/material";
import { interpretCommand } from "../api/interpret";
import { useProjectsStore } from "../store/useProjectsStore";

export function CommandInput() {
  const aiContext = useProjectsStore((s) => s.aiContext);
  const [lastConfidence, setLastConfidence] = useState<number | null>(null);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const executeCommand = useProjectsStore((s) => s.executeCommand);
  const lastAIMessage = useProjectsStore((s) => s.lastAIMessage);

  useEffect(() => {
    inputRef.current?.focus();
  }, [lastAIMessage]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;

    try {
      const aiResponse = await interpretCommand(value, aiContext);

      setLastConfidence(aiResponse.confidence);
      // Always execute the action so state updates consistently
      executeCommand(aiResponse.action);

      // If confidence is low, show the AI message
      if (aiResponse.confidence < 0.8) {
        if (aiResponse.message) {
          // Store message via NEEDS_CLARIFICATION
          executeCommand({
            action: "NEEDS_CLARIFICATION",
            reason: aiResponse.message,
          });
        }
      }

      setValue("");
    } catch (err) {
      console.error("Failed to interpret command", err);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <TextField
        inputRef={inputRef}
        fullWidth
        placeholder="Type a command…"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        helperText={
          lastConfidence !== null
            ? `AI confidence: ${(lastConfidence * 100).toFixed(0)}%`
            : "Try: “open latest project”, “show frontend projects”"
        }
      />
    </form>
  );
}
