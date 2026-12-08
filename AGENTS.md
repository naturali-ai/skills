# AGENTS.md

Agent Skills for [naturali.ai](https://naturali.ai) and
[Devanity](https://naturali.ai/docs/devanity), packaged as one
[Agent Plugin](https://agent-plugins.org/specification) per directory under
`plugins/` and one Claude Code marketplace.

## Layout

| Path | What it is |
| --- | --- |
| `plugins/<plugin>/skills/<name>/SKILL.md` | One skill. `<plugin>` is the plugin's entry point; every other skill is named `<plugin>-…`. |
| `plugins/<plugin>/plugin.json`, `mcp.json` | The Agent Plugin manifest and the MCP server it bundles. |
| `plugins/devanity/contract.json` | Every tool and hyphenated value of Devanity's contract: what a devanity skill may cite. |
| `.claude-plugin/marketplace.json` | The Claude Code marketplace serving each plugin from `./plugins/<plugin>`. |
| `skills` | A link to `plugins/naturali/skills`, which naturali.ai publishes from. |
| `scripts/validate.mjs` | Every rule below that a machine can check; runs in CI. |

## Rules for a skill

- `name` equals its directory: lowercase letters, digits and single hyphens, at most 64 characters, and the plugin's name or `<plugin>-…`.
- `description` says when to use the skill, in at most 512 characters and with no angle brackets: every installed description is in every session's context.
- `license: Apache-2.0`.
- A skill stands alone: absolute links only, never into a private repository, and every `` `<plugin>-…` `` it names is a skill of its plugin.
- Never name the upstream runtime naturali runs on; say "naturali".

### naturali

- Resources go in the formation template owned by `naturali-deploy-a-formation`; actions that are not state are curl calls, with the CLI command and SDK method named beside each.
- A skill follows its tutorial (`metadata.source`), the module pages and the formations spec. When they change, change the skill.

### devanity

- Teach only the judgment the process does not enforce. What a guard refuses stays out; a rule that should be enforced and is not is a Devanity task, never a sentence in a skill.
- Setup a person does once (connecting a client, keys, a scheduled routine) goes on https://naturali.ai/docs/devanity, never in a skill.
- Say only what to do, as steps: no reasons, no links for why. Every line costs tokens on each load, here and in the MCP prompts that embed the skill.
- Every kebab-case name in backticks is a tool or value in `contract.json`, or a devanity skill.

## Before a pull request

```bash
npm ci
npm run validate
```

A new or renamed skill also gets its row in its plugin's README table. naturali.ai republishes every naturali skill at
`https://naturali.ai/.well-known/agent-skills/` on its next deploy.
