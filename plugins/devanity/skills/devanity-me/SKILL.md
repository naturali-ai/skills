---
name: devanity-me
description: Show a person what only they can move in Devanity - open decisions, escalated tasks, work waiting in validating and queues at their limit - most important first, five items at most, without moving anything. Use when a person asks what is on them, what waits on them, or for their queue in a Devanity project.
license: Apache-2.0
metadata:
  author: naturali.ai
  homepage: https://naturali.ai/docs/devanity/method#who-decides
---

# Me

Before you start: the `devanity` skill. This skill only reads: it fires no
transition and answers no decision. The person moves each item; you say where.

## 1. Which projects

The project the person named, or every project from `list-projects` when they
named none.

## 2. Gather, in this order

1. **Open decisions** (`list-decisions` with `state: open`), oldest first. They
   hold tasks and count toward the queue a person drains. Moved with
   `answer-decision`, by a person only.
2. **Escalated tasks** (`list-tasks` with `state: awaiting_human`), oldest
   first, each with the `note` that escalated it (`get-task-history`). Moved by
   `resume`, after the person settles what the note asks.
3. **Waiting in validating** (`list-tasks` with `state: validating`), oldest
   first, each with its `implemented_by`. The implementer may not close its
   own work, and you cannot tell which actor is the person's own session, so
   show the implementer and let the person judge who closes. Moved by `close`
   or `rework`, as `devanity-review-and-validate` says.
4. **Queues at their limit**: from `get-project`, each limit the open decisions
   or escalated tasks have reached. While one is full, `start` is refused for
   every agent: that item outranks the rest of its project.

## 3. Show five

Most important first: a full queue, then decisions, then escalations, then
validating, each group oldest first. Stop at five items and say how many more
wait. Each item is one line: what it is (id and title), why it is on the
person, and the move or screen that clears it.

Nothing to show is an answer: say the projects are clear.
