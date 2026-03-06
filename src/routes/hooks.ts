import { Hono } from "hono";
import { handleSessionEnd } from "../handlers/session-end";
import type { SessionEndEvent } from "../types/hooks";

const hooks = new Hono();

hooks.post("/session-end", async (c) => {
  const event = await c.req.json<SessionEndEvent>();
  await handleSessionEnd(event);
  return c.json({ success: true });
});

export { hooks };
