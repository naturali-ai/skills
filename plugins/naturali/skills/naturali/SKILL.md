---
name: naturali
description: Build, run and audit AI agents on naturali.ai over its REST API, CLI, TypeScript SDK or MCP server. Use when a task involves naturali.ai, an agent that must answer on WhatsApp, Discord or X, grounding an agent in uploaded documents, gating it with guardrails or human approvals, scoring a change with evals, or reading back what an agent generated and what it cost.
license: Apache-2.0
metadata:
  author: naturali.ai
  homepage: https://naturali.ai
  openapi: https://naturali.ai/openapi.json
---

# naturali.ai

naturali.ai is one API for the whole lifecycle of an agent: configure and
version it, give it knowledge and tools, put it on WhatsApp, Discord or X, and read
back every generation it ran with its cost and the decisions behind it. The
app, the CLI and the TypeScript SDK are thin clients over the same OpenAPI
contract, so anything a person can do an agent can do over HTTP.

Reach for this when the job is to **operate** an agent, not to make one model
call. For a single completion against a single model, a vendor's own API is
simpler.

## Ground truth

Read these before guessing at a path or a field. Everything else in this file is
a summary of them.

- <https://naturali.ai/openapi.json> — the whole `v1` contract, one OpenAPI
  3.0.3 document. Every operation has a unique `operationId`, typed schemas and
  a typed error body.
- <https://naturali.ai/llms.txt> — what the product is and when to use it.
- <https://naturali.ai/docs/llms-full.txt> — every module guide and tutorial
  inlined. Any docs page is Markdown when `.md` is appended to its URL.
- <https://naturali.ai/pricing.md> — plans and how model credits work.

## Authenticate

Base URL `https://api.naturali.ai`; every path carries the `/v1` prefix.

```
Authorization: Bearer <token>
```

The token is a project API key (`nat_sk_…`) minted in the app at
<https://app.naturali.ai>, or a session token from the auth module. Most
resources live under a project: `/v1/projects/{project_id}/…`. Every project
resource needs the `member` role; `admin` covers membership, project settings
and pause.

Errors are `{ "error": { "code", "message", "details" or "meta" } }`; a run's
error carries `generation_id` and `trace_id` in `meta`. A `402
insufficient_credit` means the account's prepaid balance is negative; a `403
plan_limit_reached` or `plan_feature_not_included` names the plan ceiling hit;
a `429` from an enforced quota carries `Retry-After` in seconds, as does
`429 too_many_requests` past 3,000 requests per IP address in 5 minutes.

## The shape of every task

1. **Project.** `POST /v1/projects`, or list the caller's with
   `GET /v1/projects`. Everything below is scoped to its id.
2. **Declare the system.** Providers, secrets, agents, tools, knowledge,
   channels, evals, triggers and the rest go in one formation template,
   deployed with `POST /v1/projects/{project_id}/formations`;
   `…/formations/plan` shows what an edit will change before it is applied.
   Each resource also has its own routes, for a one-off change when no
   template is wanted.
3. **Model.** Either a `naturali_ai_provider` with a `default_model` (the
   managed offering, no credential) or the caller's own credential as a
   `secret` plus an `ai_provider` naming it. `GET /v1/models` lists the managed
   catalog; a model has one public name, `model`.
4. **Agent.** An `agent` with an `ai_provider_id` (or `model_route_id`),
   `instructions`, and optionally `tool_bindings` and `knowledge_config`
   (which also names memory stores). Agents are versioned: a change is a new
   version, and a release is promoted, not edited.
5. **Generate.** `POST /v1/projects/{project_id}/agents/{agent_id}/generate`
   with `messages`; it answers `202` and runs in the background, or add
   `?wait=true` for the result inline. For a multi-turn thread use `conversations` or `sessions`
   and pass `agent_id` in the body.
6. **Read back.** `GET …/generations/{generation_id}` for status and cost;
   `…/transcript` for the answer and each tool call; `activity`, filtered by
   `generation_id`, for the approvals and actions behind it; `audit-log` for
   the project-wide record.

Minimal generation:

```bash
curl -X POST "https://api.naturali.ai/v1/projects/$PROJECT/agents/$AGENT/generate?wait=true" \
  -H "Authorization: Bearer $NATURALI_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "messages": [{ "role": "user", "content": "What is our refund window?" }] }'
