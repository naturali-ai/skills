---
name: devanity-me
description: Show a person what only they can move in Devanity - full queues, pending decisions, escalated tasks and work waiting in validating - five items at most, without moving anything. Use when a person asks what is on them or waits on them in a Devanity project.
license: Apache-2.0
metadata:
  author: naturali.ai
---

# Me

Read only: fire no transition, answer no decision.

1. Projects: the one named, else every project from `list-projects`.
2. Gather, oldest first within each:
   1. Full queues: limits in `get-project` that pending decisions or `awaiting_human` tasks reached. Until they drain, only a `bug`, `refactor` or `release` starts.
   2. Pending decisions: `list-decisions` with `state: pending`. Cleared by `answer-decision` or `cancel-decision`.
   3. Escalated: `list-tasks` with `state: awaiting_human`, with the escalating `note` (`get-task-history`). Cleared by `resume` or `cancel`.
   4. Validating: `list-tasks` with `state: validating`, with `implemented_by`. Cleared by `close` or `rework` from whoever the process's `close` allows.
3. Show at most five, in that order, one line each: id and title, why it is the person's, the move that clears it. Say how many more wait. Nothing: say the projects are clear.
