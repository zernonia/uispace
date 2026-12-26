// Generated from registry/limelight-nav/limelight-nav.spec.mjs: edit the spec, then run `pnpm generate`.
// A bar of icon tabs with a lamp over the active one; the lamp and its cone of light glide to whichever you pick.
// <us-limelight-nav>: set `items`, `value` as properties, listen for "valuechange" (the event's detail).
import { createLimelightNav, type LimelightItem } from '@uispace/core/limelight-nav'
import { attr, keyed, text } from '@uispace/web/render'

export class LimelightNavElement extends HTMLElement {

  #controller = createLimelightNav({
    items: [] as LimelightItem[],
    value: undefined,
    onValueChange: (detail) => this.dispatchEvent(new CustomEvent('valuechange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: LimelightItem[] = [] as LimelightItem[]
  get items(): LimelightItem[] { return this.#items }
  set items(value: LimelightItem[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #value?: string
  get value(): string | undefined { return this.#value }
  set value(value: string | undefined) {
    this.#value = value
    this.#controller.setValue(value)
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
    n0.setAttribute('data-slot', "limelight-nav")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('span')
    n1.setAttribute('data-slot', "limelight-nav-light")
    n1.setAttribute('aria-hidden', "true")
    n0.append(n1)
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (tab: any) => tab.id, (tab: any) => {
      const n3 = document.createElement('button')
      n3.setAttribute('type', "button")
      n3.setAttribute('data-slot', "limelight-nav-tab")
      n3.addEventListener('click', () => controller.select(tab.id))
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "limelight-nav-icon")
      n4.setAttribute('aria-hidden', "true")
      const n5 = document.createTextNode('')
      n4.append(n5)
      n3.append(n4)
      const update = (next: any) => {
        tab = next
        attr(n3, 'data-id', tab.id)
        attr(n3, 'aria-label', tab.label)
        attr(n3, 'aria-current', tab.active ? 'page' : undefined)
        n5.data = text(tab.icon)
      }
      update(tab)
      return { node: n3, update }
    })
    n0.append(n2)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n2list(state.tabs)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'limelight-nav', controller: controller, agent: {'actions':{'select':'Switch to a tab: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineLimelightNav(tag = 'us-limelight-nav') {
  if (!customElements.get(tag)) customElements.define(tag, LimelightNavElement)
}
