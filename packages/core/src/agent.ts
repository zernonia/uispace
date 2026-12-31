// The agent bridge: lets an AI agent read the components on a page and operate them by name,
// instead of guessing at pixels. It is UI SDK's bridge (`@ui-sdk/core/agent`: every UI SDK
// primitive, with its state and actions) plus uispace's own components, which the UI SDK bridge
// can't see: each one's root element carries its controller (the generated adapters put it
// there, under Symbol.for('uispace')), so they need no registration and cost nothing until this
// module is imported.
//
//   const agent = createAgent({ allow: (step) => (step.confirm ? askThePerson(step.confirm) : true) })
//   agent.snapshot()                       // UI SDK entries (c1…) and uispace entries (u1…)
//   await agent.act({ steps: [{ ref: 'Reviews', action: 'filter', args: [5] }] })
//   registerTools(agent, { allow })        // WebMCP: hands the three tools to the browser's agent
//
// The same three marks as UI SDK apply to uispace components: `data-agent-confirm="what it
// does"` (a person must approve), `data-agent-secret` (never read) and `data-agent-hidden`. A spec
// can also name actions a person approves (`agent.confirm`): refunds, payments, deletes. They are
// asked about however the agent gets there: by the action's name, or by pressing the button that runs
// it. And it can name the parts of its state an agent never reads (`agent.secret`): a card number, a key.
//
// A yes is for what the person was shown. If the component changes while they decide (another row is
// chosen, a price arrives), the step doesn't run and says so. Parts that move by themselves, like a
// playhead, are named in `agent.live` and don't count. What only your app knows (a record's revision)
// is for `allow` to compare.
import { agentTools as sdkTools, createAgent as createSdkAgent, type AgentAction, type AgentComponent, type AgentStep } from '@ui-sdk/core/agent'

export type { AgentAction, AgentComponent, AgentStep }
export type Allow = (step: AgentAction, context: { signal: AbortSignal }) => boolean | Promise<boolean>

type Controller = Record<string, unknown> & { getState?: () => unknown }
type Mark = { name: string; controller: Controller; agent?: { label?: string; actions?: Record<string, string> | string[]; confirm?: Record<string, string>; secret?: string[]; live?: string[] } }
type Found = { el: HTMLElement; mark: Mark; ref: string }
type Sdk = ReturnType<typeof createSdkAgent>
type ActInput = { steps: AgentStep[] }
type ActResult = Awaited<ReturnType<Sdk['act']>>
type Run = (input: ActInput, extra: Allow | null, signal?: AbortSignal) => Promise<ActResult>

const LIFECYCLE = ['getState', 'subscribe', 'set', 'mount', 'setOptions', 'destroy']
const internals = /* @__PURE__ */ new WeakMap<object, { run: Run; query: (input: Parameters<Sdk['query']>[0], extra: Allow | null) => ReturnType<Sdk['query']> }>()

const fold = (s: string) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim()
const textOf = (el: Element | null | undefined) => (el?.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 80)

const HIDDEN = '[redacted]'
// Fields the browser fills with a password, a code or a card: secret whatever their type is just now.
const PRIVATE = /(?:^|\s)(?:current-password|new-password|one-time-code|cc-number|cc-csc|cc-exp(?:-month|-year)?)(?:\s|$)/
// A password field turned to text by its "show" button is still one.
const passwords = /* @__PURE__ */ new WeakSet<Element>()
const isPrivate = (el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement) => {
  if (el.type === 'password') passwords.add(el)
  return passwords.has(el) || PRIVATE.test(el.getAttribute('autocomplete') ?? '') || !!el.closest('[data-agent-secret]')
}

/** What a controller's state says, cut down to what a model can read: no functions, nodes or huge
 *  lists, and nothing that repeats one of `hide`, what its secret fields hold. */
