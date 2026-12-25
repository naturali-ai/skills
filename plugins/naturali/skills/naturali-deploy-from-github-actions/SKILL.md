---
name: naturali-deploy-from-github-actions
description: Plan a naturali.ai formation on every pull request and deploy it on merge with the naturali-ai/formation-action GitHub Action. Use to set up CI/CD, a deploy workflow or GitHub Actions for a formation or naturali.yaml, to replace a script that runs naturali update-formation or apply-formation in CI, or when the action fails on a delete, a missing NATURALI_TOKEN, an empty parameter or an action the API key may not perform.
license: Apache-2.0
metadata:
  author: naturali.ai
  source: https://naturali.ai/docs/clients/github-action
---

# Deploy from GitHub Actions

Outcome: a pull request shows what its template change would create, update and
delete, and merging it deploys the formation.

## Before you start

- `naturali.yaml`, committed to the repository and valid, from
  `naturali-deploy-a-formation`.
- The project id, from `naturali-create-a-project`.
- A `nat_sk_…` API key restricted to the project, saved by a person as the
  repository secret `NATURALI_TOKEN`. Never write it in the workflow or ask for
  it in chat. A key with policies must allow every action the template needs.

Look in `.github/workflows` and in the app's build scripts first. If something
already deploys the formation, replace it: two deployers race.

## 1. Choose how to name the formation

Pass exactly one:

| Input | When |
| --- | --- |
| `name` | No formation exists yet: the first deploy creates it, the next ones update it. |
| `formation-id` | One already exists. A wrong id fails; a wrong `name` creates a second formation. |

Find an existing one with CLI `naturali list-formations` · SDK
`naturali.formations.listFormations`:

```bash
curl -sS "https://api.naturali.ai/v1/projects/$PROJECT/formations" \
  -H "Authorization: Bearer $NATURALI_TOKEN"
```

## 2. Add the workflow

`.github/workflows/naturali.yml`:

```yaml
name: naturali

on:
  pull_request:
    paths: [naturali.yaml, .github/workflows/naturali.yml]
  push:
    branches: [main]
    paths: [naturali.yaml]
  workflow_dispatch:
    inputs:
      allow-deletes:
        description: Delete the resources the template no longer declares
        type: boolean
        default: false

permissions:
  contents: read

concurrency:
  group: naturali-${{ github.ref }}
  cancel-in-progress: false

jobs:
  formation:
    if: github.event_name == 'pull_request' || github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: naturali-ai/formation-action@v1
        with:
          mode: ${{ github.event_name == 'pull_request' && 'plan' || 'deploy' }}
          name: my-app              # or formation-id: form_…
          template: naturali.yaml
          allow-deletes: ${{ inputs.allow-deletes || false }}
        env:
          NATURALI_TOKEN: ${{ secrets.NATURALI_TOKEN }}
          NATURALI_PROJECT_ID: proj_V1StGXR8Z5jdHi6B
```

- Replace `main` with the repository's default branch, and list in `paths`
  every file the template reads with `{ file: … }`.
- Use `pull_request`, never `pull_request_target`: a template can read any file
  and environment variable of the step.
- In a workflow that also deploys the app, make it a job after the app
  (`needs:`) when a tool calls the app's endpoint, and before it when the app
  reads a resource the formation creates.

## 3. Pass parameters

Map each template parameter to an environment variable, never to a value:

```yaml
        with:
          parameters: |
            ApiToken=API_TOKEN
        env:
          API_TOKEN: ${{ secrets.API_TOKEN }}
```

An unset or empty variable is left out and named in the log, so the template's
`default` or `use_previous_value` applies. With neither, the plan answers `400
FORMATION_MISSING_PARAMETERS`.

## 4. Check the plan, then merge

Open a pull request with the workflow. The `formation` job's summary lists each
change; for a new formation, every resource is a `create`. An unexpected
`create` of everything means `name` matches no formation: use `formation-id`.

Merging deploys only when a file in the push `paths` changed. To deploy without
one: Actions, naturali, Run workflow.

## When it fails

| Message | Do |
| --- | --- |
| `Set NATURALI_TOKEN in the step's env` | The secret is not saved, or the pull request comes from a fork or Dependabot, which get no secrets. |
| `The template no longer declares …` | The deploy would delete those resources and applied nothing. Confirm with the person, then Run workflow with `allow-deletes` checked. Never set it to `true` in the file. |
| `The API key may not perform: …` | Add those actions to the key's policies, or use a key without policies. |
| `FORMATION_DEPLOY_IN_PROGRESS` | Another deploy outlasted `wait-minutes` (default 10). Run it again when that one ends. |
| `Deploy failed: …` | Read the formation's events, as `naturali-deploy-a-formation` does. |

A warning that a deploy left something over is a success: the template is
applied and a replaced or removed resource is still live. The next deploy tries
to delete it again.

A resource with `deletion_policy: retain` shows as a delete in the plan and
needs `allow-deletes`, but stays alive.

Done when the pull request's summary shows the plan and, after the merge, the
job on the default branch logs `Deployed form_…`.

## Related skills

- `naturali-deploy-a-formation` — write the template, and plan or deploy it by hand.
- `naturali-create-a-project` — the project the workflow deploys into.
