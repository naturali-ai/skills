---
name: devanity-work-a-task
description: Take one ready Devanity Track task to its change - pull it, start it, build to its acceptance, name the pull request as its implements reference and hand it over. Use when asked to work, pull, pick up or continue a task in a Devanity project.
license: Apache-2.0
metadata:
  author: naturali.ai
---

# Work a task

1. `get-next-task` with `project_id` (`within` for a milestone). Take what it returns. A task the person names: `get-task` it.
   - `ready`: take it.
   - `in_progress`, yours, its last `rework` (`get-task-history`) later than its latest `implements` reference: go to "A task sent back".
   - `in_progress` with a `payload.implemented_by` not yours: do not work it. Tell the person who holds it and ask; never build a second change.
   - Any other state: not worked here.
2. `get-task`. If the brief is more than one change, or you cannot tell how to observe `validation`, do not start: fix the brief (`devanity-write-a-brief`).
3. `transition-task` `start` with an `idempotency_key`. On `TASK_TRANSITION_CONFLICT`, go to 1.
4. Build to `acceptance` and nothing else.
   - Other work found: a new task (`devanity-write-a-brief`).
   - A choice nothing answers: `devanity-decide`. If nothing else is left, `requeue`.
5. Open the pull request, then `add-task-reference`: `kind` `implements`, its `url`, and a `note` saying in 1-2 sentences how it meets `acceptance`, then what you could not check.
6. Never merge a pull request or enable its auto-merge, even when the task's `payload.merge` says `not_merged`.
7. Hand over, by `get-project`'s process:
   - `review` `none`, no `protected_paths`: do nothing. The merge delivers the task. Never `deliver` it yourself.
   - `review` `none` with `protected_paths`: after the merge, `deliver` with `changed_paths` (`[]` for none). Refused for a protected path: `escalate`.
   - `review` `agent` or `person`: `propose` with `changed_paths`.
8. Stop. Never wait for the merge or a deploy. Validation and closing are `devanity-review-and-validate`.

## A task sent back

1. Read the `note` of its last `rework` (`get-task-history`).
2. Check each finding yourself against `acceptance`, `validation` and the change. It holds: fix it. It does not: leave the change as it is and keep the evidence.
3. Something to fix: push to the pull request, or open a new one if it merged, then hand over from step 5, with a `note` (the new reference's, or `propose`'s) answering each finding.
4. Nothing to fix: `propose` if the project reviews, else `deliver`, with the same `changed_paths` and a `note` giving the evidence for each finding. Refused: `escalate`.

## Stopping early

`requeue` if someone else can continue, `escalate` if it needs a person, with a `note`: what is done, what is not, what holds it.
