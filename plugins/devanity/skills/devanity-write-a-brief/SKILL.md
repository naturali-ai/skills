---
name: devanity-write-a-brief
description: Turn a need into Devanity Track records - a task whose brief closes on an observable validation, a milestone, the dependencies between them - and refine it to ready. Use when asked to create, file, split, plan or refine work in a Devanity project.
license: Apache-2.0
metadata:
  author: naturali.ai
---

# Write a brief

1. Look for the same intent: `list-tasks` with `labels` when you hold an exact key (a bug's fingerprint, an external id), `search-tasks` by subject, `list-decisions`. If one exists, use it. Never page through `list-tasks` for it.
2. Pick the record:
   - **Task**: one change and the validation it closes on. Two changes checkable on their own are two tasks.
   - **Milestone**: `create-task` with `kind: milestone`; then `add-task-dependency` with the milestone as `task_id` and each task that reaches it as `depends_on_task_id`.
   - **Release**: a task; each task it ships gets `add-task-dependency` on it with `kind` `effect`.
   - **A choice nobody made**: `devanity-decide`.
3. `create-task` with its `type` (required; `update-task` gives one to a task whose `type` is `null`), `labels` holding the exact key when you have one, and every field in `get-project`'s `brief_fields`, plus `scope`:
   - `objective`: the end state, as a fact about the product.
   - `purpose`: what goes wrong, or who waits, without it.
   - `acceptance`: items a reviewer can check against the change.
     - To improve a number (speed, cost, quality): today's value, the target, how to measure it, and what must not change.
     - From a drawing, screenshot or mockup: link the file itself, never only describe it, and say that what it does not mark stays as it is.
   - `validation`: where and how someone else observes the effect once it is live. Not "merged" or "CI green" unless that is the effect.
     - Make it observable with a tick's own tools and credentials: an API call on the deployed product, a log query, a GitHub read (pull request state, workflow run conclusion), a Track read.
     - A call no credential the tick holds can make: name the access it needs. One only an event can show (a real payment, the next deploy of a template): name the event. Neither can show it and tests prove the effect: `merged`.
     - Name the effect, never a run, pull request or deploy id; any later green run or deploy that contains the change counts.
     - Only a person can observe it (a signed-in screen, a visual check, a judgement): start it with `person:` and who.
   Write it for a worker who has only the task. Leave out the how.
4. `add-task-dependency` only when the task cannot start, or cannot be validated, before the other closes: `prerequisite` (the default) when it cannot start, `effect` when it can be built and delivered but not validated (its release, the bump that deploys it).
5. Check `validation` against `get-project`'s process: one that relies on a guard or setting the process does not have, rewrite.
6. A known open choice: open it with `devanity-decide` and link it to the task before `refine`.
7. `refine` once no field is a guess. Never set a priority.
