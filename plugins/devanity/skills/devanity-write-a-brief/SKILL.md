---
name: devanity-write-a-brief
description: Turn a need into Devanity Track records - a task with a brief that closes on an observable validation, a milestone for an outcome, the dependencies between them - and refine it to ready. Use when asked to create, file, split, plan or refine work in a Devanity project.
license: Apache-2.0
metadata:
  author: naturali.ai
  homepage: https://naturali.ai/docs/devanity/method#records
---

# Write a brief

Before you start: the `devanity` skill. What each record is and how records
relate: https://naturali.ai/docs/devanity/method#records and
https://naturali.ai/docs/devanity/method#relations.

## 1. Pick the record

- **A task** is one delivery: one change and the validation it closes on.
  When the need takes two changes that can each be checked on their own, it
  is two tasks.
- **A milestone** (`create-task` with `kind: milestone`) is an outcome with no
  work of its own: create it, then make each task that reaches it a
  dependency of it. Use one when several tasks serve one end state someone
  will ask about.
- **A release** is a task too: each task it ships depends on it.
- **A choice** nobody has made is a decision, not a task: `devanity-decide`.

Before creating, `list-tasks` and `list-decisions` for the same intent; a
second record for one intent splits its history.

## 2. Write the brief

`get-project` names the fields the process requires (`brief_fields`). The
server checks that each one is there; only you can make each one true:

| Field | Write | Not |
| --- | --- | --- |
| `objective` | The end state, as a fact about the product once done | The steps to get there |
| `purpose` | Why it matters: what goes wrong, or who waits, without it | A restatement of the objective |
| `acceptance` | What a reviewer checks the change against, each item checkable | "Works well", "is clean" |
| `validation` | Where and how the effect is observed once it is in effect, by someone who did not write it | "Merged", "CI green", unless that is the effect |

Add `scope`: the parts of the product the task acts on. It is how work is
filtered and which decisions bind the task.

Write the brief so a worker with only the task, and no conversation, can
deliver and close it ([D8 Mission](https://ttoss.dev/docs/product/product-development/principles/achieving-decentralized-control#d8-the-principle-of-mission-specify-the-end-state-its-purpose-and-the-minimal-possible-constraints)).
Leave out the how unless a constraint forces it.

## 3. Wire the dependencies

`add-task-dependency` makes `task_id` wait on `depends_on_task_id`. Add one
only when the task cannot start, or cannot be validated, before the other
closes; an ordering preference is not a dependency. A task split from
another, or left to do by another's change, is not a dependency either: say
so in its `purpose`.

## 4. Refine

`transition-task` with `refine` once the brief is complete. Leave a task in
`backlog` while any field is a guess; a ready task is a promise that it can be
started now.

Never set `priority`: it is a person's assertion of cost of delay
([Cost of delay orders the work](https://naturali.ai/docs/devanity/track#layer-1--mechanism)).
