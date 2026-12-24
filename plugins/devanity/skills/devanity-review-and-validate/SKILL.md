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
2. `validation` starts with `person:`: `escalate` at once, naming that person.
3. Do exactly what `validation` says, where it says. A merge, green checks or a deploy log count only if `validation` names them; a later green run or deploy that contains the change counts as the one it names.
4. Observed: `close`, `note`: what you ran, where, what came back.
5. Not observed: `rework`, `note`: what you saw. Never close on a partial result; never reword `validation`.
6. Waits on a release of its repository: `list-tasks` with `type` `release`.
   - One for that repository in `ready`: `add-task-dependency` with `kind` `effect` on it and on its bump task, and leave it.
   - None, or only ones past `ready`: create them, then the dependencies, and leave it:
     1. Release: `create-task` with `type` `release`, `repo`, `scope` and every `brief_fields` key. `objective`: the repository's next release published with every change merged since its last. `purpose`: the waiting task ids. `acceptance`: the release cut as the repository's release rules say. `validation`: the new version shown where those rules publish it, and the release commit's pipeline run green.
     2. Bump, when the release reaches where `validation` observes only through another repository's change: `search-tasks` for that bump, else `create-task` with `type` `release`, that `repo`, `scope` and every `brief_fields` key, then `refine` when it starts in `backlog`. `objective`: that repository deploys the new version. `acceptance`: its pins at the new version, as its rules say. `validation`: this task's, rerun after the bump deploys.
     3. `add-task-dependency`: the bump on the release (`prerequisite`); this task on the release and on the bump, each with `kind` `effect`.
7. Waits on a date or an event (the next real payment, deploy or template change): `set-task-hold` with `hold_until` (when to look again) and `hold_reason` naming it, and leave it in `validating`.
8. Needs a credential or access you lack: `escalate`, naming the person and the access to grant.
9. Nobody can observe it as written: `devanity-decide` on how it closes (`merged` when tests prove the effect, or a check someone can run).
10. `escalate` only for a person's act, named in the `note`.
