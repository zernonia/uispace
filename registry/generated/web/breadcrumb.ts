// Generated from registry/breadcrumb/breadcrumb.spec.mjs: edit the spec, then run `pnpm generate`.
// A trail of links to the current page; long trails fold their middle into an ellipsis.
// <us-breadcrumb>: set `items`, `max` as properties, listen for  (the event's detail).
import { createBreadcrumb, type Crumb } from '@uispace/core/breadcrumb'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class BreadcrumbElement extends HTMLElement {

  #controller = createBreadcrumb({
    items: [] as Crumb[],
    max: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: Crumb[] = [] as Crumb[]
  get items(): Crumb[] { return this.#items }
  set items(value: Crumb[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #max?: number
  get max(): number | undefined { return this.#max }
  set max(value: number | undefined) {
    this.#max = value
    this.#controller.setMax(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('nav')
    n0.setAttribute('aria-label', "Breadcrumb")
    n0.setAttribute('data-slot', "breadcrumb-nav")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('ol')
    n1.setAttribute('data-slot', "breadcrumb")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (crumb: any) => crumb.id, (crumb: any) => {
      const n3 = document.createElement('li')
      n3.setAttribute('data-slot', "breadcrumb-item")
      const n4 = document.createComment('if')
      const n4show = toggle(n4, () => {
        const n5 = document.createElement('button')
        n5.setAttribute('type', "button")
        n5.setAttribute('data-slot', "breadcrumb-ellipsis")
        n5.setAttribute('aria-label', "Show the full path")
        n5.addEventListener('click', () => controller.expand())
        const n6 = document.createTextNode("…")
        n5.append(n6)
        return { nodes: [n5], update: () => {
        } }
      }, () => {
        const n7 = document.createComment('if')
        const n7show = toggle(n7, () => {
          const n8 = document.createElement('span')
          n8.setAttribute('aria-current', "page")
          n8.setAttribute('data-slot', "breadcrumb-page")
          const n9 = document.createTextNode('')
          n8.append(n9)
          return { nodes: [n8], update: () => {
            n9.data = text(crumb.label)
          } }
        }, () => {
          const n10 = document.createElement('a')
          n10.setAttribute('data-slot', "breadcrumb-link")
          const n11 = document.createTextNode('')
          n10.append(n11)
          return { nodes: [n10], update: () => {
            attr(n10, 'href', crumb.href ?? '#')
            n11.data = text(crumb.label)
          } }
        })
        return { nodes: [n7], update: () => {
          n7show(Boolean(crumb.current))
        } }
      })
      n3.append(n4)
      const update = (next: any) => {
        crumb = next
        n4show(Boolean(crumb.ellipsis))
      }
      update(crumb)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n2list(state.entries)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'breadcrumb', controller: controller, agent: {'actions':{'expand':'Show the folded middle of the trail.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineBreadcrumb(tag = 'us-breadcrumb') {
  if (!customElements.get(tag)) customElements.define(tag, BreadcrumbElement)
}