function prune(value: unknown, hide: string[] = [], depth = 0): unknown {
  if (value == null || typeof value === 'number' || typeof value === 'boolean') return value
  if (typeof value === 'string' && hide.some((h) => value.includes(h))) return HIDDEN
  if (typeof value === 'string') return value.length > 200 ? `${value.slice(0, 200)}…` : value
  if (typeof value === 'function' || typeof value === 'symbol') return undefined
  if (value instanceof Date) return value.toISOString()
  if (typeof Node !== 'undefined' && value instanceof Node) return undefined
  if (depth > 3) return undefined
  if (Array.isArray(value)) {
    const list = value.slice(0, 30).map((v) => prune(v, hide, depth + 1)).filter((v) => v !== undefined)
    return value.length > 30 ? [...list, `… ${value.length - 30} more`] : list
  }
  const out: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(value as object).slice(0, 40)) {
    const p = prune(v, hide, depth + 1)
    if (p !== undefined) out[k] = p
  }
  return out
}

/** All a value says, as text, to tell later whether it is still the same. Never shown to anyone.
 *  Measured lengths are left out: a dialog that hides the page's scrollbar moves them. */
const trace = (value: unknown) => {
  const seen = new WeakSet<object>()
  return JSON.stringify(value, (_, v) => {
    if (typeof v === 'bigint') return String(v)
    if (typeof v === 'string') return /^-?[\d.]+px$/.test(v) ? undefined : v
    if (!v || typeof v !== 'object') return v
    // Nodes, and what a framework draws with (a React element, a Vue vnode), aren't data.
    if (seen.has(v) || v instanceof Node || '$$typeof' in v || '__v_isVNode' in v) return undefined
    seen.add(v)
    if (v instanceof Map || v instanceof Set) return [...v]
    return v instanceof File ? [v.name, v.size, v.lastModified] : v
  })
}

const nameOf = (el: Element) => {
  const by = el.getAttribute('aria-labelledby')
  const named = by ? by.split(/\s+/).map((id) => textOf(el.ownerDocument.getElementById(id))).join(' ').trim() : ''
  return el.getAttribute('aria-label') || named || textOf(el) || el.getAttribute('title') || (el as HTMLInputElement).placeholder || ''
}

/** A field's name: its label, `aria-label`, or placeholder. */
const fieldName = (el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement) =>
  el.getAttribute('aria-label') || textOf(el.labels?.[0]) || (el.getAttribute('aria-labelledby') ? nameOf(el) : '') || (el as HTMLInputElement).placeholder || el.name || ''

/**
 * The page's components for an AI agent: UI SDK's primitives and uispace's own components in
 * one list, with the same three methods (and tools) as UI SDK's bridge. A uispace entry has a
 * ref like `u1`, its `state`, the controller `actions` it takes, and two that work on any of
 * them: `press` (a button or link inside it, by its text) and `fill` (a field inside it, by its
 * label, then the value). Create it once, in the browser, before the page renders.
 */
