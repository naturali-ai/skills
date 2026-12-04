---
name: devanity-tick
description: Run one unattended pass over a Devanity project - close what you can validate, review what waits on an agent, take the next ready task to delivery, then stop with what waits on a person. Use when a routine or a person asks to run a tick, a pass or the routine on a Devanity project.
license: Apache-2.0
metadata:
  author: naturali.ai
  homepage: https://naturali.ai/docs/devanity/method
---

# Tick

Before you start: the `devanity` skill, and the project's id. A tick is one
pass over the project, then stop. Nobody is watching it, so **a pass never
waits**: on a merge, a deploy, a person or a refusal. What cannot move now
moves on a later pass, or waits on a person in Track.

## 1. Read the project

`get-project` for its process: the review level and the limits of the queue a
person drains. A queue at its limit refuses `start`; the pass still validates
and reviews.

## 2. Validate what is in effect

For each task in `validating` (`list-tasks` with `state: validating`), oldest
first: observe its validation and close it or send it back, as
`devanity-review-and-validate` says. When `close` is refused because you
implemented the task, leave it: it waits for another actor. That ends the
step for that task, not the pass.

## 3. Review what waits on an agent

When the process's review level is `agent`, review each task in `in_review`
you did not author, as `devanity-review-and-validate` says.

## 4. Take the next ready task to delivery

Take at most the cap: 1 task a pass unless the caller gave `max_tasks`.

1. Pull and work each task as `devanity-work-a-task` says (`get-next-task`,
   with `within` when the caller named a milestone), up to its hand-over: the
   change opened and named as the task's `implements` reference, or proposed
   for review.
2. Stop the task there. Never wait for a merge or a deploy: the merge delivers
   the task, and a later pass finds it in `validating` and does step 2. Where
   the process has `protected_paths`, a task of yours whose change merged is
   delivered first, as that skill says.
3. With a cap of 1, work the task yourself. Above 1, hand each task to its own
   child agent that follows `devanity-work-a-task`; never take two at once in
   one context.
4. The work is in a repository this session does not have: add that
   repository. When it cannot be added, `requeue` the task with a `note` naming
   the repository, and end the pass: taking the next task instead would reorder
   the person's priorities.
5. `start` refused because a queue is full: stop pulling; the pass goes on to
   step 5.

## 5. Never decide

A choice no rule answers is opened as `devanity-decide` says and left open.
Never answer a decision and never set a priority: those are a person's, even
in a pass no person watches.

## 6. End with what waits on a person

The pass's last message lists, briefly: what it closed, delivered or sent back
(each task's id), and what now waits on a person: open decisions, tasks in
`awaiting_human`, tasks in `validating` this pass could not close and why.
Every fact a later pass needs is already in Track, through a move's `note`.
