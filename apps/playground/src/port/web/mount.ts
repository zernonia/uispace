import { clamp, holding, keyed } from '../stepper-core'

/** <stepper-count label="Guests" default-value="3" max="8"></stepper-count>, with a `value-change` event. */
export class StepperCount extends HTMLElement {
  static observedAttributes = ['value', 'default-value', 'min', 'max', 'step', 'label', 'buttons']
  #given: Record<string, any> = {}
  #inner?: number
  #less = holding(() => this.#go(this.#shown - this.step))
  #more = holding(() => this.#go(this.#shown + this.step))

  // Attributes are text: numbers are made of them here, once.
  attributeChangedCallback(name: string, _: string | null, text: string | null) {
    const key = name.replace(/-(\w)/g, (_, c) => c.toUpperCase())
    this.#given[key] = text === null ? undefined : key === 'label' ? text : key === 'buttons' ? text !== 'false' : Number(text)
    this.#draw()
  }
  get min(): number { return this.#given.min ?? 0 } set min(v: number) { this.#set('min', v) }
  get max(): number { return this.#given.max ?? 10 } set max(v: number) { this.#set('max', v) }
  get step(): number { return this.#given.step ?? 1 } set step(v: number) { this.#set('step', v) }
  get label(): string { return this.#given.label ?? '' } set label(v: string) { this.#set('label', v) }
  get buttons(): boolean { return this.#given.buttons ?? true } set buttons(v: boolean) { this.#set('buttons', v) }
  get value(): number | undefined { return this.#given.value } set value(v: number | undefined) { this.#set('value', v) }
  get defaultValue(): number { return this.#given.defaultValue ?? 0 } set defaultValue(v: number) { this.#set('defaultValue', v) }
  #set(k: string, v: unknown) { this.#given[k] = v; this.#draw() }
  get #shown() { return this.value ?? this.#inner ?? this.defaultValue }

  connectedCallback() { this.#draw() }
  disconnectedCallback() { this.#less.stop(); this.#more.stop() }

  #go(to: number) {
    const next = clamp(to, this)
    if (next === this.#shown) return
    this.#inner = next
    this.#draw()
    this.dispatchEvent(new CustomEvent('value-change', { detail: next }))
  }
  #button(text: string, word: string, by: number, hold: ReturnType<typeof holding>) {
    const b = document.createElement('button')
    b.type = 'button'; b.tabIndex = -1; b.textContent = text; b.dataset.word = word
    b.onpointerdown = hold.start; b.onpointerup = b.onpointerleave = b.onpointercancel = hold.stop
    b.onclick = (e) => { if (e.detail === 0) this.#go(this.#shown + by * this.step) }
    return b
  }
  /** The parts are made once and changed in place, so that a press or the focus is never lost. */
  #draw() {
    if (!this.isConnected) return
    let box = this.querySelector('.stepper')
    if (!box) {
      box = document.createElement('div'); box.className = 'stepper'
      const n = document.createElement('span'); n.setAttribute('role', 'spinbutton'); n.tabIndex = 0
      n.onkeydown = (e) => { const to = keyed(e.key, { shown: this.#shown, min: this.min, max: this.max, step: this.step }); if (to === undefined) return; e.preventDefault(); this.#go(to) }
      box.append(n); this.append(box)
    }
    const n = box.querySelector('span')!, has = box.querySelectorAll('button')
    if (this.buttons && !has.length) { n.before(this.#button('−', 'Less', -1, this.#less)); n.after(this.#button('+', 'More', 1, this.#more)) }
    if (!this.buttons) has.forEach((b) => b.remove())
    n.textContent = String(this.#shown)
    for (const [k, v] of Object.entries({ 'aria-label': this.label, 'aria-valuenow': this.#shown, 'aria-valuemin': this.min, 'aria-valuemax': this.max })) n.setAttribute(k, String(v))
    for (const b of box.querySelectorAll('button')) { b.setAttribute('aria-label', `${b.dataset.word}, ${this.label}`); b.setAttribute('aria-disabled', String(b.dataset.word === 'Less' ? this.#shown <= this.min : this.#shown >= this.max)) }
  }
}
customElements.define('stepper-count', StepperCount)
export function mount(el: HTMLElement, first: any) {
  const c = document.createElement('stepper-count') as StepperCount; let on = first.onChange; c.addEventListener('value-change', (e) => on?.((e as CustomEvent).detail))
  const set = ({ onChange, ...p }: any) => { on = onChange; for (const k of ['value', 'defaultValue', 'min', 'max', 'step', 'label', 'buttons']) (c as any)[k] = p[k] }
  set(first); el.append(c)
  return { set, remove: () => c.remove() }
}
