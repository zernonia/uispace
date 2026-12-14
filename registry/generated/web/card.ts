// Generated from registry/card/card.spec.mjs: edit the spec, then run `pnpm generate`.
// A surface with a header (title, description, action), content and a footer.
// <us-card>: set  as properties, listen for  (the event's detail); children fill slot="title", slot="description", slot="action", the content, slot="footer".
import { createCard } from '@uispace/core/card'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class CardElement extends HTMLElement {

  #given?: Node[]
  #controller = createCard({
  })
  #unsubscribe?: () => void

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "card")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "card-header")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "card-title")
    const n3 = document.createElement('span')
    n3.style.display = 'contents'
    const n3given = slotted(given, 'title')
    const n3render = n3given.length ? () => n3given : undefined
    const n3fallback = n3render ? undefined : (() => {

      n3.append()
      return () => {
      }
    })()
    if (n3render) n3.append(...[n3render()].flat())
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('div')
    n4.setAttribute('data-slot', "card-description")
    const n5 = document.createElement('span')
    n5.style.display = 'contents'
    const n5given = slotted(given, 'description')
    const n5render = n5given.length ? () => n5given : undefined
    const n5fallback = n5render ? undefined : (() => {

      n5.append()
      return () => {
      }
    })()
    if (n5render) n5.append(...[n5render()].flat())
    n4.append(n5)
    n1.append(n4)
    const n6 = document.createElement('div')
    n6.setAttribute('data-slot', "card-action")
    const n7 = document.createElement('span')
    n7.style.display = 'contents'
    const n7given = slotted(given, 'action')
    const n7render = n7given.length ? () => n7given : undefined
    const n7fallback = n7render ? undefined : (() => {

      n7.append()
      return () => {
      }
    })()
    if (n7render) n7.append(...[n7render()].flat())
    n6.append(n7)
    n1.append(n6)
    n0.append(n1)
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "card-content")
    const n9 = document.createElement('span')
    n9.style.display = 'contents'
    const n9given = slotted(given, 'default')
    const n9render = n9given.length ? () => n9given : undefined
    const n9fallback = n9render ? undefined : (() => {

      n9.append()
      return () => {
      }
    })()
    if (n9render) n9.append(...[n9render()].flat())
    n8.append(n9)
    n0.append(n8)
    const n10 = document.createElement('div')
    n10.setAttribute('data-slot', "card-footer")
    const n11 = document.createElement('span')
    n11.style.display = 'contents'
    const n11given = slotted(given, 'footer')
    const n11render = n11given.length ? () => n11given : undefined
    const n11fallback = n11render ? undefined : (() => {

      n11.append()
      return () => {
      }
    })()
    if (n11render) n11.append(...[n11render()].flat())
    n10.append(n11)
    n0.append(n10)
    const update = () => {
      state = controller.getState()
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'card', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineCard(tag = 'us-card') {
  if (!customElements.get(tag)) customElements.define(tag, CardElement)
}
