---
name: devanity-work-a-task
description: Take one Devanity Track task from ready to done - pull it, start it, deliver the change, observe its validation and close it, or hand it back with what holds it. Use when asked to work, pull, pick up, continue or finish a task in a Devanity project.
license: Apache-2.0
metadata:
  author: naturali.ai
  homepage: https://naturali.ai/docs/devanity/method#order-and-closing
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
- Record what you made as you make it: the change's URL (a pull request, a
  commit) in the payload's `change` key with `update-task`.

## 3. Deliver

- With the project's `review` at `none`, `deliver`; otherwise `propose` and
  leave the review to someone who did not write the change
  (`devanity-review-and-validate`).
- The `note` says what the change does against the acceptance, in one or two
  sentences a reviewer can check.
- A change on one of the project's protected paths is a person's to
  integrate: when the move is refused for it, `escalate` and say so.

## 4. Close on what you observed

Delivered is not in effect: a merged change, green checks or a passing test
suite are not the validation unless the brief's validation says exactly that
([Delivered is not in effect](https://naturali.ai/docs/devanity/track#layer-2--process)).

1. Observe the validation where it says: production, the published page, the
   tool's answer. When shipping waits on a release, the task waits in
   `validating` until the release task closes.
2. Seen as the brief describes: `close`, with the observation as the `note`:
   what you ran, where, and what came back. "Done" or "works" is not an
   observation.
3. Not seen: `rework`, with what you observed in the `note`, and go back to
   step 2. Never close on a partial result, and never edit the validation to
   match what you got.
4. Cannot observe it at all (no access, the effect is a person's to see):
   `escalate`, saying what is missing.

## Stopping early

Never leave a task `in_progress` without a note. Hand it back with `requeue`
when someone else can take it as it stands, or `escalate` when it needs a
person, and say in the `note` what is done, what is not and what holds it.
