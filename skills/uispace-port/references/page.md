# The page the checks run on

One page for every version. It puts the component in `#a` and offers `window.lab`, so that a check can change its props, take it
away, or put a second one in `#b`, without knowing the framework.

```html
<div id="a"></div><div id="b"></div><script type="module" src="/lab.ts"></script>
```

```ts
// lab.ts: ?fw= picks the version. Each file exports mount(element, props) → { set, remove }.
const mods = import.meta.glob('./{react.tsx,vue.ts,svelte.svelte.ts,solid.tsx,angular.ts,web.ts}')
const fw = new URLSearchParams(location.search).get('fw')
const { mount } = await mods[Object.keys(mods).find((k) => k.startsWith(`./${fw}.`))]()
// Name the props and events as the original has them. What it reports goes in `events`.
const given = (props) => ({ ...props, onChange: (v) => { lab.events.push(v); lab.onEvent?.(v) } })
let first
const lab = window.lab = {
  events: [],
  async start(props) { first = await mount(document.getElementById('a'), given(props)) },
  async second(props) { await mount(document.getElementById('b'), props) },
  set: (props) => first.set(given(props)),
  remove: () => first.remove(),
  ready: true,
}
```

## mount, in each framework

```tsx
// React
export function mount(el, props) {
  const root = createRoot(el), draw = (p) => flushSync(() => root.render(<Thing {...p} />))
  draw(props); return { set: draw, remove: () => root.unmount() }
}
```

```ts
// Vue
export async function mount(el, first) {
  const props = shallowRef(first), app = createApp({ render: () => h(Thing, props.value) }); app.mount(el); await nextTick()
  return { set: (p) => { props.value = p }, remove: () => app.unmount() }
}
```

```ts
// Svelte 5, in a file that ends in .svelte.ts
export async function mount(target, first) {
  const props = $state({ ...first }), c = svelteMount(Thing, { target, props }); await tick()
  return { set: (p) => { for (const k of Object.keys(props)) if (!(k in p)) delete props[k]; Object.assign(props, p) }, remove: () => unmount(c) }
}
```

```tsx
// Solid 2: the props stay getters, or nothing would update
export function mount(el, first) {
  const [p, setP] = createSignal(first), names = ['value', 'min', 'max', 'onChange' /* every prop it has */]
  const live = Object.defineProperties({}, Object.fromEntries(names.map((k) => [k, { enumerable: true, get: () => p()[k] }])))
  return { remove: render(() => <Thing {...live} />, el), set: (x) => setP(() => x) }
}
```

```ts
// Angular, with inputs and outputs
export async function mount(el, first) {
  const app = await createApplication({ providers: [provideZonelessChangeDetection()] }), host = document.createElement('x-thing'); el.append(host)
  const c = createComponent(Thing, { environmentInjector: app.injector, hostElement: host }); let on = first.onChange
  const set = ({ onChange, ...p }) => { on = onChange; for (const [k, v] of Object.entries(p)) c.setInput(k, v) }
  c.instance.valueChange.subscribe((v) => on?.(v)); set(first); app.attachView(c.hostView); await app.whenStable()
  return { set, remove: () => { c.destroy(); host.remove() } }
}
```

```ts
// Web Components: attributes for text, properties for the rest
export function mount(el, first) {
  const c = document.createElement('x-thing'); let on = first.onChange; c.addEventListener('value-change', (e) => on?.(e.detail))
  const set = ({ onChange, ...p }) => { on = onChange; Object.assign(c, p) }
  set(first); el.append(c); return { set, remove: () => c.remove() }
}
```

Give every version the same stylesheet, or the pictures can't be compared.
