// Generated from registry/skeleton/skeleton.spec.mjs: edit the spec, then run `pnpm generate`.
// A shimmering placeholder shaped like what is loading; the real content fades in when it arrives.
// <us-skeleton>: set `loading`, `lines`, `avatar` as properties, listen for  (the event's detail); children fill the content.
import { createSkeleton } from '@uispace/core/skeleton'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class SkeletonElement extends HTMLElement {

  #given?: Node[]
  #controller = createSkeleton({
    loading: undefined,
    lines: undefined,
    avatar: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #loading?: boolean
  get loading(): boolean | undefined { return this.#loading }
  set loading(value: boolean | undefined) {
    this.#loading = value
    this.#controller.setLoading(value)
  }

  #lines?: number
  get lines(): number | undefined { return this.#lines }
  set lines(value: number | undefined) {
    this.#lines = value
    this.#controller.setLines(value)
  }

  #avatar?: boolean
  get avatar(): boolean | undefined { return this.#avatar }
  set avatar(value: boolean | undefined) {
    this.#avatar = value
    this.#controller.setAvatar(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "skeleton-block")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('div')
      n2.setAttribute('data-slot', "skeleton-placeholder")
      n2.setAttribute('aria-hidden', "true")
      const n3 = document.createComment('if')
      const n3show = toggle(n3, () => {
        const n4 = document.createElement('span')
        n4.setAttribute('data-slot', "skeleton")
        n4.setAttribute('data-shape', "circle")
        return { nodes: [n4], update: () => {
        } }
      }, undefined)
      n2.append(n3)
      const n5 = document.createElement('div')
      n5.setAttribute('data-slot', "skeleton-lines")
      const n6 = document.createComment('each')
      const n6list = keyed(n6, (bar: any) => bar.id, (bar: any) => {
        const n7 = document.createElement('span')
        n7.setAttribute('data-slot', "skeleton")
        const update = (next: any) => {
          bar = next
          n7.style.setProperty('--skeleton-width', text(bar.width))
        }
        update(bar)
        return { node: n7, update }
      })
      n5.append(n6)
      n2.append(n5)
      return { nodes: [n2], update: () => {
        n3show(Boolean(state.avatar))
        n6list(state.bars)
      } }
    }, () => {
      const n8 = document.createElement('div')
      n8.setAttribute('data-slot', "skeleton-content")
      const n9 = document.createElement('span')
      n9.style.display = 'contents'
      const n9given = slotted(given, 'default')
      const n9render = n9given.length ? () => n9given : undefined
      if (!n9render) (() => {

        n9.append()
        return () => {
        }
      })()
      if (n9render) n9.append(...[n9render()].flat())
      n8.append(n9)
      return { nodes: [n8], update: () => {
      } }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-busy', state.loading ? 'true' : 'false')
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.loading))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'skeleton', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSkeleton(tag = 'us-skeleton') {
  if (!customElements.get(tag)) customElements.define(tag, SkeletonElement)
}
