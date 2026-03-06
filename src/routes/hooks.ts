import { Hono } from "hono";
import { handleSessionEnd } from "../handlers/session-end";
import type { HookEvent } from "../types/hooks";

const hooks = new Hono();

hooks.post("/", async (c) => {
  const event = await c.req.json<HookEvent>();

  switch (event.eventName) {
    case "SessionEnd":
      await handleSessionEnd(event);
      break;
    default:
      console.log(`[Hook] Unhandled event: ${event.eventName}`);
  }

  return c.json({ success: true });
});

export { hooks };
