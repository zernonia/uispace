// Generated from registry/waveform-trimmer/waveform-trimmer.spec.mjs: edit the spec, then run `pnpm generate`.
// Trim a sound on its own waveform: pull two handles, keep the piece or cut it out, hear exactly that on a loop, and take it as a file.
// <us-waveform-trimmer>: set `src`, `name`, `start`, `end`, `cut`, `loop`, `minLength` as properties, listen for "change", "save" (the event's detail).
import { createWaveformTrimmer } from '@uispace/core/waveform-trimmer'
import { attr, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/segmented-control'

export class WaveformTrimmerElement extends HTMLElement {

  #controller = createWaveformTrimmer({
    src: undefined as unknown as string | Blob,
    name: undefined,
    start: undefined,
    end: undefined,
    cut: undefined,
    loop: undefined,
    minLength: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
    onSave: (detail) => this.dispatchEvent(new CustomEvent('save', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #src: string | Blob = undefined as unknown as string | Blob
  get src(): string | Blob { return this.#src }
  set src(value: string | Blob) {
    this.#src = value
    this.#controller.setSrc(value)
  }

  #name?: string
  get name(): string | undefined { return this.#name }
  set name(value: string | undefined) {
    this.#name = value
    this.#controller.setName(value)
  }

  #start?: number
  get start(): number | undefined { return this.#start }
  set start(value: number | undefined) {
    this.#start = value
    this.#controller.setStart(value)
  }

  #end?: number
  get end(): number | undefined { return this.#end }
  set end(value: number | undefined) {
    this.#end = value
    this.#controller.setEnd(value)
  }

  #cut?: boolean
  get cut(): boolean | undefined { return this.#cut }
  set cut(value: boolean | undefined) {
    this.#cut = value
    this.#controller.setCut(value)
  }

  #loop?: boolean
  get loop(): boolean | undefined { return this.#loop }
  set loop(value: boolean | undefined) {
    this.#loop = value
    this.#controller.setLoop(value)
  }

  #minLength?: number
  get minLength(): number | undefined { return this.#minLength }
  set minLength(value: number | undefined) {
    this.#minLength = value
    this.#controller.setMinLength(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "waveform-trimmer")
    n0.setAttribute('role', "group")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "waveform-trimmer-head")
    const n2 = document.createElement('span')
    const n3 = document.createElement('b')
    const n4 = document.createTextNode('')
    n3.append(n4)
    n2.append(n3)
    const n5 = document.createElement('small')
    const n6 = document.createTextNode('')
    n5.append(n6)
    n2.append(n5)
    n1.append(n2)
    const n7 = document.createElement('ui-segmented-control')
    n7.setAttribute('data-part', "waveform-trimmer-modes")
    n7.setAttribute('aria-label', "What to do with the piece")
    n7.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.mode($value) })
    const n8 = document.createElement('ui-segmented-control-indicator')
    n7.append(n8)
    const n9 = document.createElement('ui-segmented-control-item')
    n9.setAttribute('value', "keep")
    const n10 = document.createTextNode("Keep")
    n9.append(n10)
    n7.append(n9)
    const n11 = document.createElement('ui-segmented-control-item')
    n11.setAttribute('value', "cut")
    const n12 = document.createTextNode("Cut out")
    n11.append(n12)
    n7.append(n11)
    n1.append(n7)
    n0.append(n1)
    const n13 = document.createElement('div')
    n13.setAttribute('data-slot', "waveform-trimmer-track")
    const n14 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n14.setAttribute('data-slot', "waveform-trimmer-wave")
    n14.setAttribute('viewBox', "0 0 96 100")
    n14.setAttribute('preserveAspectRatio', "none")
    n14.setAttribute('aria-hidden', "true")
    const n15 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n14.append(n15)
    n13.append(n14)
    const n16 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n16.setAttribute('data-slot', "waveform-trimmer-wave")
    n16.setAttribute('data-in', "")
    n16.setAttribute('viewBox', "0 0 96 100")
    n16.setAttribute('preserveAspectRatio', "none")
    n16.setAttribute('aria-hidden', "true")
    const n17 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n16.append(n17)
    n13.append(n16)
    const n18 = document.createElement('div')
    n18.setAttribute('data-slot', "waveform-trimmer-piece")
    n18.setAttribute('aria-hidden', "true")
    n13.append(n18)
    const n19 = document.createElement('div')
    n19.setAttribute('data-slot', "waveform-trimmer-handle")
    n19.setAttribute('data-handle', "start")
    n19.setAttribute('role', "slider")
    n19.setAttribute('tabindex', "0")
    n19.setAttribute('aria-label', "Start")
    n19.setAttribute('aria-orientation', "horizontal")
    const n20 = document.createElement('i')
    n20.setAttribute('aria-hidden', "true")
    n19.append(n20)
    const n21 = document.createElement('span')
    n21.setAttribute('aria-hidden', "true")
    const n22 = document.createTextNode('')
    n21.append(n22)
    n19.append(n21)
    n13.append(n19)
    const n23 = document.createElement('div')
    n23.setAttribute('data-slot', "waveform-trimmer-handle")
    n23.setAttribute('data-handle', "end")
    n23.setAttribute('role', "slider")
    n23.setAttribute('tabindex', "0")
    n23.setAttribute('aria-label', "End")
    n23.setAttribute('aria-orientation', "horizontal")
    const n24 = document.createElement('i')
    n24.setAttribute('aria-hidden', "true")
    n23.append(n24)
    const n25 = document.createElement('span')
    n25.setAttribute('aria-hidden', "true")
    const n26 = document.createTextNode('')
    n25.append(n26)
    n23.append(n25)
    n13.append(n23)
    const n27 = document.createElement('div')
    n27.setAttribute('data-slot', "waveform-trimmer-playhead")
    n27.setAttribute('aria-hidden', "true")
    n13.append(n27)
    const n28 = document.createComment('if')
    const n28show = toggle(n28, () => {
      const n29 = document.createElement('p')
      n29.setAttribute('data-slot', "waveform-trimmer-wait")
      n29.setAttribute('role', "status")
      const n30 = document.createTextNode('')
      n29.append(n30)
      return { nodes: [n29], update: () => {
        n30.data = text(state.message)
      } }
    }, undefined)
    n13.append(n28)
    n0.append(n13)
    const n31 = document.createElement('footer')
    n31.setAttribute('data-slot', "waveform-trimmer-foot")
    const n32 = document.createElement('button')
    n32.setAttribute('type', "button")
    n32.setAttribute('data-slot', "waveform-trimmer-play")
    n32.addEventListener('click', () => controller.toggle())
    const n33 = document.createComment('if')
    const n33show = toggle(n33, () => {
      const n34 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n34.setAttribute('viewBox', "0 0 16 16")
      n34.setAttribute('aria-hidden', "true")
      const n35 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n35.setAttribute('d', "M4.500 4.500h7v7h-7z")
      n34.append(n35)
      return { nodes: [n34], update: () => {
      } }
    }, () => {
      const n36 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n36.setAttribute('viewBox', "0 0 16 16")
      n36.setAttribute('aria-hidden', "true")
      const n37 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n37.setAttribute('d', "M5 3.200v9.600L12.800 8Z")
      n36.append(n37)
      return { nodes: [n36], update: () => {
      } }
    })
    n32.append(n33)
    n31.append(n32)
    const n38 = document.createElement('button')
    n38.setAttribute('type', "button")
    n38.setAttribute('data-slot', "waveform-trimmer-loop")
    n38.setAttribute('aria-label', "Loop")
    n38.addEventListener('click', () => controller.toggleLoop())
    const n39 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n39.setAttribute('viewBox', "0 0 16 16")
    n39.setAttribute('aria-hidden', "true")
    const n40 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n40.setAttribute('d', "M3 8.500V7a3 3 0 0 1 3-3h6.500")
    n39.append(n40)
    const n41 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n41.setAttribute('d', "m10.500 2 2 2-2 2")
    n39.append(n41)
    const n42 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n42.setAttribute('d', "M13 7.500V9a3 3 0 0 1-3 3H3.500")
    n39.append(n42)
    const n43 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n43.setAttribute('d', "m5.500 14-2-2 2-2")
    n39.append(n43)
    n38.append(n39)
    n31.append(n38)
    const n44 = document.createElement('span')
    n44.setAttribute('data-slot', "waveform-trimmer-length")
    const n45 = document.createElement('small')
    const n46 = document.createTextNode("Result")
    n45.append(n46)
    n44.append(n45)
    const n47 = document.createElement('b')
    const n48 = document.createTextNode('')
    n47.append(n48)
    n44.append(n47)
    n31.append(n44)
    const n49 = document.createElement('button')
    n49.setAttribute('type', "button")
    n49.setAttribute('data-slot', "button")
    n49.setAttribute('data-variant', "solid")
    n49.addEventListener('click', () => controller.save())
    const n50 = document.createTextNode("Save clip")
    n49.append(n50)
    n31.append(n49)
    n0.append(n31)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.summary)
      attr(n0, 'data-status', state.status)
      attr(n0, 'data-cut', state.cut ? '' : undefined)
      attr(n0, 'data-playing', state.playing ? '' : undefined)
      attr(n0, 'data-holding', state.holding !== '' ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--a', text(state.a))
      n0.style.setProperty('--b', text(state.b))
      n4.data = text(state.name)
      n6.data = text(state.full)
      if ('value' in n7) { const n7$value = state.mode; queueMicrotask(() => { if ((n7 as any).value !== n7$value) (n7 as any).value = n7$value }) } else attr(n7, 'value', state.mode)
      attr(n15, 'd', state.path)
      attr(n17, 'd', state.path)
      attr(n19, 'aria-valuenow', state.startNow)
      attr(n19, 'aria-valuemin', 0)
      attr(n19, 'aria-valuemax', state.startMax)
      attr(n19, 'aria-valuetext', state.startText)
      attr(n19, 'data-held', state.holding === 'start' ? '' : undefined)
      n22.data = text(state.start)
      attr(n23, 'aria-valuenow', state.endNow)
      attr(n23, 'aria-valuemin', state.endMin)
      attr(n23, 'aria-valuemax', state.max)
      attr(n23, 'aria-valuetext', state.endText)
      attr(n23, 'data-held', state.holding === 'end' ? '' : undefined)
      n26.data = text(state.end)
      n28show(Boolean(!state.ready))
      attr(n32, 'aria-label', state.playing ? 'Stop' : 'Play the result')
      n32.toggleAttribute('disabled', Boolean(!state.ready))
      n33show(Boolean(state.playing))
      attr(n38, 'aria-pressed', state.loop ? 'true' : 'false')
      n48.data = text(state.length)
      n49.toggleAttribute('disabled', Boolean(!state.ready))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'waveform-trimmer', controller: controller, agent: {'actions':{'trim':'Set both ends in seconds: pass the start and the end.','mode':'Pass \'keep\' to keep what is between the handles, or \'cut\' to take it out.','toggle':'Play or stop the result.','toggleLoop':'Loop the result, or play it once.','save':'Make the file: it arrives in the save event.'}} })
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

export function defineWaveformTrimmer(tag = 'us-waveform-trimmer') {
  if (!customElements.get(tag)) customElements.define(tag, WaveformTrimmerElement)
}
