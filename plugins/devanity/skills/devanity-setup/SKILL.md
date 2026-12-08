---
name: devanity-setup
description: Set Devanity up for a person - the project and its process, the repository, the agents' connection and a scheduled routine running the tick. Use when a person asks to set up, configure, connect or schedule Devanity, or to create a routine that runs the tick on a project.
license: Apache-2.0
metadata:
  author: naturali.ai
  homepage: https://naturali.ai/docs/devanity/get-started
---

# Setup

Ask the person for each value; never pick one for them.

1. Project: `list-projects`. Its `process` is `null`: `setup-project` with the values the person chose (`review`, `merge`, `close`, `protected_paths`, `brief_fields`, `rework_limit`, `awaiting_human_limit`, `open_decisions_limit`, `implementations_per_tick`); omitted ones take their default. Set up already: change it with `update-process`, as the person.
2. Repository, for every one the project's tasks change. The person:
   - installs the naturali GitHub App on it and grants it to the project (naturali console, Repositories);
   - turns on "Allow auto-merge" (GitHub, Settings, General);
   - optionally, requires a merge queue on the default branch (GitHub rules or branch protection).
3. Agents: add the MCP server `https://mcp.naturali.ai/devanity` to the client. Sign in with naturali, or send an API key: a project's key reaches only that project.
4. Routine, in the client's scheduler:
   - Connectors: the Devanity MCP server, on a key of the project.
   - Repositories: every one its tasks change.
   - Prompt, as plain text, never a slash command: "Run the Devanity tick on project" and the id, plus "within" and the milestone id if the person gave one.
   - Schedule: the cadence the person gave.
5. Check:
   - `get-project` answers the process.
   - With `merge` `devanity`, on each repository: name a test pull request `implements` on a task with `add-task-reference`, then `get-task`. `payload.merge.status` is `merged`, `queued` or `auto_merge_enabled`; on `not_merged`, show the person its `reason` and `message`.
   - Run the routine once now and show its report.
