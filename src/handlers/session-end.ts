import type { SessionEndEvent } from "../types/hooks";

export async function handleSessionEnd(event: SessionEndEvent): Promise<void> {
  console.log("[SessionEnd] Session ended:", {
    sessionId: event.sessionId,
    workingDirectory: event.workingDirectory,
    durationMs: event.durationMs,
    timestamp: event.timestamp,
  });
}
