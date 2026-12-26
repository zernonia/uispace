// Generated from registry/photo-pile/photo-pile.spec.mjs: edit the spec, then run `pnpm generate`.
// Prints scattered on a table. Pick one up, throw it and it slides to a stop; one press lays them all out in rows.
// <us-photo-pile>: set `photos`, `label` as properties, listen for "pick" (the event's detail).
import { createPhotoPile, type PilePhoto } from '@uispace/core/photo-pile'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class PhotoPileElement extends HTMLElement {

  #controller = createPhotoPile({
    photos: [] as PilePhoto[],
    label: undefined,
    onPick: (detail) => this.dispatchEvent(new CustomEvent('pick', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #photos: PilePhoto[] = [] as PilePhoto[]
  get photos(): PilePhoto[] { return this.#photos }
  set photos(value: PilePhoto[]) {
    this.#photos = value
    this.#controller.setPhotos(value)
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
    n0.setAttribute('data-slot', "photo-pile")
    n0.setAttribute('role', "group")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "photo-pile-table")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (p: any) => p.id, (p: any) => {
      const n3 = document.createElement('figure')
      n3.setAttribute('data-slot', "photo-pile-print")
      n3.setAttribute('tabindex', "0")
      n3.setAttribute('role', "group")
      const n4 = document.createElement('img')
      n4.setAttribute('draggable', "false")
      n4.setAttribute('decoding', "async")
      n3.append(n4)
      const n5 = document.createComment('if')
      const n5show = toggle(n5, () => {
        const n6 = document.createElement('figcaption')
        n6.setAttribute('aria-hidden', "true")
        const n7 = document.createTextNode('')
        n6.append(n7)
        return { nodes: [n6], update: () => {
          n7.data = text(p.caption)
        } }
      }, undefined)
      n3.append(n5)
      const update = (next: any) => {
        p = next
        attr(n3, 'data-id', p.id)
        attr(n3, 'aria-label', p.label)
        n3.style.setProperty('--i', text(p.i))
        attr(n4, 'src', p.image)
        attr(n4, 'alt', p.alt)
        n5show(Boolean(p.caption))
      }
      update(p)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const n8 = document.createElement('button')
    n8.setAttribute('type', "button")
    n8.setAttribute('data-slot', "photo-pile-tidy")
    n8.addEventListener('click', () => controller.toggle())
    const n9 = document.createTextNode('')
    n8.append(n9)
    n0.append(n8)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
      attr(n0, 'class', (this.className || undefined))
      n2list(state.photos)
      n9.data = text(state.tidy ? 'Scatter' : 'Tidy up')
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'photo-pile', controller: controller, agent: {'actions':{'toggle':'Lay the photos out in rows, or scatter them.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function definePhotoPile(tag = 'us-photo-pile') {
  if (!customElements.get(tag)) customElements.define(tag, PhotoPileElement)
}
