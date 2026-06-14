// ─── Njinga — Growth & Market Signals Lead ────────────────────────────────────
// Part of the MissionOS AI Agent Platform by Oppdrag
// IMPORTANT: requiresHumanReview is ALWAYS true for Njinga.
// Njinga never publishes directly — all drafts require human approval.

export type SocialPlatform = "linkedin" | "instagram" | "tiktok" | "facebook";
export type ContentTone = "expert" | "storytelling" | "stats" | "insight";

export interface NjingaInput {
  /** Topic or angle for the content (5–2000 chars) */
  topic: string;
  /** Target platforms for content generation */
  targetPlatforms?: SocialPlatform[];
  /** Content editorial tone */
  tone?: ContentTone;
  /** Anonymized context (no client names, no PII) */
  anonymizedContext?: string;
}

export interface NjingaOutput {
  /** Market signals and trends identified */
  marketSignals: string[];
  /** Business or content opportunities spotted */
  opportunities: string[];
  /** Content angles to explore */
  contentAngles: string[];
  /** LinkedIn post drafts (plain text, no markdown) */
  linkedinPostDrafts: string[];
  /** Instagram caption drafts */
  instagramPostDrafts: string[];
  /** TikTok video script outlines */
  tiktokScriptDrafts: string[];
  /** Actions to build credibility (speaking, writing, networking) */
  credibilityActions: string[];
  /** Growth recommendations ranked by priority */
  growthRecommendations: string[];
  priorityScore: number;
  confidenceScore: number;
}

export interface AgentContext {
  missionId?: string;
  expertId?: string;
  companyId?: string;
  freeTextContext?: string;
  source?: "manual_chat" | "form" | "admin" | "cockpit";
}

export interface AgentResult<T = Record<string, unknown>> {
  success: boolean;
  agentRunId: string;
  output: T;
  /** Always true for Njinga */
  requiresHumanReview: true;
  error?: string;
}

export const NJINGA_TASK_TYPES = [
  "generate_linkedin_posts",
  "generate_instagram_posts",
  "generate_tiktok_scripts",
  "generate_content_calendar",
  "identify_market_signals",
  "propose_content_angles",
  "analyze_opportunity",
  "prepare_growth_recommendations",
] as const;

export type NjingaTaskType = (typeof NJINGA_TASK_TYPES)[number];
