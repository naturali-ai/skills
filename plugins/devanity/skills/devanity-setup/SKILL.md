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

1. Project: `list-projects`. Its `process` is `null`: `setup-project` with the values the person chose (`review`, `close`, `protected_paths`, `brief_fields`, `rework_limit`, `awaiting_human_limit`, `open_decisions_limit`, `tasks_per_tick`); omitted ones take their default. Set up already: change it with `update-process`, as the person.
2. Repository: the person installs the naturali GitHub App on it and grants it to the project (naturali console, Repositories).
3. Agents: add the MCP server `https://mcp.naturali.ai/devanity` to the client. Sign in with naturali, or send an API key: a project's key reaches only that project.
4. Routine, in the client's scheduler:
   - Connectors: the Devanity MCP server, on a key of the project.
   - Repositories: every one its tasks change.
   - Prompt: the `tick` prompt with `project_id`, and `within` if the person gave one; a client without prompts gets "Run the devanity-tick skill on project" and the id.
   - Schedule: the cadence the person gave.
5. Check: `get-project` answers the process; run the routine once now and show its report.
