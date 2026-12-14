---
name: devanity-decide
description: Handle a choice nothing answers in a Devanity project - find the rule or open decision that answers it, or open a decision with options and a recommendation; relay a person's answer; cancel one whose question no longer stands. Use when work meets an open choice, or a person answers one.
license: Apache-2.0
metadata:
  author: naturali.ai
---

# Decide

A decision is a choice that changes what gets built and that neither the brief, the repository's rules, the process nor a decider answers. You never make one. Choices about what judges or instructs agents, security, billing, data loss or a public contract always go to a person.

1. Look, in order, and stop at the first hit:
   1. A rule (repository instructions and checks, `get-project`, a decider): apply it.
   2. `list-decisions` with `state: pending` on the same question: `add-task-dependency` with its `dec_` id as `depends_on_task_id`. When unsure it is the same, join it.
   3. `list-decisions` with `state: completed` on the same question: follow its `answer`.
   4. Nothing: open one.
2. `open-decision`:
   - `title`.
   - `question`.
   - `scope`: the smallest part of the product where the choice arises; the common parent when siblings share it; never higher.
   - `options`: two or more, each with what it gains and costs.
   - `recommendation`: the option and one sentence why.
3. `add-task-dependency` from every task it holds, with its `dec_` id as `depends_on_task_id` (`prerequisite`, the default). Keep working on what it does not hold.
4. Relay a person's answer, in their words only: `answer-decision` with `answer` and `reasons`. It answers as the person your connection signs in; refused, ask them to answer it in the app.
5. Never change an answered decision: a reversal is a new one. `cancel-decision` only when the question no longer stands, with a `reason`.
