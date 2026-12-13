// Web Components adapter: <ui-motion> wraps one child and drives it.
// Props are a JS property (objects don't fit attributes); exit() animates, then removes.
import { createMotion, type MotionController, type MotionProps } from '@uispace/core/motion'

export class UiMotion extends HTMLElement {
  #c?: MotionController
  #props: MotionProps = {}
  get props() { return this.#props }
  set props(p: MotionProps) { this.#props = p; this.#c?.update(p) }
  connectedCallback() {
    this.style.display = 'contents'
    const el = this.firstElementChild as HTMLElement | null
    if (el && !this.#c) this.#c = createMotion(el, this.#props)
  }
  disconnectedCallback() { this.#c?.destroy(); this.#c = undefined }
  async exit() { await this.#c?.exit(); this.remove() }
}

export function defineUiMotion() {
  if (!customElements.get('ui-motion')) customElements.define('ui-motion', UiMotion)
}

// Utilities: the framework-free sources, used as they are (createX → get / subscribe).
export * from '@uispace/core/utils'
