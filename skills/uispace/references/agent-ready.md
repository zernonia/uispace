# Make it agent-ready

An interface built with uispace can let an AI agent read its components and operate them by
name, through one bridge, instead of clicking through pixels. It is agent-ready when an agent
can find every control by name, do what the task needs, and the app can refuse a step.

## The bridge

`createAgent` lists two kinds of component in one snapshot:

- **UI SDK primitives** (button, input, select, dialog, tabs…): refs like `c1`, each with its
  state and the api methods it takes. This part is UI SDK's own bridge, unchanged.
- **uispace components** (kanban, charts, emoji picker, rating summary, every block…): refs
  like `u1`, each with its `state`, the `actions` its controller takes, the `buttons` and
  `fields` inside it, and `about` (what each action does) where its spec says.

Create it once, in the browser, before the page renders:

| Framework      | Import                                                   |
| -------------- | -------------------------------------------------------- |
| React          | `import { createAgent } from "@uispace/react/agent"`     |
| Vue            | `import { createAgent } from "@uispace/vue/agent"`       |
| Svelte         | `import { createAgent } from "@uispace/svelte/agent"`    |
| Solid          | `import { createAgent } from "@uispace/solid/agent"`     |
| Web Components | `import { createAgent } from "@uispace/web/agent"`       |
| Angular        | `import { createAgent } from "@uispace/core/agent"`      |

```ts
import { agentTools, createAgent, registerTools } from "@uispace/react/agent"

const agent = createAgent({
  allow: (step, { signal }) => (step.confirm ? askThePerson(step.confirm, { signal }) : true),
})
```

- `agent.snapshot()` lists the components. `agent.act({ steps })` runs steps in order and stops
  at the first that fails, saying which and why. `agent.query({ text, kind })` finds components.
- A step is `{ ref, action, args? }`. `ref` is a ref from the snapshot, or the component's label.
- Every uispace component also takes **`press`** (a button, link, tab or option inside it, by its
  text) and **`fill`** (a field inside it, by its label, then the value). They go through the
  real element, so the app's own handlers run.
- **Your own model:** `agentTools` has the three tools' names, descriptions and JSON Schemas.
  Route each tool call to the method of the same name and return its result.
- **A browser agent (WebMCP):** `registerTools(agent, { allow })` registers the three tools
  with `document.modelContext` where the browser has it, and does nothing where it doesn't.
  `allow` is required there, since you didn't write that agent.
- With server rendering, create the bridge in client code only.

## The checklist

1. **Every component has a name.** A uispace component is named by `aria-label` or
   `aria-labelledby` on its root, else by the first heading, legend or title inside it. Two of
   the same component on a page need different names, or a step can only reach them by ref.
2. **Buttons and fields inside it are named too**: visible text, `aria-label`, a `<label>` or
   a placeholder. An icon-only button needs `aria-label`.
3. **State flows through events.** An action calls the controller, which emits the component's
   own event (`onFilter`, `onComplete`…), so the app's state follows as it does for a person.
   Don't keep state only in a DOM listener.
4. **Mark what needs a person.** Three attributes, the same as UI SDK's:
   - `data-agent-confirm="Removes the member from the team"` on anything an agent must not do
     alone (delete, pay, send). It covers the element and everything inside it; without an
     `allow` that says yes, the step fails with "Needs a person".
     A yes counts only for what the person was shown: if the component changes while they decide,
     the step doesn't run, and its error says to look again and ask again. See
     [While a person decides](#while-a-person-decides).
   - `data-agent-secret` on a region whose values an agent may fill but never read. Password,
     one-time code and card fields (by `type` or `autocomplete`) are already secret, and so is any state
     that repeats what they hold.
   - `data-agent-hidden` on a region an agent shouldn't see at all.
5. **Say what your own component's actions do.** In a uispace spec, the `agent` key names the
   actions an agent may call and what each does; without it, the controller's public methods
   are offered by name (never its prop setters, which belong to the app):

   ```js
   agent: { actions: { filter: 'Show only reviews with this many stars (1 to 5). The same number again shows every review.' } },
   ```

   `confirm` beside `actions` names the ones a person approves first; they go through `allow`
   like an element marked `data-agent-confirm`, and are refused when there is no `allow`. The button
   that runs one asks too (`pnpm generate` marks it). `secret` lists the parts of the state that are never
   read. `live` lists the parts that move by themselves (a playhead, a progress bar), which may
   change while a person decides:

   ```js
   agent: { actions: { refund: 'Refund an order: pass the order id.' }, confirm: { refund: 'Refund an order.' }, secret: ['cardNumber'], live: ['clock'] },
   ```

   The components that ship with uispace already describe their actions, and mark refunds,
   payments, deletes, deploys, signing, key rotation and team changes for a person.

## While a person decides

Calls from agents run one at a time, but the person can still use the page while your question is
open, and so can their colleagues. For a step with `confirm`, the bridge compares the component
before and after `allow`: its state, the fields inside it, its name, the button and the sentence.
If any of it changed, or the button is gone, the step fails with "changed while the person was
deciding" and nothing runs.

It can't see what only your app knows: a record's revision, a balance on the server. Compare that
in `allow`, and throw to say why:

```ts
const agent = createAgent({
  allow: async (step, { signal }) => {
    if (!step.confirm) return true
    const { id, revision } = currentInvoice()
    const yes = await askThePerson(step.confirm, { signal })
    const now = currentInvoice()
    if (now.id !== id || now.revision !== revision) throw new Error("The invoice changed. Read it again and ask again.")
    return yes
  },
})
```

Send the same revision with the request, so the server refuses an old one too: only it sees a
change that hasn't reached this page yet.

## Prove it with a test

In a browser test (Playwright, Puppeteer, Vitest browser mode), with the bridge on `window`:

```ts
const list = agent.snapshot()
for (const entry of list) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy()

const result = await agent.act({
  steps: [
    { ref: "Reviews", action: "filter", args: [5] },
    { ref: "Invite people", action: "fill", args: ["Email", "ada@example.com"] },
    { ref: "Invite people", action: "press", args: ["Send"] },
  ],
})
expect(result.ok, result.error?.message).toBe(true)
```

Add one step for every control the task names, in the words a person would use. For a
`data-agent-confirm` control, assert the step is refused, then runs once `allow` says yes.
