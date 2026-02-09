import { type AIResponse } from "../types/actions";
const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

export async function interpretCommand(
  input: string,
  aiContext: unknown,
): Promise<AIResponse> {
  const res = await fetch(`${API_URL}/interpret`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ input, context: aiContext }),
  });

  return res.json();
}