```

## Task skills

Each task has its own skill with the exact calls; load it rather than working
from this summary. Each one that creates a resource adds it to the template that
`naturali-deploy-a-formation` deploys.

| Task | Skills |
| --- | --- |
| Set up | `naturali-create-a-project`, `naturali-deploy-a-formation`, `naturali-deploy-from-github-actions`, `naturali-enable-naturali-models`, `naturali-bring-your-own-model-key`, `naturali-invite-a-colleague` |
| Shape an agent | `naturali-create-an-agent`, `naturali-return-structured-output`, `naturali-stop-storing-conversation-content` |
| Run and debug | `naturali-run-a-generation`, `naturali-converse-in-a-session`, `naturali-read-a-run`, `naturali-replay-a-turn` |
| Tools | `naturali-give-an-agent-an-http-tool`, `naturali-run-tools-in-your-own-code`, `naturali-call-a-tool-directly` |
| Knowledge and memory | `naturali-make-a-file-searchable`, `naturali-answer-from-images-and-audio`, `naturali-search-knowledge`, `naturali-ground-an-agent-in-documents`, `naturali-give-an-agent-long-term-memory`, `naturali-let-an-agent-write-memories` |
| Control | `naturali-gate-a-tool-with-guardrails`, `naturali-settle-an-approval`, `naturali-limit-what-an-agent-may-do` |
| Channels | `naturali-connect-a-discord-channel`, `naturali-connect-an-x-channel` |
| End users | `naturali-sign-in-with-a-provider`, `naturali-recognise-one-user-across-channels` |
| Evaluate and release | `naturali-build-an-eval-dataset`, `naturali-score-an-agent-change`, `naturali-score-open-ended-answers`, `naturali-roll-out-an-agent-version`, `naturali-gate-a-rollout-on-an-eval` |
| Automate | `naturali-orchestrate-several-agents`, `naturali-branch-an-orchestration`, `naturali-pause-a-run-for-a-human-decision`, `naturali-model-a-process-as-a-workflow`, `naturali-run-an-agent-on-a-schedule` |
| Cases | `naturali-declare-a-playbook`, `naturali-fill-a-case-per-client`, `naturali-chain-playbooks-across-cases` |
| Spend | `naturali-cap-project-spend`, `naturali-attribute-spend-to-end-users`, `naturali-cap-spend-per-end-user` |

## Modules, by what they are for

| Need | Module(s) | Notes |
| --- | --- | --- |
| Answer from documents | `files`, `documents`, `ingestion-rules`, `knowledge` | Upload, let ingestion chunk and embed, attach the knowledge base to the agent; `knowledge/search` queries it directly |
| Call external systems | `tools`, `secrets` | HTTP and MCP tools; credentials as secrets, referenced by id |
| Remember across conversations | `memory-stores`, `memories` | Attach a memory store to the agent |
| Talk to people | `channels`, `channel-routes`, `addresses` | WhatsApp, Discord and X; routing by surface and sender; erasure per address |
| Know who is talking | `actors`, `oauth-clients`, `oauth-connections` | One actor per end user; sign in with a provider and call its API on their behalf |
| Keep application data | `collections` | Keyed JSON items an agent reads and writes, no embedding |
| Gate what an agent may do | `guardrails`, `approvals`, `exceptions`, `policies` | Guardrails evaluate every attached action; an approval parks a generation until a human answers; a policy in an agent's or trigger's `policy_ids` caps what its runs may do |
| Prove a change | `evaluations` (`datasets`, `evals`) | Score a version against a dataset before promoting it |
| Automate | `workflows`, `tasks`, `orchestrations`, `triggers` | Triggers fire on a schedule, an event or a manual fire; orchestrations run multi-step graphs |
| Fill structured cases | `playbooks`, `deciders` | A playbook's case per subject recomputes only what a changed input reaches; deciders answer fixed question sets |
| Bound spend | `quotas` | The caller's own caps on requests, tokens or `cost_usd`; enforced with a `429` |
| Failover | `model-routes` | Ordered fallback across providers |
| Provision everything at once | `formations` | Declare resources in one template; `plan` before `create` |

## Clients

- CLI: `npm install -g @naturali/cli`, then `naturali --help`. Every route is a
  command named after its `operationId`, e.g. `naturali create-agent-generation`.
- SDK: `npm install @naturali/sdk`; `new NaturaliClient({ token })`, methods
  grouped by module (`naturali.agents.createAgentGeneration(...)`).
- MCP: `https://api.naturali.ai/mcp`, Streamable HTTP, OAuth 2.0 with PKCE and
  dynamic client registration. Every REST operation is reachable by name through the `search`,
  `describe` and `call` tools.

## Rules of thumb

- Prefer the ids the API returns over anything remembered; list before you
  assume.
- Do not send `project_id` in a body when it is already in the path.
- A generation that needs a tool result the platform cannot produce stops with
  a pending tool call; hand the output back on the `tool-outputs` route.
- Read the generation and its trace before deciding a run failed for the reason
  you expect.