export function createAgent(options: { allow?: Allow; timeout?: number } = {}) {
  const KEY = Symbol.for('uispace')
  const refs = new WeakMap<Element, string>()
  let count = 0
  let extra: Allow | null = null
  const decide: Allow = async (step, context) => {
    // Without an `allow`, a step a person must make isn't made.
    const base = options.allow ? await options.allow(step, context) : !step.confirm
    return base && (extra ? await extra(step, context) : true)
  }
  // One call at a time: `extra` belongs to the call that is running, and a second one that started
  // meanwhile would run under the first one's `allow`, or under none once the first is done.
  let last: Promise<unknown> = Promise.resolve()
  const inTurn = <T,>(more: Allow | null, job: () => Promise<T>): Promise<T> => {
    const turn = last.then(async () => {
      extra = more
      try { return await job() } finally { extra = null }
    })
    last = turn.catch(() => {})
    return turn
  }
  const stale = (name: string, action: string) => new Error(`${name} changed while the person was deciding, so "${action}" didn't run. Take a new snapshot, check it is still what they want, and ask again.`)
  const sdk = createSdkAgent({
    allow: async (step, context) => {
      if (!step.confirm) return decide(step, context)
      const now = () => {
        const c = sdk.snapshot().find((x) => x.ref === step.ref) as Record<string, unknown> | undefined
        return c && trace([c.label, c.value, c.checked, c.pressed])
      }
      const before = now()
      const yes = await decide(step, context)
      if (yes && now() !== before) throw stale(step.label ?? step.component, step.action)
      return yes
    },
    timeout: options.timeout,
  })

  const found = (): Found[] => {
    if (typeof document === 'undefined') return []
    const out: Found[] = []
    for (const el of document.querySelectorAll<HTMLElement>('[data-slot]')) {
      const mark = (el as unknown as Record<symbol, Mark | undefined>)[KEY]
      if (!mark || el.closest('[data-agent-hidden], [aria-hidden="true"], [inert]')) continue
      if (!refs.has(el)) refs.set(el, `u${++count}`)
      out.push({ el, mark, ref: refs.get(el)! })
    }
    return out
  }

  const labelOf = ({ el, mark }: Found) =>
    el.getAttribute('aria-label') ||
    (el.getAttribute('aria-labelledby') ? nameOf(el) : '') ||
    mark.agent?.label ||
    textOf(el.querySelector('h1, h2, h3, h4, legend, figcaption, [data-slot$="-title"], [data-slot$="-heading"], [data-slot$="-label"]')) ||
    undefined

  const actionsOf = (mark: Mark) => {
    const given = mark.agent?.actions
    if (given) return Array.isArray(given) ? given : Object.keys(given)
    // Not the lifecycle, the prop setters the framework owns, or handlers that take an event.
    return Object.keys(mark.controller).filter((k) => typeof mark.controller[k] === 'function' && !LIFECYCLE.includes(k) && !/^(set|on|handle)[A-Z]|^_/.test(k))
  }

  const inside = (f: Found, selector: string) => [...f.el.querySelectorAll<HTMLElement>(selector)].filter((x) => !x.closest('[data-agent-hidden]') && x.getClientRects().length > 0)
  const buttonsOf = (f: Found) => inside(f, 'button, a[href], [role="button"], [role="tab"], [role="menuitem"], [role="option"], [role="switch"], [role="checkbox"]').filter((b) => !(b as HTMLButtonElement).disabled && b.getAttribute('aria-disabled') !== 'true')
  const fieldsOf = (f: Found) => inside(f, 'input:not([type="hidden"]), textarea, select') as (HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement)[]

  const describe = (f: Found): AgentComponent => {
    const secret = !!f.el.closest('[data-agent-secret]')
    const confirm = f.el.closest('[data-agent-confirm]')?.getAttribute('data-agent-confirm') || undefined
    const buttons = [...new Set(buttonsOf(f).map(nameOf).filter(Boolean))]
    const all = fieldsOf(f)
    const fields = all.map((x) => ({ label: fieldName(x), value: secret || isPrivate(x) ? HIDDEN : x.value })).filter((x) => x.label)
    // A short value (one digit typed so far) is in too many words to look for.
    const hide = all.filter((x) => isPrivate(x) && x.value.length > 2).map((x) => x.value)
    const state = secret ? HIDDEN : prune(f.mark.controller.getState?.(), hide)
    if (state && typeof state === 'object') for (const key of f.mark.agent?.secret ?? []) if (key in state) (state as Record<string, unknown>)[key] = HIDDEN
    const given = f.mark.agent?.actions
    const needs = f.mark.agent?.confirm
    // An action the spec says a person approves says so, where the model reads what it does.
    const about = given && !Array.isArray(given) && needs ? Object.fromEntries(Object.entries(given).map(([k, v]) => [k, needs[k] ? `${v} A person must approve it.` : v])) : given
    return {
      ref: f.ref,
      component: f.mark.name,
      label: labelOf(f),
      state,
      ...(buttons.length ? { buttons: buttons.slice(0, 24), ...(buttons.length > 24 ? { more: buttons.length - 24 } : {}) } : {}),
      ...(fields.length ? { fields: fields.slice(0, 24) } : {}),
      ...(about && !Array.isArray(about) ? { about } : {}),
      ...(confirm ? { confirm } : {}),
      actions: [...actionsOf(f.mark), ...(buttons.length ? ['press'] : []), ...(fields.length ? ['fill'] : [])],
    }
  }

  /** Ours, by ref, or by a label only one of ours has. */
  const resolve = (ref: string, list: Found[]) => {
    const byRef = list.find((f) => f.ref === ref)
    if (byRef || /^u\d+$/.test(ref)) return byRef ?? null
    const want = fold(ref)
    const hits = list.filter((f) => fold(labelOf(f) ?? '') === want)
    return hits.length === 1 ? hits[0] : undefined // undefined: not ours, ask UI SDK
  }

  const match = <T extends Element>(list: T[], name: (el: T) => string, text: unknown) => {
    const want = fold(String(text ?? ''))
    const exact = list.filter((x) => fold(name(x)) === want)
    const loose = exact.length ? exact : list.filter((x) => want && fold(name(x)).includes(want))
    if (loose.length === 1 || (exact.length > 1 && !want)) return { el: loose[0] }
    return { error: loose.length ? `"${text}" matches ${loose.length}: ${loose.slice(0, 6).map((x) => `"${name(x)}"`).join(', ')}` : `Nothing here is called "${text}". There ${list.length === 1 ? 'is' : 'are'}: ${list.slice(0, 12).map((x) => `"${name(x)}"`).join(', ') || 'none'}` }
  }

  const settle = () => new Promise<void>((r) => (typeof requestAnimationFrame === 'function' ? requestAnimationFrame(() => setTimeout(r, 0)) : setTimeout(r, 0)))

  /** What a person is shown when asked about `target`: the state of every component it is in, the
   *  fields beside it, its name and the sentence on it. */
  const shown = (f: Found, target: Element) => {
    const states: unknown[] = []
    for (let el: Element | null = target; el; el = el.parentElement) {
      const mark = (el as unknown as Record<symbol, Mark | undefined>)[KEY]
      const state = mark?.controller.getState?.()
      const live = mark?.agent?.live ?? []
      if (mark) states.push(mark.name, state && typeof state === 'object' ? Object.entries(state).filter(([k]) => !live.includes(k)) : state)
    }
    const fields = f.mark.agent?.live ? [] : [...f.el.querySelectorAll<HTMLInputElement>('input, textarea, select')].map((x) => [x.value, x.checked])
    return trace(states) + JSON.stringify([fields, labelOf(f), target === f.el ? '' : nameOf(target), target.closest('[data-agent-confirm]')?.getAttribute('data-agent-confirm')])
  }

  /** Holds back the actions a person approves, of every component `target` is in, until `release`. */
  const hold = (target: Element) => {
    const calls: { confirm: string; run: () => unknown }[] = []
    const undo: (() => void)[] = []
    for (const { el, mark: { controller, agent } } of found()) {
      if (!el.contains(target)) continue
      for (const [name, confirm] of Object.entries(agent?.confirm ?? {})) {
        const fn = controller[name]
        if (typeof fn !== 'function') continue
        controller[name] = (...a: unknown[]) => { calls.push({ confirm, run: () => fn(...a) }) }
        undo.push(() => { controller[name] = fn })
      }
    }
    return { calls, release: () => undo.forEach((f) => f()) }
  }

  async function runOurs(f: Found, step: AgentStep, signal: AbortSignal) {
    const args = step.args ?? []
    const offered = describe(f).actions
    if (!offered.includes(step.action)) throw new Error(`${f.mark.name} doesn't take "${step.action}". It takes: ${offered.join(', ') || 'nothing'}`)
    let target: Element = f.el
    let call: () => unknown
    if (step.action === 'press') {
      const buttons = buttonsOf(f)
      const hit = buttons.length === 1 && args[0] == null ? { el: buttons[0] } : match(buttons, nameOf, args[0])
      if ('error' in hit) throw new Error(hit.error)
      target = hit.el!
      call = () => (hit.el as HTMLElement).click()
    } else if (step.action === 'fill') {
      const fields = fieldsOf(f)
      const [name, value] = args.length > 1 ? args : [undefined, args[0]]
      const hit = fields.length === 1 && name == null ? { el: fields[0] } : match(fields, fieldName, name)
      if ('error' in hit) throw new Error(hit.error)
      const field = hit.el!
      target = field
      call = () => {
        // Through the element's own setter, so a framework that tracks the value hears it.
        const proto = field instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : field instanceof HTMLSelectElement ? HTMLSelectElement.prototype : HTMLInputElement.prototype
        Object.getOwnPropertyDescriptor(proto, 'value')?.set?.call(field, String(value ?? ''))
        field.dispatchEvent(new Event('input', { bubbles: true }))
        field.dispatchEvent(new Event('change', { bubbles: true }))
      }
    } else {
      const fn = f.mark.controller[step.action] as (...a: unknown[]) => unknown
      call = () => fn(...args)
    }
    // A person approves it when the element is marked, or when the spec says this action needs one
    // (a refund, a payment, a delete): calling the controller must not be a way round the button.
    const confirm = target.closest('[data-agent-confirm]')?.getAttribute('data-agent-confirm') || (step.action !== 'press' && step.action !== 'fill' ? f.mark.agent?.confirm?.[step.action] : undefined) || undefined
    const asked: AgentAction = { ref: f.ref, component: f.mark.name, label: labelOf(f), action: step.action, args, ...(confirm ? { confirm } : {}) }
    const ask = async (step: AgentAction, on: Element) => {
      const before = step.confirm ? shown(f, on) : ''
      if (!(await decide(step, { signal }))) throw new Error(step.confirm ? `Needs a person: ${step.confirm}` : 'Refused')
      if (signal.aborted) throw new Error('Cancelled')
      // They said yes to what was there then.
      if (!on.isConnected || (on as HTMLButtonElement).disabled || (step.confirm && shown(f, on) !== before)) throw stale(step.label ?? f.mark.name, step.action)
    }
    await ask(asked, target)
    // The generated buttons of such an action carry the mark. One copied in before they did, or
    // written by hand, is caught as it calls the controller: held, asked about, then run.
    const held = step.action === 'press' && !confirm ? hold(target) : null
    let result: unknown
    try { result = await call() } finally { held?.release() }
    if (held?.calls.length) await settle()
    for (const h of held?.calls ?? []) {
      await ask({ ...asked, confirm: h.confirm }, f.el)
      await h.run()
    }
    await settle()
    return prune(result)
  }

  const run: Run = (input, more, signal) => inTurn(more, () => steps(input, signal))
  const steps = async (input: ActInput, signal?: AbortSignal): Promise<ActResult> => {
    if (!input || !Array.isArray(input.steps)) return { ok: false, appeared: [], values: {}, steps: [], error: { step: 0, message: '`steps` must be a list of { ref, action, args? }' } }
    if (signal?.aborted) return { ok: false, appeared: [], values: {}, steps: [], error: { step: 0, message: 'Cancelled' } }
    const abort = new AbortController()
    signal?.addEventListener('abort', () => abort.abort(), { once: true })
    const result: ActResult = { ok: true, appeared: [], values: {}, steps: [] }
    const before = new Set(found().map((f) => f.ref))
    let batch: { step: AgentStep; at: number }[] = []
    // UI SDK's steps go to it in runs, in order with ours.
    const flush = async () => {
      if (!batch.length) return true
      const sent = batch
      batch = []
      const r = await sdk.act({ steps: sent.map((b) => b.step) }, { signal: abort.signal })
      result.appeared.push(...r.appeared)
      Object.assign(result.values, r.values)
      if (r.open) result.open = r.open
      result.steps.push(...r.steps.map((s) => ({ ...s, step: sent[s.step]?.at ?? s.step })))
      if (!r.ok) result.error = r.error ? { step: sent[r.error.step]?.at ?? r.error.step, message: r.error.message } : { step: sent[0].at, message: 'Failed' }
      return r.ok
    }
    for (let at = 0; at < input.steps.length; at++) {
      const step = input.steps[at]
      if (!step || typeof step.ref !== 'string' || typeof step.action !== 'string') { result.error = { step: at, message: 'A step is { ref, action, args? }' }; break }
      const ours = resolve(step.ref, found())
      if (ours === undefined) { batch.push({ step, at }); continue }
      if (!(await flush())) break
      if (ours === null) { result.error = { step: at, message: `No uispace component has the ref "${step.ref}"` }; break }
      try {
        const value = await runOurs(ours, step, abort.signal)
        const after = describe(ours)
        result.values[ours.ref] = after.state
        result.steps.push({ step: at, ref: ours.ref, ...(value !== undefined ? { result: value } : {}) })
      } catch (thrown) {
        result.error = { step: at, message: thrown instanceof Error ? thrown.message : String(thrown) }
        break
      }
    }
    if (!result.error) await flush()
    result.appeared.push(...found().filter((f) => !before.has(f.ref)).map(describe))
    result.ok = !result.error
    return result
  }

  const query: Sdk['query'] = (input) => inTurn(null, () => find(input))
  const find = async (input: Parameters<Sdk['query']>[0]): Promise<Awaited<ReturnType<Sdk['query']>>> => {
    const words = fold(input?.text ?? '')
    const ours = input?.within
      ? []
      : found()
          .map(describe)
          .filter((c) => (!input?.kind || c.component === input.kind) && (!words || fold(`${c.label ?? ''} ${c.component} ${((c.buttons as string[]) ?? []).join(' ')}`).includes(words)))
    const theirs = await sdk.query(input)
    return Array.isArray(theirs) ? [...theirs, ...ours] : ours.length ? ours : theirs
  }

  const agent = {
    /** Every component on the page: UI SDK's first (as its bridge lists them), then uispace's. */
    snapshot: (): AgentComponent[] => {
      const theirs = sdk.snapshot()
      const tail = theirs.filter((c) => c.component === 'more' || c.component === 'closed')
      return [...theirs.filter((c) => !tail.includes(c)), ...found().map(describe), ...tail]
    },
    /** Runs steps in order, as the agent; stops at the first that fails and says which. */
    act: (input: ActInput, options?: { signal?: AbortSignal }) => run(input, null, options?.signal),
    /** Finds components by label, kind or the text of their buttons, without listing the page. */
    query,
    /** Every change to a UI SDK component, from a person or an agent. */
    subscribe: sdk.subscribe,
  }
  internals.set(agent, { run, query: (input, more) => inTurn(more, () => find(input)) })
  return agent
}

