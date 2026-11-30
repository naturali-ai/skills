---
name: devanity-decide
description: Handle a choice no rule answers in a Devanity project - know when one is needed, find the rule or open decision that answers it, open a decision at its scope with options and a recommendation, relay a person's one-off or rule answer, and apply a rule once it is in effect. Use when work meets an open choice, or a person answers one.
license: Apache-2.0
metadata:
  author: naturali.ai
  homepage: https://naturali.ai/docs/devanity/decisions
---

# Decide

Before you start: the `devanity` skill. How decisions work:
https://naturali.ai/docs/devanity/decisions.

## 1. Is it a decision?

A decision is a choice that changes what gets built, and that neither the
brief, the repository's rules, the process's parameters nor a decider answers.
A choice the brief or a rule already makes is not open: implement it. One
nothing answers is never yours to make, however small.

Anything about what judges or instructs the agents, security, billing, data
loss or a public contract is always a person's.

## 2. Look for what answers it, in this order

Follow https://naturali.ai/docs/devanity/decisions#before-a-choice-goes-to-a-person:

1. **A rule**: the repository's instructions and checks, `get-project`'s
   process, a decider. Apply it.
2. **An open decision on the same question**: `list-decisions` with
   `state: open`. Make your task wait on it with `add-task-dependency`
   (`depends_on_task_id` is the decision's id). When unsure it is the same,
   join it: a mistaken join costs the person less than two decisions.
3. **A one-off decision on the same question** (`state: decided`, answered
   `one-off`): the choice recurs, so open a new decision that proposes a rule.
4. **Nothing**: open one.

## 3. Open it ready to answer

`open-decision` with an `idempotency_key`:

- `scope`: the smallest part of the product that holds every place the same
  choice comes up. When sibling parts share it, raise it to their common
  parent; never higher. When raising changes the question, offer both scopes
  as options ([scope](https://naturali.ai/docs/devanity/decisions#a-decision-is-made-at-its-scope)).
- `options`: two or more, each with what it gains and what it costs. An
  option nobody would pick is noise.
- `recommendation`: the option you would take and why, in a sentence; a
  person should be able to answer by agreeing.

Then `add-task-dependency` from every task it holds to the decision. Keep
working on what it does not hold (`devanity-work-a-task`).

## 4. Relay an answer

`answer-decision` is a person's act. Call it only to record an answer a person
gave you, in their words, never one you chose.

- `one-off` when the answer settles this case only. It closes the decision
  and frees the tasks.
- `rule` when the same choice will come up again; `rule` names where the rule
  will live (a repository path, the process, a decider). The decision waits in
  `applying` and the tasks stay held.

## 5. Apply a rule

Put the rule where it lives: a pull request for a repository rule, the
process's parameters, a decider. Once it is in effect (merged, deployed,
answering), `apply-decision` with `rule_ref` naming what shows it, such as the
merged pull request. The rule itself never links back to the decision.

A decision that reverses another is a new decision; never rewrite an answered
one. Devanity cancels a decision nothing open waits on; `cancel-decision` is
for one whose question no longer stands, with why as the `reason`.
