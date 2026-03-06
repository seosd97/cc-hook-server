/**
 * Claude Code Hooks event types
 */
export type HookEventName =
  | "SessionStart"
  | "SessionEnd"
  | "TaskStart"
  | "TaskEnd"
  | "InvokeModel"
  | "ToolResult"
  | "ToolCall"
  | "Notification"
  | "PromptSubmit";

/**
 * Base structure for all hook events
 */
export interface BaseHookEvent {
  eventName: HookEventName;
  timestamp: string;
  sessionId: string;
}

/**
 * SessionStart event payload
 */
export interface SessionStartEvent extends BaseHookEvent {
  eventName: "SessionStart";
  workingDirectory: string;
  claudeCodeVersion?: string;
}

/**
 * SessionEnd event payload
 */
export interface SessionEndEvent extends BaseHookEvent {
  eventName: "SessionEnd";
  workingDirectory: string;
  durationMs?: number;
}

/**
 * TaskStart event payload
 */
export interface TaskStartEvent extends BaseHookEvent {
  eventName: "TaskStart";
  taskId: string;
  parentTaskId?: string;
}

/**
 * TaskEnd event payload
 */
export interface TaskEndEvent extends BaseHookEvent {
  eventName: "TaskEnd";
  taskId: string;
  parentTaskId?: string;
}

/**
 * InvokeModel event payload
 */
export interface InvokeModelEvent extends BaseHookEvent {
  eventName: "InvokeModel";
  model?: string;
}

/**
 * ToolResult event payload
 */
export interface ToolResultEvent extends BaseHookEvent {
  eventName: "ToolResult";
  toolName: string;
  result?: unknown;
}

/**
 * ToolCall event payload
 */
export interface ToolCallEvent extends BaseHookEvent {
  eventName: "ToolCall";
  toolName: string;
  input?: unknown;
}

/**
 * Notification event payload
 */
export interface NotificationEvent extends BaseHookEvent {
  eventName: "Notification";
  message: string;
}

/**
 * PromptSubmit event payload
 */
export interface PromptSubmitEvent extends BaseHookEvent {
  eventName: "PromptSubmit";
  prompt: string;
}

/**
 * Union type for all hook events
 */
export type HookEvent =
  | SessionStartEvent
  | SessionEndEvent
  | TaskStartEvent
  | TaskEndEvent
  | InvokeModelEvent
  | ToolResultEvent
  | ToolCallEvent
  | NotificationEvent
  | PromptSubmitEvent;
