---
name: devanity-review-and-validate
description: Review a Devanity Track task's change against its acceptance and approve or rework it, or observe its validation and close or rework it. Use when a task is in_review or validating, or asked to review, verify, check or validate one.
license: Apache-2.0
metadata:
  author: naturali.ai
---

# Review and validate

Judge the task as Track holds it (`get-task`, `get-task-history`), never the author's account.

## Review

1. `get-next-task` with `state: in_review`.
2. Read each `implements` URL in `payload.references` against each `acceptance` item.
3. All met: `approve`, `note` naming what you checked. Any not met: `rework`, `note` listing each finding and where. Never fix it yourself.
4. The acceptance cannot settle it: `devanity-decide`, or `escalate` with why.

## Validate

1. `get-next-task` with `state: validating`.
2. Do exactly what `validation` says, where it says. A merge, green checks or a deploy log count only if `validation` names them.
3. Observed: `close`, `note`: what you ran, where, what came back.
4. Not observed: `rework`, `note`: what you saw. Never close on a partial result; never reword `validation`.
5. Waits on a release: `add-task-dependency` on the release task, and leave it.
6. Waits on a date: `set-task-hold` with `hold_until` and `hold_reason`, and leave it.
7. You cannot observe it: `escalate`, naming who can.
