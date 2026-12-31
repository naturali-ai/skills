<p align="center">
  <img src="./.github/readme-banner.jpg" alt="naturali skills: teach your coding agent to build with naturali" width="100%">
</p>

# naturali.ai skills

[Agent Skills](https://agentskills.io) in three plugins:

| Plugin | For | MCP server |
| --- | --- | --- |
| [`naturali`](plugins/naturali) | Building, running and auditing AI agents on [naturali.ai](https://naturali.ai) | `https://api.naturali.ai/mcp` |
| [`devanity`](plugins/devanity) | Delivering a product's work with [Devanity](https://naturali.ai/devanity/docs/) | `https://mcp.naturali.ai/devanity` |
| [`experts`](plugins/experts) | Building an [Expert](https://naturali.ai/experts/docs/) and putting it in your app | `https://mcp.naturali.ai/experts` |

## naturali

Each skill is one atomic module taken from the
[naturali.ai tutorials](https://naturali.ai/docs/tutorials): the commands
that deliver one result, reusable on their own. A module several tutorials
share (create an agent, run a generation, settle an approval) is one skill.

Resources are declared in one formation template, `naturali.yaml`:
`naturali-deploy-a-formation` owns validate, deploy, plan and update, and every
other skill adds its resources to that template. Actions that are not state
(generating, uploading bytes, searching, approving, starting a run) are curl
calls, with the CLI command and SDK method named beside each.

## Install

Claude Code:

```bash
/plugin marketplace add naturali-ai/skills
/plugin install naturali@naturali-skills
/plugin install devanity@naturali-skills
/plugin install experts@naturali-skills
```

Any agent that reads Agent Skills: copy the directories under
`plugins/<plugin>/skills/` into its skills folder (for Claude Code,
`~/.claude/skills/`).

Any client that reads [Agent Plugins](https://agent-plugins.org/specification):
each `plugins/<plugin>/` is one, with `plugin.json`, its skills and its MCP
server in `mcp.json`.

Every naturali skill expects a `nat_sk_…` project API key in `NATURALI_TOKEN`.

### Skills

Start with `naturali` and `naturali-deploy-a-formation`; each skill's **Before
you start** names the skills that produce what it needs.

<!-- skills:start -->
| Skill | Does |
| --- | --- |
| [`naturali`](plugins/naturali/skills/naturali/SKILL.md) | The API, auth, clients and modules at a glance; start here. |
| [`naturali-create-a-project`](plugins/naturali/skills/naturali-create-a-project/SKILL.md) | A project to deploy into, its id as `PROJECT`. |
| [`naturali-deploy-a-formation`](plugins/naturali/skills/naturali-deploy-a-formation/SKILL.md) | Write, validate, deploy, plan, update and tear down `naturali.yaml`. |
| [`naturali-deploy-from-github-actions`](plugins/naturali/skills/naturali-deploy-from-github-actions/SKILL.md) | A formation planned on each pull request and deployed on merge. |
| [`naturali-enable-naturali-models`](plugins/naturali/skills/naturali-enable-naturali-models/SKILL.md) | Every managed model, no vendor account or credential. |
| [`naturali-bring-your-own-model-key`](plugins/naturali/skills/naturali-bring-your-own-model-key/SKILL.md) | A provider on your own vendor credential. |
| [`naturali-create-an-agent`](plugins/naturali/skills/naturali-create-an-agent/SKILL.md) | An agent, versioned on every change. |
| [`naturali-run-a-generation`](plugins/naturali/skills/naturali-run-a-generation/SKILL.md) | One answer from an agent, in the background or inline. |
| [`naturali-read-a-run`](plugins/naturali/skills/naturali-read-a-run/SKILL.md) | What a run was asked, called, returned and cost. |
| [`naturali-return-structured-output`](plugins/naturali/skills/naturali-return-structured-output/SKILL.md) | Replies as a validated JSON object. |
| [`naturali-stop-storing-conversation-content`](plugins/naturali/skills/naturali-stop-storing-conversation-content/SKILL.md) | An agent whose prompts and replies are never stored. |
| [`naturali-give-an-agent-an-http-tool`](plugins/naturali/skills/naturali-give-an-agent-an-http-tool/SKILL.md) | An agent that calls an HTTP endpoint. |
| [`naturali-run-tools-in-your-own-code`](plugins/naturali/skills/naturali-run-tools-in-your-own-code/SKILL.md) | A tool your own code runs, the generation paused until it answers. |
| [`naturali-call-a-tool-directly`](plugins/naturali/skills/naturali-call-a-tool-directly/SKILL.md) | A tool tested on its own, with no agent or model. |
| [`naturali-gate-a-tool-with-guardrails`](plugins/naturali/skills/naturali-gate-a-tool-with-guardrails/SKILL.md) | Small tool calls run, large ones wait for a person. |
| [`naturali-settle-an-approval`](plugins/naturali/skills/naturali-settle-an-approval/SKILL.md) | A held action approved, edited or rejected. |
| [`naturali-make-a-file-searchable`](plugins/naturali/skills/naturali-make-a-file-searchable/SKILL.md) | A file turned into a searchable document. |
| [`naturali-answer-from-images-and-audio`](plugins/naturali/skills/naturali-answer-from-images-and-audio/SKILL.md) | Answers from uploaded photos and voice recordings. |
| [`naturali-search-knowledge`](plugins/naturali/skills/naturali-search-knowledge/SKILL.md) | The passages a question retrieves, ranked. |
| [`naturali-ground-an-agent-in-documents`](plugins/naturali/skills/naturali-ground-an-agent-in-documents/SKILL.md) | An agent that answers from the project's documents. |
| [`naturali-give-an-agent-long-term-memory`](plugins/naturali/skills/naturali-give-an-agent-long-term-memory/SKILL.md) | An agent that remembers facts across conversations. |
| [`naturali-let-an-agent-write-memories`](plugins/naturali/skills/naturali-let-an-agent-write-memories/SKILL.md) | An agent that saves what it is asked to remember. |
| [`naturali-limit-what-an-agent-may-do`](plugins/naturali/skills/naturali-limit-what-an-agent-may-do/SKILL.md) | An agent the platform refuses some actions to. |
| [`naturali-connect-a-discord-channel`](plugins/naturali/skills/naturali-connect-a-discord-channel/SKILL.md) | An agent answering Discord direct messages. |
| [`naturali-connect-an-x-channel`](plugins/naturali/skills/naturali-connect-an-x-channel/SKILL.md) | An agent answering X Chat direct messages. |
| [`naturali-sign-in-with-a-provider`](plugins/naturali/skills/naturali-sign-in-with-a-provider/SKILL.md) | Sign-in with an OAuth provider, one actor per account. |
| [`naturali-recognise-one-user-across-channels`](plugins/naturali/skills/naturali-recognise-one-user-across-channels/SKILL.md) | A channel address and your app speaking as one actor. |
| [`naturali-converse-in-a-session`](plugins/naturali/skills/naturali-converse-in-a-session/SKILL.md) | A multi-turn conversation, read back turn by turn. |
| [`naturali-replay-a-turn`](plugins/naturali/skills/naturali-replay-a-turn/SKILL.md) | A bad answer re-answered on its exact history. |
| [`naturali-roll-out-an-agent-version`](plugins/naturali/skills/naturali-roll-out-an-agent-version/SKILL.md) | A new version served to a share of traffic, then promoted. |
| [`naturali-gate-a-rollout-on-an-eval`](plugins/naturali/skills/naturali-gate-a-rollout-on-an-eval/SKILL.md) | A rollout that promotes only after its eval passes. |
| [`naturali-build-an-eval-dataset`](plugins/naturali/skills/naturali-build-an-eval-dataset/SKILL.md) | Test cases, hand-written and from real traffic. |
| [`naturali-score-an-agent-change`](plugins/naturali/skills/naturali-score-an-agent-change/SKILL.md) | A pass/fail verdict on an agent change. |
| [`naturali-score-open-ended-answers`](plugins/naturali/skills/naturali-score-open-ended-answers/SKILL.md) | Free-text replies graded against a rubric. |
| [`naturali-orchestrate-several-agents`](plugins/naturali/skills/naturali-orchestrate-several-agents/SKILL.md) | Several agents chained into one run. |
| [`naturali-branch-an-orchestration`](plugins/naturali/skills/naturali-branch-an-orchestration/SKILL.md) | An orchestration that routes on a classification. |
| [`naturali-pause-a-run-for-a-human-decision`](plugins/naturali/skills/naturali-pause-a-run-for-a-human-decision/SKILL.md) | An orchestration run that waits for a person. |
| [`naturali-model-a-process-as-a-workflow`](plugins/naturali/skills/naturali-model-a-process-as-a-workflow/SKILL.md) | A process where an agent drafts and a person reviews. |
| [`naturali-run-an-agent-on-a-schedule`](plugins/naturali/skills/naturali-run-an-agent-on-a-schedule/SKILL.md) | An agent that runs on a cron schedule. |
| [`naturali-declare-a-playbook`](plugins/naturali/skills/naturali-declare-a-playbook/SKILL.md) | A playbook of steps, a case per subject, filled and read back. |
| [`naturali-fill-a-case-per-client`](plugins/naturali/skills/naturali-fill-a-case-per-client/SKILL.md) | An agent filling each client's case in conversation. |
| [`naturali-chain-playbooks-across-cases`](plugins/naturali/skills/naturali-chain-playbooks-across-cases/SKILL.md) | Cases that read each other, refreshed when one changes. |
| [`naturali-cap-project-spend`](plugins/naturali/skills/naturali-cap-project-spend/SKILL.md) | A token budget on the whole project. |
| [`naturali-attribute-spend-to-end-users`](plugins/naturali/skills/naturali-attribute-spend-to-end-users/SKILL.md) | Spend split per end user. |
| [`naturali-cap-spend-per-end-user`](plugins/naturali/skills/naturali-cap-spend-per-end-user/SKILL.md) | A token budget for each end user. |
| [`naturali-invite-a-colleague`](plugins/naturali/skills/naturali-invite-a-colleague/SKILL.md) | A teammate added to the project by email. |
<!-- skills:end -->

## Devanity

The method behind Devanity's Track, one skill per role. Each skill teaches the
judgment no guard can check and links the
[public docs](https://naturali.ai/devanity/docs/method) for the rest; what the
process refuses is left to the process.

<!-- devanity-skills:start -->
| Skill | Does |
| --- | --- |
| [`devanity`](plugins/devanity/skills/devanity/SKILL.md) | What Devanity enforces, the habits every role keeps; start here. |
| [`devanity-work-a-task`](plugins/devanity/skills/devanity-work-a-task/SKILL.md) | A task pulled, delivered and closed on its observed validation. |
| [`devanity-write-a-brief`](plugins/devanity/skills/devanity-write-a-brief/SKILL.md) | Tasks, milestones and dependencies, refined to ready. |
| [`devanity-decide`](plugins/devanity/skills/devanity-decide/SKILL.md) | A choice no rule answers: opened, joined, answered, applied. |
| [`devanity-review-and-validate`](plugins/devanity/skills/devanity-review-and-validate/SKILL.md) | Someone else's change approved or reworked, its effect observed. |
| [`devanity-tick`](plugins/devanity/skills/devanity-tick/SKILL.md) | One unattended pass over a project, for a routine; it never waits. |
| [`devanity-me`](plugins/devanity/skills/devanity-me/SKILL.md) | What only the person can move, five items at most. |
| [`devanity-setup`](plugins/devanity/skills/devanity-setup/SKILL.md) | A project, its repository, the agents' connection and a routine running the tick. |
<!-- devanity-skills:end -->

## Experts

An Expert, from its playbook to your app. Each skill teaches the choices an
agent gets wrong and links the guides for the rest.

<!-- experts-skills:start -->
| Skill | Does |
| --- | --- |
| [`experts`](plugins/experts/skills/experts/SKILL.md) | An Expert built, tested and debugged over MCP; start here. |
| [`experts-ui`](plugins/experts/skills/experts-ui/SKILL.md) | The Expert in your app: sign-in, chat, your own views beside it and your theme. |
<!-- experts-skills:end -->

See the components in the [Storybook](https://naturali.ai/experts/storybook/); the docs are
[Experts'](https://naturali.ai/experts/docs/) and
[experts-ui's](https://github.com/naturali-ai/experts/blob/main/docs/README.md).

## Contributing

A naturali skill draws on its tutorial steps (`metadata.source`), the module
pages and the `<Type>ResourceProperties` schemas in the formations spec; a
Devanity skill on the Devanity docs and contract
([`https://naturali.ai/devanity/openapi.json`](https://naturali.ai/devanity/openapi.json)),
which `scripts/validate.mjs` fetches to check every tool and value a Devanity
skill cites. When they change, change the skill. `scripts/validate.mjs` parses every `SKILL.md` front matter as YAML, as
installers do, and runs in CI.

Descriptions stay under 512 characters: every installed skill's description
is in every session's context.

```bash
npm ci
npm run validate
```

The site publishes every naturali skill at
`https://naturali.ai/.well-known/agent-skills/` on its next deploy, read
from `plugins/naturali/skills`.
