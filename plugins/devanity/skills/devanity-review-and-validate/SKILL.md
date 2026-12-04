---
name: devanity-review-and-validate
description: Judge someone else's change on a Devanity Track task - review it against the acceptance and approve or send it back, or observe its validation once it is in effect and close it or send it back with what was seen. Use when a task is in_review or validating, or asked to review, verify, check or validate one.
license: Apache-2.0
metadata:
  author: naturali.ai
  homepage: https://naturali.ai/docs/devanity/principles#5-the-author-never-verifies-its-own-work
---

# Review and validate

Before you start: the `devanity` skill. Why the judge is never the author:
https://naturali.ai/docs/devanity/principles#5-the-author-never-verifies-its-own-work.

## Find the work

`get-next-task` with `state: in_review` to review, or `state: validating` to
validate. Read the task from Track, not from the author's account of it:
`get-task` for the brief and the change, `get-task-history` for every move and
its note. Judged through the author's reasoning, a change is checked for what
they meant, not for what they built.

## Review: does the change meet the acceptance?

1. Read the change itself (each `implements` URL in the task's
   `payload.references`), against each item of `acceptance`. Judge the change,
   not the note beside it.
2. Every item met: `approve`, with a `note` naming what you checked.
3. Any item not met: `rework`, with a `note` stating each finding as what is
   wrong and where. Never fix it yourself: a reviewer who patches is the
   author of the patch, and nobody reviews it.
4. A finding the acceptance cannot settle (the brief is wrong, a product
   choice is open) is not a rework: `devanity-decide`, or `escalate` with why.

Review is not validation: approving says the change is right, not that it
works where it runs.

## Validate: is the effect in effect?

1. Do exactly what `validation` says, where it says. A merged change, green
   checks or a deploy log are not the effect unless the validation names them.
2. Seen: `close`, with the observation as the `note`: what you ran, where, and
   what came back, so a reader can repeat it.
3. Not seen: `rework`, with what you observed instead. Never close on "mostly",
   and never reword the validation to fit.
4. Not observable until a release ships: make the task wait on the release
   task with `add-task-dependency`, and leave it in `validating`.
5. Not observable until a date (a metric over a week, a scheduled run):
   `set-task-hold` until then, with why as the `hold_reason`, and leave it in
   `validating`; a later pass takes it once the date passes.
6. Not observable by you at all: `escalate`, saying who or what can observe it.
