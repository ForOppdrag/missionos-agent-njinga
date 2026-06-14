import type { NjingaInput, NjingaOutput, AgentContext, AgentResult, NjingaTaskType } from "./types";

export type { NjingaInput, NjingaOutput, AgentContext, AgentResult, NjingaTaskType };
export { NJINGA_TASK_TYPES } from "./types";

/**
 * Njinga — Growth & Market Signals Lead
 *
 * Identifies market trends and generates content drafts for LinkedIn,
 * Instagram, TikTok and Facebook. Proposes growth recommendations and
 * credibility actions for the Oppdrag brand and its expert community.
 *
 * ⚠️  requiresHumanReview is ALWAYS true for Njinga.
 * Njinga never publishes directly — all content drafts require
 * human approval before any social action is executed.
 * X/Twitter connector is deliberately excluded.
 *
 * Supports form mode, chat mode, and manual task mode.
 *
 * Licensed implementation — available via the MissionOS platform.
 * Contact: team@oppdrag.tech | https://oppdrag.tech/missionos
 */
export async function runNjingaAgent(
  _input: NjingaInput,
  _context?: AgentContext,
  _userId?: string
): Promise<AgentResult<NjingaOutput>> {
  throw new Error(
    "Njinga requires a MissionOS license. See https://oppdrag.tech/missionos"
  );
}

export async function runNjingaChat(params: {
  message: string;
  conversationId?: string;
  context?: AgentContext;
  userId?: string;
}): Promise<{ conversationId: string; reply: string; requiresHumanReview: true }> {
  void params;
  throw new Error(
    "Njinga chat mode requires a MissionOS license. See https://oppdrag.tech/missionos"
  );
}

export async function runNjingaTask(params: {
  taskType: NjingaTaskType;
  instruction: string;
  input: NjingaInput;
  context?: AgentContext;
  userId?: string;
}): Promise<AgentResult<NjingaOutput>> {
  void params;
  throw new Error(
    "Njinga task mode requires a MissionOS license. See https://oppdrag.tech/missionos"
  );
}

/**
 * Create a social draft via Njinga.
 * The draft is stored as SocialPostDraft and a SocialActionRequest is created
 * with status "pending". A human must approve before any publish action executes.
 */
export async function createNjingaSocialDraft(_params: {
  provider: "linkedin" | "instagram" | "tiktok" | "facebook";
  format: "text" | "image" | "video" | "carousel";
  instruction: string;
  context?: AgentContext;
  userId?: string;
}): Promise<{ draftId: string; actionRequestId: string; requiresHumanReview: true }> {
  throw new Error(
    "Njinga social draft requires a MissionOS license. See https://oppdrag.tech/missionos"
  );
}
