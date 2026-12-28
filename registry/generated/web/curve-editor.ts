// Generated from registry/curve-editor/curve-editor.spec.mjs: edit the spec, then run `pnpm generate`.
// Draw an easing or shape a spring by hand, see it move the moment you let go, and copy the CSS.
// <us-curve-editor>: set `mode`, `bezier`, `bounce`, `duration`, `label` as properties, listen for "change" (the event's detail).
import { createCurveEditor, type Bezier, type CurveMode } from '@uispace/core/curve-editor'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/segmented-control'
import '@ui-sdk/web/radio'
import { defineNumberScrubber } from './number-scrubber'

export class CurveEditorElement extends HTMLElement {

  #controller = createCurveEditor({
    mode: undefined,
    bezier: undefined,
    bounce: undefined,
    duration: undefined,
    label: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #mode?: CurveMode
  get mode(): CurveMode | undefined { return this.#mode }
  set mode(value: CurveMode | undefined) {
    this.#mode = value
    this.#controller.setMode(value)
  }

  #bezier?: Bezier
  get bezier(): Bezier | undefined { return this.#bezier }
  set bezier(value: Bezier | undefined) {
    this.#bezier = value
    this.#controller.setBezier(value)
  }

  #bounce?: number
  get bounce(): number | undefined { return this.#bounce }
  set bounce(value: number | undefined) {
    this.#bounce = value
    this.#controller.setBounce(value)
  }

  #duration?: number
  get duration(): number | undefined { return this.#duration }
  set duration(value: number | undefined) {
    this.#duration = value
    this.#controller.setDuration(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineNumberScrubber()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "curve-editor")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "curve-editor-head")
    const n2 = document.createElement('b')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('ui-segmented-control')
    n4.setAttribute('data-part', "curve-editor-modes")
    n4.setAttribute('aria-label', "Kind of curve")
    n4.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.mode($value) })
    const n5 = document.createElement('ui-segmented-control-indicator')
    n4.append(n5)
    const n6 = document.createElement('ui-segmented-control-item')
    n6.setAttribute('value', "bezier")
    const n7 = document.createTextNode("Bezier")
    n6.append(n7)
    n4.append(n6)
    const n8 = document.createElement('ui-segmented-control-item')
    n8.setAttribute('value', "spring")
    const n9 = document.createTextNode("Spring")
    n8.append(n9)
    n4.append(n8)
    n1.append(n4)
    n0.append(n1)
    const n10 = document.createElement('div')
    n10.setAttribute('data-slot', "curve-editor-graph")
    const n11 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n11.setAttribute('viewBox', "0 0 100 100")
    n11.setAttribute('preserveAspectRatio', "none")
    n11.setAttribute('aria-hidden', "true")
    const n12 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n12.setAttribute('data-line', "edge")
    n11.append(n12)
    const n13 = document.createComment('if')
    const n13show = toggle(n13, () => {
      const n14 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n14.setAttribute('data-line', "arm")
      return { nodes: [n14], update: () => {
        attr(n14, 'd', state.arm1 + state.arm2)
      } }
    }, undefined)
    n11.append(n13)
    const n15 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n15.setAttribute('data-line', "curve")
    n11.append(n15)
    n10.append(n11)
    const n16 = document.createElement('i')
    n16.setAttribute('data-slot', "curve-editor-dot")
    n16.setAttribute('aria-hidden', "true")
    n10.append(n16)
    const n17 = document.createComment('if')
    const n17show = toggle(n17, () => {
      const n18 = document.createElement('button')
      n18.setAttribute('type', "button")
      n18.setAttribute('data-slot', "curve-editor-handle")
      n18.setAttribute('data-handle', "a")
      n18.setAttribute('role', "slider")
      n18.setAttribute('aria-label', "Start handle")
      n18.setAttribute('aria-valuenow', "0")
      return { nodes: [n18], update: () => {
        attr(n18, 'aria-valuetext', state.aText)
        n18.style.setProperty('--x', text(state.ax))
        n18.style.setProperty('--y', text(state.ay))
      } }
    }, undefined)
    n10.append(n17)
    const n19 = document.createComment('if')
    const n19show = toggle(n19, () => {
      const n20 = document.createElement('button')
      n20.setAttribute('type', "button")
      n20.setAttribute('data-slot', "curve-editor-handle")
      n20.setAttribute('data-handle', "b")
      n20.setAttribute('role', "slider")
      n20.setAttribute('aria-label', "End handle")
      n20.setAttribute('aria-valuenow', "0")
      return { nodes: [n20], update: () => {
        attr(n20, 'aria-valuetext', state.bText)
        n20.style.setProperty('--x', text(state.bx))
        n20.style.setProperty('--y', text(state.by))
      } }
    }, undefined)
    n10.append(n19)
    const n21 = document.createComment('if')
    const n21show = toggle(n21, () => {
      const n22 = document.createElement('button')
      n22.setAttribute('type', "button")
      n22.setAttribute('data-slot', "curve-editor-handle")
      n22.setAttribute('data-handle', "s")
      n22.setAttribute('role', "slider")
      n22.setAttribute('aria-label', "Spring")
      n22.setAttribute('aria-valuenow', "0")
      return { nodes: [n22], update: () => {
        attr(n22, 'aria-valuetext', state.sText)
        n22.style.setProperty('--x', text(state.sx))
        n22.style.setProperty('--y', text(state.sy))
      } }
    }, undefined)
    n10.append(n21)
    n0.append(n10)
    const n23 = document.createElement('button')
    n23.setAttribute('type', "button")
    n23.setAttribute('data-slot', "curve-editor-stage")
    n23.setAttribute('aria-label', "Play it again")
    n23.addEventListener('click', () => controller.play())
    const n24 = document.createElement('i')
    n24.setAttribute('data-slot', "curve-editor-ball")
    n23.append(n24)
    const n25 = document.createElement('i')
    n25.setAttribute('data-slot', "curve-editor-tile")
    n23.append(n25)
    const n26 = document.createElement('i')
    n26.setAttribute('data-slot', "curve-editor-turn")
    n23.append(n26)
    n0.append(n23)
    const n27 = document.createElement('ui-radio-group')
    n27.setAttribute('data-part', "curve-editor-presets")
    n27.setAttribute('data-variant', "tiles")
    n27.setAttribute('aria-label', "Ready-made curves")
    n27.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.preset($value) })
    const n28 = document.createComment('each')
    const n28list = keyed(n28, (p: any) => p.id, (p: any) => {
      const n29 = document.createElement('ui-radio')
      const n30 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n30.setAttribute('viewBox', "-1 -6 26 32")
      n30.setAttribute('aria-hidden', "true")
      const n31 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n30.append(n31)
      n29.append(n30)
      const n32 = document.createElement('span')
      const n33 = document.createTextNode('')
      n32.append(n33)
      n29.append(n32)
      const update = (next: any) => {
        p = next
        attr(n31, 'd', p.path)
        n33.data = text(p.label)
        if ('value' in n29) { const n29$value = p.id; queueMicrotask(() => { if ((n29 as any).value !== n29$value) (n29 as any).value = n29$value }) } else attr(n29, 'value', p.id)
      }
      update(p)
      return { node: n29, update }
    })
    n27.append(n28)
    n0.append(n27)
    const n34 = document.createElement('div')
    n34.setAttribute('data-slot', "curve-editor-numbers")
    const n35 = document.createElement('us-number-scrubber') as any
    n35.label = "Duration"
    n35.unit = "ms"
    n35.addEventListener('valuechange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.time($event.value) })
    n34.append(n35)
    const n36 = document.createComment('if')
    const n36show = toggle(n36, () => {
      const n37 = document.createElement('us-number-scrubber') as any
      n37.label = "Bounce"
      n37.unit = "%"
      n37.addEventListener('valuechange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.bounciness($event.value) })
      return { nodes: [n37], update: () => {
        if (n37.value !== (state.bounce)) n37.value = state.bounce
        if (n37.min !== (0)) n37.min = 0
        if (n37.max !== (85)) n37.max = 85
      } }
    }, undefined)
    n34.append(n36)
    n0.append(n34)
    const n38 = document.createElement('div')
    n38.setAttribute('data-slot', "curve-editor-css")
    const n39 = document.createElement('code')
    const n40 = document.createTextNode('')
    n39.append(n40)
    n38.append(n39)
    const n41 = document.createElement('button')
    n41.setAttribute('type', "button")
    n41.setAttribute('data-slot', "button")
    n41.setAttribute('data-variant', "solid")
    n41.setAttribute('data-size', "sm")
    n41.addEventListener('click', () => controller.copy())
    const n42 = document.createTextNode('')
    n41.append(n42)
    n38.append(n41)
    n0.append(n38)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
      attr(n0, 'data-mode', state.mode)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.label)
      if ('value' in n4) { const n4$value = state.mode; queueMicrotask(() => { if ((n4 as any).value !== n4$value) (n4 as any).value = n4$value }) } else attr(n4, 'value', state.mode)
      attr(n12, 'd', 'M0 ' + state.zero + 'H100M0 ' + state.one + 'H100')
      n13show(Boolean(!state.spring))
      attr(n15, 'd', state.path)
      n17show(Boolean(!state.spring))
      n19show(Boolean(!state.spring))
      n21show(Boolean(state.spring))
      n28list(state.presets)
      if ('value' in n27) { const n27$value = state.preset; queueMicrotask(() => { if ((n27 as any).value !== n27$value) (n27 as any).value = n27$value }) } else attr(n27, 'value', state.preset)
      if (n35.value !== (state.duration)) n35.value = state.duration
      if (n35.min !== (100)) n35.min = 100
      if (n35.max !== (3000)) n35.max = 3000
      if (n35.step !== (10)) n35.step = 10
      n36show(Boolean(state.spring))
      n40.data = text(state.css)
      n42.data = text(state.copyLabel)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'curve-editor', controller: controller, agent: {'actions':{'mode':'Pass \'bezier\' or \'spring\'.','preset':'Take a ready-made curve: \'out\', \'in-out\', \'over\', \'wind-up\' or \'in\' for a bezier; \'smooth\', \'snappy\', \'bouncy\' or \'wobbly\' for a spring.','time':'Set how long it takes, in milliseconds.','bounciness':'Set a spring’s bounce, 0 to 85.','play':'Play it.','copy':'Copy the CSS.'}} })
    root.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineCurveEditor(tag = 'us-curve-editor') {
  if (!customElements.get(tag)) customElements.define(tag, CurveEditorElement)
}
