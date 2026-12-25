---
name: devanity-tick
description: Run one unattended pass over a Devanity project - validate, review, take the next ready task to its change, then stop with what waits on a person. Use when a routine or a person asks to run a tick, a pass or the routine on a Devanity project.
license: Apache-2.0
metadata:
  author: naturali.ai
---

# Tick

One pass, then stop. Never wait on a merge, a deploy, a release, a person or a refusal: give each item one action, save it on the task (a move's `note`, `add-task-reference`), and leave the rest to the next tick.

1. `get-project`: the process, its queue limits and `implementations_per_tick`.
   - `merge` is `devanity`: `sync-task-merges` once.
2. Validate each `validating` task (`list-tasks`, oldest first) as `devanity-review-and-validate` says.
3. If `review` is `agent`: review each `in_review` task you did not implement, as `devanity-review-and-validate` says.
4. With `protected_paths`: `deliver` your `in_progress` tasks whose latest change merged after their last `rework`, if any, as `devanity-work-a-task` says.
5. Keep each open change mergeable: for each `in_progress` or `awaiting_human` task you implemented whose latest `implements` pull request is open, read its mergeability and checks on its head.
   - It conflicts with its base: merge the base in, keep both sides' intent, run the repository's checks and push. Never rebase or force-push.
   - A check fails because of the change: fix it and push.
6. Work up to `implementations_per_tick` tasks, first yours sent back by `rework`, then `ready` ones, as `devanity-work-a-task` says, stopping at its hand-over. More than 1: one child agent per task.
   - The task's repository cannot be added here: `requeue` with a `note` naming it, and stop pulling.
   - `start` refused because a queue is full: work only the ready bugs, refactors and releases (`list-tasks` `state` `ready`, `type` `bug`, `refactor` or `release`), then stop pulling.
7. Open decisions as `devanity-decide` says. Never answer one or set a priority.
8. End with: what you closed, handed over or sent back (task ids), and what waits on a person: open decisions, tasks sent back whose implementer is not you, `awaiting_human` tasks, `validating` tasks you could not close and why.
