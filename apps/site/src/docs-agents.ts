// The Agents page: how an AI agent reads and operates an interface built with uispace (the
// agent bridge, its marks, WebMCP), with a live console wired to a real component, and how
// agents that write code get uispace (docs in the packages, the skill, the MCP server).
import { icon, type IconName } from './icons'
import { head, snippet, next } from './docs-kit'

const SITE = 'https://uispace.dev'

export function agents() {
  const bridge = `import { createAgent, registerTools } from '@uispace/react/agent'

// Once, in the browser, before the page renders.
export const agent = createAgent({
  // A step on something marked data-agent-confirm waits for a person.
  allow: (step, { signal }) => (step.confirm ? askThePerson(step.confirm, { signal }) : true),
})

// Your own model: route its tool calls to agent.snapshot / agent.act / agent.query.
// A browser's agent (WebMCP): hand it the same three tools.
registerTools(agent, { allow: (step) => !step.confirm })`
  const marks = `<MemberList aria-label="Team" data-agent-confirm="Removes a member from the team" />

<section data-agent-secret>   <!-- may be filled, never read -->
  <ApiKey />
</section>

<aside data-agent-hidden>     <!-- an agent doesn't see it at all -->
  <RecoveryCodes />
</aside>`
  const revision = `const agent = createAgent({
  allow: async (step, { signal }) => {
    if (!step.confirm) return true
    const { id, revision } = currentInvoice()
    const yes = await askThePerson(step.confirm, { signal })
    const now = currentInvoice()
    if (now.id !== id || now.revision !== revision) throw new Error('The invoice changed. Read it again and ask again.')
    return yes
  },
})`
  const spec = `// registry/dashboard-orders/dashboard-orders.spec.mjs
agent: {
  actions: {
    status: 'Show one status: pass "paid", "pending", "refunded" or "failed"; "" shows all.',
    sort: 'Sort by "date" or "total"; the same again reverses.',
    toggle: 'Open or close an order’s lines: pass the order id.',
    refund: 'Refund an order: pass the order id.',
  },
  // A person approves these first.
  confirm: { refund: 'Refund an order.' },
},`
  const test = `const result = await agent.act({
  steps: [
    { ref: 'Reviews', action: 'filter', args: [5] },
    { ref: 'Invite people', action: 'fill', args: ['Email', 'ada@example.com'] },
    { ref: 'Invite people', action: 'press', args: ['Send'] },
  ],
})
expect(result.ok, result.error?.message).toBe(true)`
  const imports: [string, string][] = [['React', '@uispace/react/agent'], ['Vue', '@uispace/vue/agent'], ['Svelte', '@uispace/svelte/agent'], ['Solid', '@uispace/solid/agent'], ['Web Components', '@uispace/web/agent'], ['Angular', '@uispace/core/agent']]
  const flow: [IconName, string, string][] = [
    ['bot', 'An agent', 'Your own model, or the browser’s agent through WebMCP'],
    ['plug', 'Three tools', 'snapshot · act · query'],
    ['flow', 'The bridge', 'createAgent, with your allow'],
  ]
  const ways: [IconName, string, string, string][] = [
    ['package', 'Docs in the package', '<code>@uispace/core</code>, which every other uispace package depends on, ships the docs as Markdown for the version you installed: <code>node_modules/@uispace/core/docs/llms.txt</code>, every component in <code>components.md</code>, and the skill beside them.', ''],
    ['browse', 'The skill', 'Teaches an agent to find, add, restyle and make agent-ready. <code>npx skills add zernonia/uispace</code>, or as a Claude Code plugin.', '/skill/'],
    ['plug', 'The MCP server', 'Search the catalog and get a component’s files for your framework, from any MCP client.', '/ai/'],
    ['markdown', 'llms.txt', 'Every component, one line each, each linking to its page as Markdown.', '/llms-txt/'],
  ]
  return `<div class="page doc dp">
    ${head('Agents', 'uispace is built for two kinds of agent: the one that writes your interface, and the one that uses it. An interface made of uispace components can be read and operated by name, through one bridge, with you deciding what needs a person.')}

    <figure class="doc-figure ag-flow" aria-label="An agent calls three tools on the bridge, which reaches UI SDK primitives and uispace components">
      <ol class="ag-chain">${flow.map(([i, t, d]) => `<li><span class="ag-ico">${icon(i)}</span><b>${t}</b><small>${d}</small></li>`).join('<li class="ag-arrow" aria-hidden="true">' + icon('next') + '</li>')}</ol>
      <div class="ag-fan" aria-hidden="true"><i></i><i></i></div>
      <div class="ag-kinds">
        <div class="ag-kind"><span class="ag-ref">c1 · c2 · c3</span><b>UI SDK primitives</b><small>button, input, select, dialog, tabs… each with its state and the api it takes</small></div>
        <div class="ag-kind"><span class="ag-ref">u1 · u2 · u3</span><b>uispace components</b><small>kanban, charts, emoji picker, every block… state, named actions, and <code>press</code> and <code>fill</code> on what’s inside</small></div>
      </div>
    </figure>

    <h2 class="doc-h2">${icon('play')}Try it</h2>
    <p class="dp-p">This is a real rating summary and a real bridge. The buttons call the same methods a model’s tool calls would; watch the component change, and read what the agent gets back.</p>
    <div class="drafted"><div class="ag-demo" data-agent-demo>
      <div class="ag-stage" data-agent-stage aria-label="Reviews"></div>
      <div class="ag-console">
        <div class="ag-actions" role="group" aria-label="What the agent does">
          <button type="button" data-slot="button" data-size="sm" data-agent-run="snapshot">${icon('eye')}snapshot()</button>
          <button type="button" data-slot="button" data-size="sm" data-agent-run="filter">${icon('events')}act: filter 5 stars</button>
          <button type="button" data-slot="button" data-size="sm" data-agent-run="press">${icon('pointer')}act: press “3 star”</button>
          <button type="button" data-slot="button" data-size="sm" data-agent-run="wrong">${icon('close')}act: a name nothing has</button>
        </div>
        <pre class="code ag-out" tabindex="0" aria-live="polite"><code data-agent-out>Press a button: the result of the call shows here.</code></pre>
      </div>
    </div></div>

    <h2 class="doc-h2">${icon('code')}Connect the bridge</h2>
    <p class="dp-p">Create it once, in the browser, from the package of your framework. It lists UI SDK’s primitives and uispace’s components together; nothing needs registering, and it costs nothing until you import it.</p>
    ${snippet(bridge, 'agent.ts')}
    <div class="ag-imports">${imports.map(([f, p]) => `<span><b>${f}</b><code>${p}</code></span>`).join('')}</div>
    <div class="ag-tools">
      <div class="ai-card"><b>${icon('eye')}snapshot()</b><p>Every component on the page: its ref, name, state, the actions it takes, and the buttons and fields inside it.</p></div>
      <div class="ai-card"><b>${icon('events')}act({ steps })</b><p>Runs steps in order, each <code>{ ref, action, args }</code>. Stops at the first that fails and says which, why, and what there is instead.</p></div>
      <div class="ai-card"><b>${icon('search')}query({ text, kind })</b><p>Finds components by name, kind or the text of their buttons, without listing the page.</p></div>
    </div>

    <h2 class="doc-h2">${icon('lock')}Mark what needs a person</h2>
    <p class="dp-p">Three attributes, the same three as UI SDK’s, on any element. They cover everything inside it.</p>
    <div class="ag-marks">
      <div class="ag-mark"><code>data-agent-confirm="…"</code><p>An agent must not do it alone: delete, pay, send. The step waits for your <code>allow</code>, which gets the sentence to show the person; without one it fails with “Needs a person”.</p></div>
      <div class="ag-mark"><code>data-agent-secret</code><p>May be filled, never read: its state and values come back as <code>[redacted]</code>. Password, one-time code and card fields already are, even once shown.</p></div>
      <div class="ag-mark"><code>data-agent-hidden</code><p>Not listed at all, like recovery codes.</p></div>
    </div>
    ${snippet(marks, 'settings.tsx')}

    <h2 class="doc-h2">${icon('clock')}While a person decides</h2>
    <p class="dp-p">Calls from agents run one at a time, but people can still use the page while your question is open. A yes counts only for what the person was shown: the bridge compares the component before and after <code>allow</code> (its state, its fields, its name, the button and the sentence), and if something changed, or the button is gone, the step fails with “changed while the person was deciding” and nothing runs. The agent looks again and asks again.</p>
    <p class="dp-p">What only your app knows, like a record’s revision, you compare in <code>allow</code>. Throw to say why. Send the same revision with the request too, so your server refuses an old one.</p>
    ${snippet(revision, 'agent.ts')}

    <h2 class="doc-h2">${icon('globe')}WebMCP</h2>
    <p class="dp-p"><a href="https://developer.chrome.com/docs/ai/webmcp" rel="noopener">WebMCP</a> lets a page hand tools to the browser’s own agent. <code>registerTools(agent, { allow })</code> registers the bridge’s three tools with <code>document.modelContext</code> where the browser has it, and does nothing where it doesn’t. <code>act</code> is marked consequential and everything is marked as holding page text, so the browser treats it with care. This site does the same with tools of its own: a browser agent here can <code>search_components</code>, <code>get_component</code>, <code>open_page</code>, <code>set_framework</code> and <code>set_theme</code>.</p>

    <h2 class="doc-h2">${icon('puzzle')}Say what your own component does</h2>
    <p class="dp-p">A uispace component offers its controller’s public methods by name, never its prop setters, which belong to your app. A spec’s <code>agent</code> key narrows that to the actions an agent may call and says what each does; the agent sees it as <code>about</code> in the snapshot. Every component with actions of its own has them described this way. <code>confirm</code> names the actions a person approves first (a refund, a payment, a delete, a deploy): they go through <code>allow</code> like a marked element, whether the agent calls the action or presses its button. <code>secret</code> names parts of the state it never reads, such as a card number, and <code>live</code> the parts that move by themselves, such as a playhead, which may change while a person decides.</p>
    ${snippet(spec, 'spec.mjs')}

    <h2 class="doc-h2">${icon('check')}Prove it with a test</h2>
    <p class="dp-p">Name every component (<code>aria-label</code> or a heading inside it), then write one step for every control the task names, in the words a person would use. A failing step says why.</p>
    ${snippet(test, 'agent.test.ts')}

    <h2 class="doc-h2">${icon('terminal')}For agents that write code</h2>
    <div class="dp-install">${ways.map(([i, t, d, href]) => `<div class="ai-card"><b>${icon(i)}${t}</b><p>${d}</p>${href ? `<a data-slot="button" data-size="sm" href="${href}">${icon('arrow')}Open</a>` : ''}</div>`).join('')}</div>
    ${next([['Agent skill', '/skill/', 'browse', 'Install the skill in Claude Code, the Claude apps and others'], ['Using with AI', '/ai/', 'sparkles', 'The MCP server, Copy for AI and llms.txt']])}
  </div>`
}
