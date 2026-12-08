---
name: devanity-write-a-brief
description: Turn a need into Devanity Track records - a task whose brief closes on an observable validation, a milestone, the dependencies between them - and refine it to ready. Use when asked to create, file, split, plan or refine work in a Devanity project.
license: Apache-2.0
metadata:
  author: naturali.ai
---

# Write a brief

1. `list-tasks` and `list-decisions` for the same intent. If one exists, use it.
2. Pick the record:
   - **Task**: one change and the validation it closes on. Two changes checkable on their own are two tasks.
   - **Milestone**: `create-task` with `kind: milestone`; then `add-task-dependency` with the milestone as `task_id` and each task that reaches it as `depends_on_task_id`.
   - **Release**: a task; each task it ships gets `add-task-dependency` on it.
   - **A choice nobody made**: `devanity-decide`.
3. `create-task` with every field in `get-project`'s `brief_fields`, plus `scope`:
   - `objective`: the end state, as a fact about the product.
   - `purpose`: what goes wrong, or who waits, without it.
   - `acceptance`: items a reviewer can check against the change.
   - `validation`: where and how someone else observes the effect once it is live. Not "merged" or "CI green" unless that is the effect.
   Write it for a worker who has only the task. Leave out the how.
4. `add-task-dependency` only when the task cannot start, or cannot be validated, before the other closes.
5. `refine` once no field is a guess. A bug: fill every field from what you observed and `refine` it in the same run; never leave it in `backlog`. Never set a priority.
