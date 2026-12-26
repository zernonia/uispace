// Generated from registry/persona/persona.spec.mjs: edit the spec, then run `pnpm generate`.
// Turns any name into an avatar of its own that looks at your pointer, reacts to hover and press, and shows what a person or an agent is doing. 13 styles.
// <us-persona>: set `name`, `variant`, `status`, `level`, `size`, `traits`, `brand`, `colors`, `frame`, `finish`, `ring`, `popOut`, `transparent`, `move`, `motion`, `gaze`, `hover`, `bounce`, `speed`, `decorative` as properties, listen for "moveend" (the event's detail).
import { createPersona, type PersonaStyle, type PersonaStatus, type PersonaTraits, type PersonaFrame, type PersonaFinish, type PersonaMotion } from '@uispace/core/persona'
import { attr, text } from '@uispace/web/render'

export class PersonaElement extends HTMLElement {

  #controller = createPersona({
    name: undefined as unknown as string,
    variant: undefined,
    status: undefined,
    level: undefined,
    size: undefined,
    traits: undefined,
    brand: undefined,
    colors: undefined,
    frame: undefined,
    finish: undefined,
    ring: undefined,
    popOut: undefined,
    transparent: undefined,
    move: undefined,
    motion: undefined,
    gaze: undefined,
    hover: undefined,
    bounce: undefined,
    speed: undefined,
    decorative: undefined,
    onMoveEnd: (detail) => this.dispatchEvent(new CustomEvent('moveend', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #name: string = undefined as unknown as string
  get name(): string { return this.#name }
  set name(value: string) {
    this.#name = value
    this.#controller.setName(value)
  }

  #variant?: string | PersonaStyle
  get variant(): string | PersonaStyle | undefined { return this.#variant }
  set variant(value: string | PersonaStyle | undefined) {
    this.#variant = value
    this.#controller.setVariant(value)
  }

  #status?: PersonaStatus
  get status(): PersonaStatus | undefined { return this.#status }
  set status(value: PersonaStatus | undefined) {
    this.#status = value
    this.#controller.setStatus(value)
  }

  #level?: number
  get level(): number | undefined { return this.#level }
  set level(value: number | undefined) {
    this.#level = value
    this.#controller.setLevel(value)
  }

  #size?: number
  get size(): number | undefined { return this.#size }
  set size(value: number | undefined) {
    this.#size = value
    this.#controller.setSize(value)
  }

  #traits?: PersonaTraits
  get traits(): PersonaTraits | undefined { return this.#traits }
  set traits(value: PersonaTraits | undefined) {
    this.#traits = value
    this.#controller.setTraits(value)
  }

  #brand?: string
  get brand(): string | undefined { return this.#brand }
  set brand(value: string | undefined) {
    this.#brand = value
    this.#controller.setBrand(value)
  }

  #colors?: string[]
  get colors(): string[] | undefined { return this.#colors }
  set colors(value: string[] | undefined) {
    this.#colors = value
    this.#controller.setColors(value)
  }

  #frame?: PersonaFrame
  get frame(): PersonaFrame | undefined { return this.#frame }
  set frame(value: PersonaFrame | undefined) {
    this.#frame = value
    this.#controller.setFrame(value)
  }

  #finish?: PersonaFinish
  get finish(): PersonaFinish | undefined { return this.#finish }
  set finish(value: PersonaFinish | undefined) {
    this.#finish = value
    this.#controller.setFinish(value)
  }

  #ring?: number
  get ring(): number | undefined { return this.#ring }
  set ring(value: number | undefined) {
    this.#ring = value
    this.#controller.setRing(value)
  }

  #popOut?: boolean
  get popOut(): boolean | undefined { return this.#popOut }
  set popOut(value: boolean | undefined) {
    this.#popOut = value
    this.#controller.setPopOut(value)
  }

  #transparent?: boolean
  get transparent(): boolean | undefined { return this.#transparent }
  set transparent(value: boolean | undefined) {
    this.#transparent = value
    this.#controller.setTransparent(value)
  }

  #move?: string
  get move(): string | undefined { return this.#move }
  set move(value: string | undefined) {
    this.#move = value
    this.#controller.setMove(value)
  }

  #motion?: PersonaMotion
  get motion(): PersonaMotion | undefined { return this.#motion }
  set motion(value: PersonaMotion | undefined) {
    this.#motion = value
    this.#controller.setMotion(value)
  }

  #gaze?: number
  get gaze(): number | undefined { return this.#gaze }
  set gaze(value: number | undefined) {
    this.#gaze = value
    this.#controller.setGaze(value)
  }

  #hover?: number
  get hover(): number | undefined { return this.#hover }
  set hover(value: number | undefined) {
    this.#hover = value
    this.#controller.setHover(value)
  }

  #bounce?: number
  get bounce(): number | undefined { return this.#bounce }
  set bounce(value: number | undefined) {
    this.#bounce = value
    this.#controller.setBounce(value)
  }

  #speed?: number
  get speed(): number | undefined { return this.#speed }
  set speed(value: number | undefined) {
    this.#speed = value
    this.#controller.setSpeed(value)
  }

  #decorative?: boolean
  get decorative(): boolean | undefined { return this.#decorative }
  set decorative(value: boolean | undefined) {
    this.#decorative = value
    this.#controller.setDecorative(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('span')
    n0.setAttribute('data-slot', "persona")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('img')
    n1.setAttribute('data-slot', "persona-picture")
    n1.setAttribute('draggable', "false")
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-status', state.status)
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--persona-size', text(state.size))
      attr(n1, 'src', state.src)
      attr(n1, 'alt', state.alt)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'persona', controller: controller, agent: {'actions':{'play':'Play a move: wink, nod, shake, hop, flip, twirl, squish, melt, burst, heart, star or dash (clay only)'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function definePersona(tag = 'us-persona') {
  if (!customElements.get(tag)) customElements.define(tag, PersonaElement)
}
