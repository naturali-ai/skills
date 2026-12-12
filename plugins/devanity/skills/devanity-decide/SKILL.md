---
name: devanity-decide
description: Handle a choice nothing answers in a Devanity project - find the rule or open decision that answers it, or open a decision with options and a recommendation; relay a person's answer; apply a rule once it is in effect. Use when work meets an open choice, or a person answers one.
license: Apache-2.0
metadata:
  author: naturali.ai
---

# Decide

A decision is a choice that changes what gets built and that neither the brief, the repository's rules, the process nor a decider answers. You never make one. Choices about what judges or instructs agents, security, billing, data loss or a public contract always go to a person.

1. Look, in order, and stop at the first hit:
   1. A rule (repository instructions and checks, `get-project`, a decider): apply it.
   2. `list-decisions` with `state: open` on the same question: `add-task-dependency` with the decision's id as `depends_on_task_id`. When unsure it is the same, join it.
   3. A `decided` `one-off` on the same question: open a decision that proposes a rule.
   4. Nothing: open one.
2. `open-decision` with an `idempotency_key`:
   - `question`.
   - `scope`: the smallest part of the product where the choice arises; the common parent when siblings share it; never higher.
   - `options`: two or more, each with what it gains and costs.
   - `recommendation`: the option and one sentence why.
3. `add-task-dependency` from every task it holds (`prerequisite`, the default). Keep working on what it does not hold.
4. Relay a person's answer, in their words only: `answer-decision` `one-off`, or `rule` naming where the rule lives. It answers as the person your connection signs in; refused, ask them to answer it in the app.
5. A `rule` answer: put the rule in place (a pull request, the process, a decider); once it is in effect, `apply-decision` with `rule_ref`.
6. Never change an answered decision: a reversal is a new one. `cancel-decision` only when the question no longer stands, with a `reason`.
