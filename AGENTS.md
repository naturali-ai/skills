# AGENTS.md

Agent Skills for [naturali.ai](https://naturali.ai),
[Devanity](https://naturali.ai/devanity/docs/) and
[Experts](https://naturali.ai/experts/docs/), packaged as one
[Agent Plugin](https://agent-plugins.org/specification) per directory under
`plugins/` and one Claude Code marketplace.

## Layout

| Path | What it is |
| --- | --- |
| `plugins/<plugin>/skills/<name>/SKILL.md` | One skill. `<plugin>` is the plugin's entry point; every other skill is named `<plugin>-…`. |
| `plugins/<plugin>/plugin.json`, `mcp.json` | The Agent Plugin manifest and the MCP server it bundles. |
| `.claude-plugin/marketplace.json` | The Claude Code marketplace serving each plugin from `./plugins/<plugin>`. |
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

### Devanity

- Teach only the judgment the process does not enforce. What a guard refuses stays out; a rule that should be enforced and is not is a Devanity task, never a sentence in a skill.
- Setup a person does once (the project, a client, keys, a scheduled routine) goes in `devanity-setup`, never in a role skill.
- Say only what to do, as steps: no reasons, no links for why. Every line costs tokens on each load, here and in the MCP prompts that embed the skill.
- Every kebab-case name in backticks is a tool (operationId in kebab-case) or hyphenated enum value of Devanity's contract, `https://naturali.ai/devanity/openapi.json`, or a Devanity skill.

### Experts

- Teach the choices an agent gets wrong and link the guide for the rest: the [Experts docs](https://naturali.ai/experts/docs/) and [experts-ui's](https://github.com/naturali-ai/experts/blob/main/docs/README.md). Never restate a guide's props, routes or fields.
- `experts-ui` follows the public API of `@naturali/experts-ui`. When it changes, change the skill.

## Before a pull request

```bash
npm ci
npm run validate
```

A new or renamed skill also gets its row in its plugin's README table. naturali.ai republishes every naturali skill at
`https://naturali.ai/.well-known/agent-skills/` on its next deploy.