/**
 * The bridge's three tools as JSON Schema, the shape model APIs and WebMCP take: UI SDK's own
 * (`snapshot`, `act`, `query`), with what uispace components add said in their descriptions.
 */
export const agentTools = /* @__PURE__ */ sdkTools.map((tool) => ({
  ...tool,
  description:
    tool.name === 'act'
      ? `${tool.description} uispace components (refs like "u1") take the actions their entry lists, plus "press" with a button's text and "fill" with a field's label and a value.`
      : tool.name === 'snapshot'
        ? `${tool.description} uispace components follow, with refs like "u1", their state, buttons and fields.`
        : tool.description,
}))

/**
 * Registers the three tools with the browser's own agent through WebMCP
 * (`document.modelContext.registerTool`) where the browser has it, and does nothing where it
 * doesn't. The browser's agent isn't one you wrote, so `allow` is required: it decides each
 * step that agent asks for, after the bridge's own `allow`. Returns a function that unregisters.
 */
export function registerTools(agent: ReturnType<typeof createAgent>, { allow }: { allow: Allow }) {
  if (typeof allow !== 'function') throw new Error('registerTools needs an `allow` that decides each step.')
  const inner = internals.get(agent)
  if (!inner) throw new Error('registerTools needs an agent from createAgent.')
  type Tool = { name: string; description: string; inputSchema: unknown; annotations: Record<string, boolean>; execute: (input: never, context?: { signal?: AbortSignal }) => Promise<unknown> }
  const context = (globalThis as { document?: { modelContext?: { registerTool: (tool: Tool, options: { signal: AbortSignal }) => Promise<void> | void } } }).document?.modelContext
  const controller = new AbortController()
  for (const tool of agentTools) {
    try {
      const registered = context?.registerTool(
        {
          name: tool.name,
          description: tool.description,
          inputSchema: tool.inputSchema,
          // Labels and text come from the page, which can hold what users wrote, and `act`
          // can press any button, like one that deletes.
          annotations: { readOnlyHint: tool.name !== 'act', untrustedContentHint: true, consequentialHint: tool.name === 'act' },
          execute: async (input: never, ctx) => {
            try {
              if (tool.name === 'snapshot') return agent.snapshot()
              if (tool.name === 'query') return await inner.query(input, allow)
              return await inner.run(input, allow, ctx?.signal)
            } catch (thrown) {
              const message = thrown instanceof Error ? thrown.message : String(thrown)
              return tool.name === 'act' ? { ok: false, error: { step: 0, message } } : { error: message }
            }
          },
        },
        { signal: controller.signal },
      )
      void Promise.resolve(registered).catch(() => {})
    } catch {
      // A browser whose WebMCP is older or stricter: the page still works without the tools.
    }
  }
  return () => controller.abort()
}
