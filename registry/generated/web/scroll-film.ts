// Generated from registry/scroll-film/scroll-film.spec.mjs: edit the spec, then run `pnpm generate`.
// A product film played by scrolling: it turns, comes apart and goes back together frame by frame, with a line of text for each part.
// <us-scroll-film>: set `frames`, `draw`, `captions`, `screens`, `label` as properties, listen for "progress" (the event's detail).
import { createScrollFilm, type FilmCaption, type FilmDraw } from '@uispace/core/scroll-film'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class ScrollFilmElement extends HTMLElement {

  #controller = createScrollFilm({
    frames: undefined,
    draw: undefined,
    captions: undefined,
    screens: undefined,
    label: undefined,
    onProgress: (detail) => this.dispatchEvent(new CustomEvent('progress', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #frames?: string[]
  get frames(): string[] | undefined { return this.#frames }
  set frames(value: string[] | undefined) {
    this.#frames = value
    this.#controller.setFrames(value)
  }

  #draw?: FilmDraw
  get draw(): FilmDraw | undefined { return this.#draw }
  set draw(value: FilmDraw | undefined) {
    this.#draw = value
    this.#controller.setDraw(value)
  }

  #captions?: FilmCaption[]
  get captions(): FilmCaption[] | undefined { return this.#captions }
  set captions(value: FilmCaption[] | undefined) {
    this.#captions = value
    this.#controller.setCaptions(value)
  }

  #screens?: number
  get screens(): number | undefined { return this.#screens }
  set screens(value: number | undefined) {
    this.#screens = value
    this.#controller.setScreens(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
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
    n0.setAttribute('data-slot', "scroll-film")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "scroll-film-stage")
    const n2 = document.createElement('canvas')
    n2.setAttribute('data-slot', "scroll-film-canvas")
    n2.setAttribute('role', "img")
    n1.append(n2)
    const n3 = document.createElement('div')
    n3.setAttribute('data-slot', "scroll-film-captions")
    const n4 = document.createComment('each')
    const n4list = keyed(n4, (c: any) => c.id, (c: any) => {
      const n5 = document.createElement('div')
      n5.setAttribute('data-slot', "scroll-film-caption")
      const n6 = document.createElement('b')
      const n7 = document.createTextNode('')
      n6.append(n7)
      n5.append(n6)
      const n8 = document.createComment('if')
      const n8show = toggle(n8, () => {
        const n9 = document.createElement('p')
        const n10 = document.createTextNode('')
        n9.append(n10)
        return { nodes: [n9], update: () => {
          n10.data = text(c.text)
        } }
      }, undefined)
      n5.append(n8)
      const update = (next: any) => {
        c = next
        attr(n5, 'data-on', c.on ? '' : undefined)
        n7.data = text(c.title)
        n8show(Boolean(c.text))
      }
      update(c)
      return { node: n5, update }
    })
    n3.append(n4)
    n1.append(n3)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--screens', text(state.tall))
      attr(n2, 'aria-label', state.label)
      n4list(state.captions)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'scroll-film', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineScrollFilm(tag = 'us-scroll-film') {
  if (!customElements.get(tag)) customElements.define(tag, ScrollFilmElement)
}
