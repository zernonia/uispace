// Generated from registry/sketch-canvas/sketch-canvas.spec.mjs: edit the spec, then run `pnpm generate`.
// Freehand drawing after react-sketch-canvas: pen, highlighter and eraser, colours and sizes, smoothed strokes that follow pen pressure, undo and redo, clear, and download as PNG.
// <us-sketch-canvas>: set `strokes`, `colors`, `sizes`, `background` as properties, listen for "change" (the event's detail).
import { createSketchCanvas, type SketchStroke } from '@uispace/core/sketch-canvas'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/radio'

export class SketchCanvasElement extends HTMLElement {

  #controller = createSketchCanvas({
    strokes: undefined,
    colors: undefined,
    sizes: undefined,
    background: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #strokes?: SketchStroke[]
  get strokes(): SketchStroke[] | undefined { return this.#strokes }
  set strokes(value: SketchStroke[] | undefined) {
    this.#strokes = value
    this.#controller.setStrokes(value)
  }

  #colors?: string[]
  get colors(): string[] | undefined { return this.#colors }
  set colors(value: string[] | undefined) {
    this.#colors = value
    this.#controller.setColors(value)
  }

  #sizes?: number[]
  get sizes(): number[] | undefined { return this.#sizes }
  set sizes(value: number[] | undefined) {
    this.#sizes = value
    this.#controller.setSizes(value)
  }

  #background?: string
  get background(): string | undefined { return this.#background }
  set background(value: string | undefined) {
    this.#background = value
    this.#controller.setBackground(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('figure')
    n0.setAttribute('data-slot', "sketch-canvas")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "sketch-canvas-toolbar")
    n1.setAttribute('role', "toolbar")
    n1.setAttribute('aria-label', "Drawing tools")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "sketch-canvas-group")
    n2.setAttribute('role', "group")
    n2.setAttribute('aria-label', "Tool")
    const n3 = document.createElement('button')
    n3.setAttribute('type', "button")
    n3.setAttribute('data-slot', "sketch-canvas-button")
    n3.setAttribute('aria-label', "Pen (P)")
    n3.setAttribute('title', "Pen (P)")
    n3.addEventListener('click', () => controller.setTool('pen'))
    const n4 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n4.setAttribute('viewBox', "0 0 24 24")
    n4.setAttribute('aria-hidden', "true")
    n4.setAttribute('data-icon', "")
    const n5 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n5.setAttribute('d', "M12 20h9")
    n4.append(n5)
    const n6 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n6.setAttribute('d', "M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z")
    n4.append(n6)
    n3.append(n4)
    n2.append(n3)
    const n7 = document.createElement('button')
    n7.setAttribute('type', "button")
    n7.setAttribute('data-slot', "sketch-canvas-button")
    n7.setAttribute('aria-label', "Highlighter (H)")
    n7.setAttribute('title', "Highlighter (H)")
    n7.addEventListener('click', () => controller.setTool('highlighter'))
    const n8 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n8.setAttribute('viewBox', "0 0 24 24")
    n8.setAttribute('aria-hidden', "true")
    n8.setAttribute('data-icon', "")
    const n9 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n9.setAttribute('d', "m9 11-6 6v3h9l3-3")
    n8.append(n9)
    const n10 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n10.setAttribute('d', "m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4")
    n8.append(n10)
    n7.append(n8)
    n2.append(n7)
    const n11 = document.createElement('button')
    n11.setAttribute('type', "button")
    n11.setAttribute('data-slot', "sketch-canvas-button")
    n11.setAttribute('aria-label', "Eraser (E)")
    n11.setAttribute('title', "Eraser (E)")
    n11.addEventListener('click', () => controller.setTool('eraser'))
    const n12 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n12.setAttribute('viewBox', "0 0 24 24")
    n12.setAttribute('aria-hidden', "true")
    n12.setAttribute('data-icon', "")
    const n13 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n13.setAttribute('d', "m7 21-4.3-4.3a1 1 0 0 1 0-1.4l10-10a1 1 0 0 1 1.4 0l5.6 5.6a1 1 0 0 1 0 1.4L11 21")
    n12.append(n13)
    const n14 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n14.setAttribute('d', "M22 21H7")
    n12.append(n14)
    const n15 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n15.setAttribute('d', "m5 11 9 9")
    n12.append(n15)
    n11.append(n12)
    n2.append(n11)
    n1.append(n2)
    const n16 = document.createElement('ui-radio-group')
    n16.setAttribute('data-part', "sketch-canvas-group")
    n16.setAttribute('aria-label', "Colour")
    n16.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.setColor($value) })
    const n17 = document.createComment('each')
    const n17list = keyed(n17, (c: any) => c.id, (c: any) => {
      const n18 = document.createElement('ui-radio')
      n18.setAttribute('data-part', "sketch-canvas-swatch")
      const update = (next: any) => {
        c = next
        attr(n18, 'aria-label', c.label)
        n18.style.setProperty('--c', text(c.value))
        if ('value' in n18) { const n18$value = c.value; queueMicrotask(() => { if ((n18 as any).value !== n18$value) (n18 as any).value = n18$value }) } else attr(n18, 'value', c.value)
      }
      update(c)
      return { node: n18, update }
    })
    n16.append(n17)
    n1.append(n16)
    const n19 = document.createElement('ui-radio-group')
    n19.setAttribute('data-part', "sketch-canvas-group")
    n19.setAttribute('aria-label', "Size")
    n19.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.setSize($value) })
    const n20 = document.createComment('each')
    const n20list = keyed(n20, (z: any) => z.id, (z: any) => {
      const n21 = document.createElement('ui-radio')
      n21.setAttribute('data-part', "sketch-canvas-size")
      const update = (next: any) => {
        z = next
        attr(n21, 'aria-label', z.label)
        n21.style.setProperty('--dot', text(z.dot))
        n21.style.setProperty('--c', text(state.color))
        if ('value' in n21) { const n21$value = z.id; queueMicrotask(() => { if ((n21 as any).value !== n21$value) (n21 as any).value = n21$value }) } else attr(n21, 'value', z.id)
      }
      update(z)
      return { node: n21, update }
    })
    n19.append(n20)
    n1.append(n19)
    const n22 = document.createElement('div')
    n22.setAttribute('data-slot', "sketch-canvas-group")
    const n23 = document.createElement('button')
    n23.setAttribute('type', "button")
    n23.setAttribute('data-slot', "sketch-canvas-button")
    n23.setAttribute('aria-label', "Undo")
    n23.setAttribute('title', "Undo")
    n23.addEventListener('click', () => controller.undo())
    const n24 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n24.setAttribute('viewBox', "0 0 24 24")
    n24.setAttribute('aria-hidden', "true")
    n24.setAttribute('data-icon', "")
    const n25 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n25.setAttribute('d', "M9 14 4 9l5-5")
    n24.append(n25)
    const n26 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n26.setAttribute('d', "M4 9h10.5a5.5 5.5 0 0 1 0 11H11")
    n24.append(n26)
    n23.append(n24)
    n22.append(n23)
    const n27 = document.createElement('button')
    n27.setAttribute('type', "button")
    n27.setAttribute('data-slot', "sketch-canvas-button")
    n27.setAttribute('aria-label', "Redo")
    n27.setAttribute('title', "Redo")
    n27.addEventListener('click', () => controller.redo())
    const n28 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n28.setAttribute('viewBox', "0 0 24 24")
    n28.setAttribute('aria-hidden', "true")
    n28.setAttribute('data-icon', "")
    const n29 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n29.setAttribute('d', "m15 14 5-5-5-5")
    n28.append(n29)
    const n30 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n30.setAttribute('d', "M20 9H9.5a5.5 5.5 0 0 0 0 11H13")
    n28.append(n30)
    n27.append(n28)
    n22.append(n27)
    const n31 = document.createElement('button')
    n31.setAttribute('type', "button")
    n31.setAttribute('data-slot', "sketch-canvas-button")
    n31.setAttribute('aria-label', "Clear")
    n31.setAttribute('title', "Clear")
    n31.addEventListener('click', () => controller.clear())
    const n32 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n32.setAttribute('viewBox', "0 0 24 24")
    n32.setAttribute('aria-hidden', "true")
    n32.setAttribute('data-icon', "")
    const n33 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n33.setAttribute('d', "M3 6h18")
    n32.append(n33)
    const n34 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n34.setAttribute('d', "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6")
    n32.append(n34)
    const n35 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n35.setAttribute('d', "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2")
    n32.append(n35)
    n31.append(n32)
    n22.append(n31)
    const n36 = document.createElement('button')
    n36.setAttribute('type', "button")
    n36.setAttribute('data-slot', "sketch-canvas-button")
    n36.setAttribute('aria-label', "Download PNG")
    n36.setAttribute('title', "Download PNG")
    n36.addEventListener('click', () => controller.download())
    const n37 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n37.setAttribute('viewBox', "0 0 24 24")
    n37.setAttribute('aria-hidden', "true")
    n37.setAttribute('data-icon', "")
    const n38 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n38.setAttribute('d', "M12 15V3")
    n37.append(n38)
    const n39 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n39.setAttribute('d', "m7 10 5 5 5-5")
    n37.append(n39)
    const n40 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n40.setAttribute('d', "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4")
    n37.append(n40)
    n36.append(n37)
    n22.append(n36)
    n1.append(n22)
    n0.append(n1)
    const n41 = document.createElement('div')
    n41.setAttribute('data-slot', "sketch-canvas-surface")
    n41.setAttribute('tabindex', "0")
    n41.setAttribute('role', "application")
    n41.setAttribute('aria-roledescription', "drawing canvas")
    const n42 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n42.setAttribute('data-slot', "sketch-canvas-svg")
    n42.setAttribute('aria-hidden', "true")
    const n43 = document.createComment('each')
    const n43list = keyed(n43, (s: any) => s.id, (s: any) => {
      const n44 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n44.setAttribute('data-slot', "sketch-canvas-stroke")
      const update = (next: any) => {
        s = next
        attr(n44, 'd', s.d)
        attr(n44, 'data-tool', s.tool)
        attr(n44, 'data-fading', s.fading ? '' : undefined)
        attr(n44, 'stroke-width', s.width)
        n44.style.setProperty('--c', text(s.color))
      }
      update(s)
      return { node: n44, update }
    })
    n42.append(n43)
    const n45 = document.createComment('if')
    const n45show = toggle(n45, () => {
      const n46 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n46.setAttribute('data-slot', "sketch-canvas-stroke")
      n46.setAttribute('data-live', "")
      return { nodes: [n46], update: () => {
        attr(n46, 'd', state.live?.d ?? '')
        attr(n46, 'data-tool', state.live?.tool ?? 'pen')
        attr(n46, 'stroke-width', state.live?.width ?? '2')
        n46.style.setProperty('--c', text(state.live?.color ?? ''))
      } }
    }, undefined)
    n42.append(n45)
    n41.append(n42)
    const n47 = document.createComment('if')
    const n47show = toggle(n47, () => {
      const n48 = document.createElement('p')
      n48.setAttribute('data-slot', "sketch-canvas-hint")
      n48.setAttribute('aria-hidden', "true")
      const n49 = document.createTextNode('')
      n48.append(n49)
      return { nodes: [n48], update: () => {
        n49.data = text('Draw anywhere')
      } }
    }, undefined)
    n41.append(n47)
    const n50 = document.createComment('if')
    const n50show = toggle(n50, () => {
      const n51 = document.createElement('span')
      n51.setAttribute('data-slot', "sketch-canvas-cursor")
      n51.setAttribute('aria-hidden', "true")
      return { nodes: [n51], update: () => {
        n51.style.setProperty('--x', text(state.cursor?.x ?? '0px'))
        n51.style.setProperty('--y', text(state.cursor?.y ?? '0px'))
        n51.style.setProperty('--size', text(state.cursor?.size ?? '4px'))
        n51.style.setProperty('--c', text(state.color))
      } }
    }, undefined)
    n41.append(n50)
    n0.append(n41)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-tool', state.tool)
      attr(n0, 'class', (this.className || undefined))
      attr(n3, 'aria-pressed', state.tool === 'pen' ? 'true' : 'false')
      attr(n7, 'aria-pressed', state.tool === 'highlighter' ? 'true' : 'false')
      attr(n11, 'aria-pressed', state.tool === 'eraser' ? 'true' : 'false')
      n17list(state.colors)
      if ('value' in n16) { const n16$value = state.colorPick; queueMicrotask(() => { if ((n16 as any).value !== n16$value) (n16 as any).value = n16$value }) } else attr(n16, 'value', state.colorPick)
      n20list(state.sizes)
      if ('value' in n19) { const n19$value = state.sizePick; queueMicrotask(() => { if ((n19 as any).value !== n19$value) (n19 as any).value = n19$value }) } else attr(n19, 'value', state.sizePick)
      n23.toggleAttribute('disabled', Boolean(!state.canUndo))
      n27.toggleAttribute('disabled', Boolean(!state.canRedo))
      n31.toggleAttribute('disabled', Boolean(state.empty))
      n36.toggleAttribute('disabled', Boolean(state.empty))
      attr(n41, 'aria-label', state.summary)
      n43list(state.strokes)
      n45show(Boolean(state.live))
      n47show(Boolean(state.empty))
      n50show(Boolean(state.cursor))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'sketch-canvas', controller: controller, agent: {'actions':{'undo':'Take back the last stroke.','redo':'Put back a stroke that was taken back.','clear':'Clear the sketch.','toPng':'Read the sketch as a PNG data URL.','download':'Download the sketch as a PNG.'}} })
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

export function defineSketchCanvas(tag = 'us-sketch-canvas') {
  if (!customElements.get(tag)) customElements.define(tag, SketchCanvasElement)
}
