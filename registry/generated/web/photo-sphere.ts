// Generated from registry/photo-sphere/photo-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
// Photographs all round a globe. Flick it and it spins on; press one and it comes to the front with its name.
// <us-photo-sphere>: set `items`, `spin`, `label` as properties, listen for "select" (the event's detail).
import { createPhotoSphere, type SpherePhoto } from '@uispace/core/photo-sphere'
import { attr, keyed, text } from '@uispace/web/render'

export class PhotoSphereElement extends HTMLElement {

  #controller = createPhotoSphere({
    items: [] as SpherePhoto[],
    spin: undefined,
    label: undefined,
    onSelect: (detail) => this.dispatchEvent(new CustomEvent('select', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: SpherePhoto[] = [] as SpherePhoto[]
  get items(): SpherePhoto[] { return this.#items }
  set items(value: SpherePhoto[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #spin?: number
  get spin(): number | undefined { return this.#spin }
  set spin(value: number | undefined) {
    this.#spin = value
    this.#controller.setSpin(value)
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
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "photo-sphere")
    n0.setAttribute('role', "group")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "photo-sphere-ball")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (t: any) => t.key, (t: any) => {
      const n3 = document.createElement('button')
      n3.setAttribute('type', "button")
      n3.setAttribute('data-slot', "photo-sphere-tile")
      n3.addEventListener('click', () => controller.pick(t.id, t.at))
      const n4 = document.createElement('img')
      n4.setAttribute('alt', "")
      n4.setAttribute('draggable', "false")
      n4.setAttribute('decoding', "async")
      n3.append(n4)
      const update = (next: any) => {
        t = next
        attr(n3, 'data-at', t.at)
        attr(n3, 'tabindex', t.real ? 0 : -1)
        attr(n3, 'aria-hidden', t.real ? undefined : 'true')
        attr(n3, 'aria-label', t.label)
        attr(n3, 'data-on', t.on ? '' : undefined)
        n3.style.setProperty('--lon', text(t.lon))
        n3.style.setProperty('--lat', text(t.lat))
        attr(n4, 'src', t.image)
      }
      update(t)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const n5 = document.createElement('p')
    n5.setAttribute('data-slot', "photo-sphere-label")
    n5.setAttribute('role', "status")
    const n6 = document.createTextNode('')
    n5.append(n6)
    n0.append(n5)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
      attr(n0, 'data-picked', state.picked ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n2list(state.tiles)
      n6.data = text(state.picked)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'photo-sphere', controller: controller, agent: {'actions':{'pick':'Bring a photo to the front: pass its id.','clear':'Put it back.'}} })
    root.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function definePhotoSphere(tag = 'us-photo-sphere') {
  if (!customElements.get(tag)) customElements.define(tag, PhotoSphereElement)
}
