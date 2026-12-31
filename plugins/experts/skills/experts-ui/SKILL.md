---
name: experts-ui
description: Put a naturali Expert in a React or Next.js app with @naturali/experts-ui - install the handler and the page, register views the Expert opens beside the chat, organize them in sidebars and tabs, add modals, toasts, menus and empty states, replace parts of the layout, set theme and language, ask approval before the Expert acts, call tools from a screen, let naturali host the app with defineApp, upgrade the package. Use when code imports @naturali/experts-ui or an app needs an Expert's sign-in and chat.
license: Apache-2.0
metadata:
  author: naturali.ai
  homepage: https://github.com/naturali-ai/experts/blob/main/docs/README.md
---

# experts-ui

The guides are the source for every prop, route and hook. Open the one the task needs before writing code.

| Task | Guide |
| --- | --- |
| Write screens naturali hosts, with no server | [defineApp](https://github.com/naturali-ai/experts/blob/main/docs/guides/define-app.md) and [Expert apps](https://naturali.ai/docs/modules/expert-apps) |
| Install in Next.js | [Getting started](https://github.com/naturali-ai/experts/blob/main/docs/getting-started.md) |
| Configure the server routes and the key's permissions | [The handler](https://github.com/naturali-ai/experts/blob/main/docs/guides/handler.md) |
| Add an OAuth provider, call naturali as the person | [Sign-in](https://github.com/naturali-ai/experts/blob/main/docs/guides/sign-in.md) |
| Move the pages' paths, serve them under a base path | [ExpertsApp](https://github.com/naturali-ai/experts/blob/main/docs/guides/experts-app.md) |
| Add a view, replace or remove a part | [The layout and its slots](https://github.com/naturali-ai/experts/blob/main/docs/guides/layout.md) |
| Decide where a page or an action goes, and what an empty page says | [Navigation](https://github.com/naturali-ai/experts/blob/main/docs/guides/navigation.md) |
| Build your own layout or markup | [Compose your own page](https://github.com/naturali-ai/experts/blob/main/docs/guides/compose.md) |
| Ask the person before the Expert changes something | [Ask before changing something](https://naturali.ai/experts/docs/tutorials/ask-before-changing-something) and [the option](https://github.com/naturali-ai/experts/blob/main/docs/guides/approvals.md) |
| Call a naturali tool from a screen | [Tools from a screen](https://github.com/naturali-ai/experts/blob/main/docs/guides/tools.md) |
| Show, grant and sell credits | [Credits](https://github.com/naturali-ai/experts/blob/main/docs/guides/credits.md) |
| Change words or language | [Languages](https://github.com/naturali-ai/experts/blob/main/docs/guides/languages.md) |
| Change fonts, colors, corners | [Theme](https://github.com/naturali-ai/experts/blob/main/docs/guides/theme.md) |
| See a component and its states before using it | [Storybook](https://naturali.ai/experts/storybook/) |

## Choose who hosts it

| The app | Put it |
| --- | --- |
| Is the Expert, with screens that read and write its cases | On naturali: screens in a `defineApp` file, no server of yours |
| Needs code of its own on a server, or lives inside another product | In your React or Next.js app |

On naturali:

1. Declare an `expert_app` in the formation template, its `screens` naming the `defineApp` file. A deploy publishes it.
2. Keep server code, `next/*` and secrets out of the screens: the CLI refuses the first two, and everything in the bundle is public.
3. Bundle fonts and images as files: the page loads nothing from another site.
4. Never write a path by hand: the app is under `/app`. Link with `viewHref` or `openView`, and call the package's routes from `basePath` of `useExperts()`. The Expert's instructions do write one: start it with `/app`, as in `/app/projects/<id>/runs`.
5. Set `welcome_credits` when the Expert charges people: who has no credits account is refused.

## Install

- Use the highest level that fits: `<ExpertsApp/>`, then the parts inside `<ExpertsProvider>`, then the hooks.
- Keep the project API key and the session secret on the server, in the handler's config. Never give them a `NEXT_PUBLIC_` name or import `@naturali/experts-ui/server` from a client component.
- Render `<ExpertsApp/>` on a route that catches every path: its pages and each view have paths of their own.

## Add a view

A view is a screen of the app's own, such as a chart, a dataset or a project's runs. Choose what it needs by who opens it:

| Opened by | Give it |
| --- | --- |
| The Expert, beside the chat | `path`, `page` and `panel` |
| The Expert, as a full page | `path` and `page` |
| The person, from a sidebar | `path`, `page` and `nav` |
| Only a button of the app's | `panel`, and call `openPanel(id, params)` |

```tsx
const runsView: ExpertsView = {
  id: 'runs',
  title: 'Runs',
  path: '/projects/:project/runs',
  panel: Runs,
  page: Runs,
  parse: ({ project }) => (project && /^p_[a-z0-9]+$/.test(project) ? { project } : null),
};

<ExpertsApp views={[runsView]} />;
```

1. Give the view params that name the resource, never the data. The component fetches it with the person's access.
2. Check the params in `parse`: they come from a URL or the model. Authorize the read in the app's API; hiding a view is no permission.
3. Tell the Expert, in its instructions, when to link to the view and the exact URL to write, on the app's origin. Without it the Expert never opens the view.
4. Give people a way in besides the Expert: `nav` links the view's page in a sidebar; for a view with only a `panel`, add a button that calls `openPanel`.
5. Test it: ask the Expert something that should link to the view, and click the chip.

Keep a view's `path` once people use it: links in past conversations point to it.

## Organize the pages

Choose by what changes for the person, before writing the views:

| Changes | Use |
| --- | --- |
| The area of the app, with several pages of its own | Another sidebar, in `sidebars` |
| The subject, in the same area | A link in the sidebar, with the view's `nav` |
| The angle on the same subject | Tabs in one view, with the tab in the URL |
| Nothing: they look something up beside the chat | The side panel |
| The depth: one item of a list | A detail page |

1. Never replace `DataLink` or `SessionActions` to add a link: use `nav`.
2. Keep the main sidebar for what people use often; settings are one link, to a view whose `sidebar` is another one.
3. Leave a detail page out of `nav`, nest its path under its list's, and set its `sidebar`. Set `ownLayout` to title it with the item's name.
4. Never repeat in tabs what a sidebar links to.

## Place the actions

Use the package's components, never a dialog, toast or menu library:

| The action | Use |
| --- | --- |
| Is secondary, on one row, card or page | `<ActionMenu/>` |
| Needs a confirmation or a form of up to about 3 fields | `<Modal/>` |
| Is done | `useToast()` |
| Failed | A message beside what failed, never a toast |

1. Give a page, not a modal, to content worth a link and to steps in order. Never open a modal over another.
2. Prefer a toast with "Undo" to a confirmation when the action can be undone.
3. Close the modal before the toast, which shows under it. When the action fails, keep the modal open with the message inside.
4. Put the way out first in the modal's `actions`: the first control gets the focus. Name the other button after the action, "Delete run", not "OK".

## Fill the empty pages

Every list and page a view shows gets an `<EmptyState/>`, by why it is empty:

| Why | Offer as `action` |
| --- | --- |
| Nothing was ever there | The step that makes the first one |
| A search or filter hides all | Clear it |
| Everything is done | Nothing |

1. Never use it while loading or after a failed read: say which it is, and offer to try again after a failure.
2. When the Expert can take the first step, call `ask(message)` from `useExperts()`, naming the resource in the message: the Expert does not see the page.

## The case beside the chat

The chat and the column beside it fill the same playbook case. The column follows the Expert from one playbook to another; while the person is answering, it stays and says where the Expert went, and a list on top goes back to the conversation's other cases. It needs no code in the app ([how it works](https://github.com/naturali-ai/experts/blob/main/docs/guides/layout.md#the-case-beside-the-chat)).

1. Write the fields in the playbook: a schema `title` for the label, the input's `description` for the hint, `enum` or `oneOf` for a list, `format: date` for a calendar. Without a `title` the person reads the input's name.
2. To know which playbook the Expert is on, read `useSessionCase()`: `playbook` and `case`, `null` while the conversation has none. Never infer it from the messages.
3. To send a message from a button beside the chat, call `say(message)` from `useExperts()`; `ask(message)` opens a new conversation.
4. To draw the case yourself, render `<SessionCase read={useSessionCase()} />` first and replace it only when it does not fit. Your own markup must do what it does: call `hold(true)` while the person is in a field or has a draft not saved and `hold(false)` after, list `cases` with `select(id)`, and when `expertCase` is not the `case` shown, say so and offer `select(expertCase.id)`. Count progress over the fields both `required` and `manual`: the others are not asked of the person. After each answer saved, call `keepAnswered(key, label)` from `useExperts()`, and offer a button that hands what `answered` holds to the Expert with `say(message)`.
5. `select` and `hold` change only the `useSessionCase()` call they come from. Take them from the call that draws the case; elsewhere a call of its own keeps following the Expert.

## A screen that writes a case

1. Read and write with `useCase()`: `write` takes any answer asked of the person, lists and objects included. Never add a route of your own for it.
2. When `write` or `confirm` answers an error, show it and call `refresh()`: the case may have moved on.
3. When `case.paused` is `'credits'`, offer the credits page and a button that calls `resume()`.

## A screen that calls a tool

1. List the tool, then call it with `useTool(name)`: in the `expert_app`'s `tools` on naturali, in the handler's `tools` on your server. Never add a route of your own for it.
2. Listing a tool lets every signed-in person call it, with any input its schema accepts. Prefer one made for the screen, with narrow `parameters`, and pin in `preset_parameters` what a person must not choose.
3. Take the person from the `actor_id` the tool receives, never from the input. Pin it on a `builtin` tool that reads one person's records: without it, the tool answers everybody's.
4. Name the `action` of every `builtin` and `mcp` tool.
5. `call` never rejects: show the `error` it answers, and call again only what is safe to repeat.
6. Each call is a run of the project, and what it spends is the person's. Limit per person, in the service it calls, a tool that spends nothing.

## Ask before the Expert changes something

Each person chooses in the app: read only, or a click on each change.

1. Put a guardrail on every tool that changes something, never only an instruction: a model can ignore one. It holds the change (`require_decision`) when the mode is `click`, and blocks it otherwise, so a mode that cannot be read refuses it.
2. Use the handler's `approvals`, with the modes `read` and `click`. Never build your own confirmation, a tool that approves, or a tool that changes the mode.
3. The guardrail reads the mode through its `context_tool_id`: an `http` tool with `actor_token` that calls a route of the app. The route verifies the token and answers `experts.approvalMode(actorId)`. Give the Expert a policy with `tools:CallTool` on that tool, in its `policy_ids`: without it, every change is refused. Follow the [tutorial](https://naturali.ai/experts/docs/tutorials/ask-before-changing-something).
4. In `getMode`, throw when the read fails; `null` means only that the person never chose.
5. Tell the Expert, in its instructions, to send the request's link on other channels, never to say it is done before the result does, and, when a guardrail blocks a change, to say it may be set to read only instead of trying again.
6. Test it: with "Read only", the change is refused and no request waits; with a request waiting, a "yes" in the chat approves nothing.

## Write a theme

1. Read the brand first: the app's own CSS variables, fonts and corners, or what the user gives you. Ask only for what neither says.
2. Write one `:root` block with every color of the guide and `--experts-color-scheme`: a color left out keeps the dark default. Set `--experts-button-hover-background` too: its default does not follow the accent. Set the other shape variables only where the brand asks for it.
3. Use only the variables in the guide, never a selector on the package's classes.
4. Keep a contrast of at least 4.5:1 for text, muted, signal and error on the background and the surface, and for the text on the accent, on the person's bubble and on the inverse.
5. Load the fonts in the app: the package only names them.
6. Tell the user to paste the block in [Your theme](https://naturali.ai/experts/storybook/?path=/story/your-theme--paste-or-upload): it shows the whole app in it and names the variables that do not exist and the colors left out.

## Replace a part

- Change words with `messages` and looks with the theme's CSS variables before replacing a part.
- `SessionDetails` shows the playbook case the Expert is working on, for the person to follow and fill. Add facts about the conversation as its `children`, and put other content the person works with in a view.

## Upgrade

Before 1.0 a minor version may break. Read the commits marked `!` in [the history](https://github.com/naturali-ai/experts/commits/main) between the two versions, then typecheck.
