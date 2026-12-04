---
name: devanity-work-a-task
description: Take one Devanity Track task from ready to a merged change - pull it, start it, build to its brief, name the change as its implements reference and let the merge deliver it, or hand it back with what holds it. Use when asked to work, pull, pick up, continue or finish a task in a Devanity project.
license: Apache-2.0
metadata:
  author: naturali.ai
  homepage: https://naturali.ai/docs/devanity/method#a-tasks-life
---

# Work a task

Before you start: the `devanity` skill, and the project's id. The states and
the moves are in `get-workflow`; the order and closing rules are in
https://naturali.ai/docs/devanity/method#order-and-closing.

## 1. Pull, never pick

1. `get-next-task` with the `project_id`; add `within` a milestone's id when
   you work toward that outcome. Take what it answers: the order is computed
   from priority, what each task frees and age, so choosing another by taste
   is reordering a person's priorities.
2. `get-task` and read the brief whole: `objective`, `purpose`, `acceptance`,
   `validation`. The acceptance is what you build to; the validation is what
   you will have to observe at the end, so know now where and how you will
   observe it.
3. Stop before starting when the brief does not fit one delivery, or you
   cannot tell how the validation would be observed. Say why in a `note` and
   send it back through `devanity-write-a-brief`; do not start a guess.
4. `transition-task` with `start` and an `idempotency_key`. On
   `TASK_TRANSITION_CONFLICT` another worker took it: pull again.

## 2. Do exactly the brief

- Build to the acceptance and nothing beside it. Work you find on the way is a
  new task (`devanity-write-a-brief`), linked by what must close first only
  when it truly must.
- A choice the brief, the repository's rules or the process do not answer is
  not yours: `devanity-decide`. Keep working on what the choice does not
  touch; if nothing is left, `requeue` the task: it waits on the decision,
  blocked, and the next pull takes it once the decision closes.
- Name the change as you open it: `add-task-reference` with `kind`
  `implements`, its URL (the pull request) and a `note` saying what it does
  against the acceptance, in one or two sentences a reviewer can check. The
  merge finds the task by that reference.

## 3. Hand over

Who moves the task next depends on the project's process (`get-project`);
https://naturali.ai/docs/devanity/method#a-tasks-life says who makes each move.

- **`review` `none`, no `protected_paths`:** do not `deliver`. The merge of the
  change you named delivers the task. Leave it in `in_progress` and stop; never
  wait for the merge, and never deliver a change that has not merged.
- **`review` `none`, with `protected_paths`:** once the change merges,
  `deliver` with `changed_paths`, every path it changes (`[]` for none). A
  refusal for a protected path means a person integrates it: `escalate` and
  say so.
- **`review` `agent` or `person`:** `propose` with `changed_paths` once the
  change is ready, and leave the review to someone who did not write it
  (`devanity-review-and-validate`).

## 4. Closing is someone else's

Delivered is not in effect: the task waits in `validating` until its
validation is observed
([Delivered is not in effect](https://naturali.ai/docs/devanity/track#layer-2--process)).
Observing it and closing are `devanity-review-and-validate`'s; the process's
`close` says whether you, the implementer, may close at all. Never stay in a
run to wait for the effect: a later pass finds the task in `validating`.

## Stopping early

A task stays in `in_progress` only while a change it names waits to merge.
Otherwise hand it back with `requeue` when someone else can take it as it
stands, or `escalate` when it needs a person, and say in the `note` what is
done, what is not and what holds it.
