# Njinga — Growth & Market Signals Lead

> **MissionOS AI Agent** · Part of the [Oppdrag](https://oppdrag.tech) platform

Njinga identifies market trends and generates content drafts for LinkedIn, Instagram, TikTok and Facebook. She proposes growth recommendations and credibility actions for the Oppdrag brand and its expert community. All content drafts require human approval — Njinga never publishes directly.

---

## Role

| Field | Value |
|-------|-------|
| **Agent key** | `njinga` |
| **Role (FR)** | Responsable Croissance & Signaux Marché |
| **Role (EN)** | Growth & Market Signals Lead |
| **Human review** | **Always required** |
| **Supported modes** | Form · Chat · Task |
| **LLM providers** | OpenAI · Anthropic · Mistral · Mock |
| **Social platforms** | LinkedIn · Instagram · TikTok · Facebook |

> ⚠️ **X/Twitter connector is deliberately excluded** from MissionOS social connectors.

---

## Input

```typescript
interface NjingaInput {
  topic: string;                              // Required (5–2000 chars)
  targetPlatforms?: SocialPlatform[];         // Default: ["linkedin"]
  tone?: "expert" | "storytelling" | "stats" | "insight";
  anonymizedContext?: string;                 // No PII, no client names
}
```

## Output

```typescript
interface NjingaOutput {
  marketSignals: string[];
  opportunities: string[];
  contentAngles: string[];
  linkedinPostDrafts: string[];
  instagramPostDrafts: string[];
  tiktokScriptDrafts: string[];
  credibilityActions: string[];
  growthRecommendations: string[];
  priorityScore: number;           // 0–100
  confidenceScore: number;
}
```

---

## Task Types

| Task | Description |
|------|-------------|
| `generate_linkedin_posts` | LinkedIn post drafts |
| `generate_instagram_posts` | Instagram caption drafts |
| `generate_tiktok_scripts` | TikTok script outlines |
| `generate_content_calendar` | Multi-platform content calendar |
| `identify_market_signals` | Market trends and signals |
| `propose_content_angles` | Content angles to explore |
| `analyze_opportunity` | Opportunity analysis |
| `prepare_growth_recommendations` | Ranked growth actions |

---

## Human Validation Workflow

1. Njinga generates content draft
2. `SocialPostDraft` created in DB with status `draft`
3. `SocialActionRequest` created with status `pending` and `requiresHumanReview: true`
4. Human reviews and **approves** via `/api/social/actions/[id]/approve`
5. Human **executes** via `/api/social/actions/[id]/execute`
6. Connector publishes via official platform API
7. All steps logged to `SocialAuditLog`

---

## Social Draft API

```bash
POST /api/agents/njinga/social-draft
{
  "provider": "linkedin",
  "format": "text",
  "instruction": "Post sur la compétence prouvée dans le conseil tech"
}

# Response
{
  "draftId": "draft_01j...",
  "actionRequestId": "req_01j...",
  "requiresHumanReview": true
}
```

---

## Repository scope

This public repository documents an agent interface in the MissionOS ecosystem. The proprietary implementation and platform runtime are not distributed here. API examples describe the platform contract, not a standalone hosted service or a verified performance benchmark.

Market signals and content drafts require source verification and human approval; do not treat generated statements as verified market research.

Related documentation: [Oppdrag.tech GitHub profile](https://github.com/ForOppdrag) · [Company website](https://oppdrag.tech/).

## License

`UNLICENSED` — Implementation is proprietary to [Oppdrag](https://oppdrag.tech).  
Contact **team@oppdrag.tech** to access the MissionOS platform.
