// Generated from registry/dynamic-island/dynamic-island.spec.mjs: edit the spec, then run `pnpm generate`.
// A pill at the top of the screen that grows to hold what is happening, a call, a timer or a song, and springs back when it is over.
// <us-dynamic-island>: set `activity`, `expanded`, `label` as properties, listen for "expandedchange", "action" (the event's detail).
import { createDynamicIsland, type IslandActivity } from '@uispace/core/dynamic-island'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class DynamicIslandElement extends HTMLElement {

  #controller = createDynamicIsland({
    activity: undefined,
    expanded: undefined,
    label: undefined,
    onExpandedChange: (detail) => this.dispatchEvent(new CustomEvent('expandedchange', { detail })),
    onAction: (detail) => this.dispatchEvent(new CustomEvent('action', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #activity?: IslandActivity | null
  get activity(): IslandActivity | null | undefined { return this.#activity }
  set activity(value: IslandActivity | null | undefined) {
    this.#activity = value
    this.#controller.setActivity(value)
  }

  #expanded?: boolean
  get expanded(): boolean | undefined { return this.#expanded }
  set expanded(value: boolean | undefined) {
    this.#expanded = value
    this.#controller.setExpanded(value)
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
    n0.setAttribute('data-slot', "dynamic-island")
    n0.setAttribute('role', "region")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "dynamic-island-shell")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (f: any) => f.id, (f: any) => {
      const n3 = document.createElement('div')
      n3.setAttribute('data-slot', "dynamic-island-face")
      const n4 = document.createComment('if')
      const n4show = toggle(n4, () => {
        const n5 = document.createElement('button')
        n5.setAttribute('type', "button")
        n5.setAttribute('data-slot', "dynamic-island-toggle")
        n5.addEventListener('click', () => controller.toggle())
        const n6 = document.createComment('if')
        const n6show = toggle(n6, () => {
          const n7 = document.createElement('img')
          n7.setAttribute('alt', "")
          n7.setAttribute('decoding', "async")
          return { nodes: [n7], update: () => {
            attr(n7, 'src', state.image)
          } }
        }, () => {
          const n8 = document.createElement('i')
          n8.setAttribute('data-slot', "dynamic-island-icon")
          n8.setAttribute('aria-hidden', "true")
          return { nodes: [n8], update: () => {
          } }
        })
        n5.append(n6)
        const n9 = document.createElement('span')
        n9.setAttribute('data-slot', "dynamic-island-words")
        const n10 = document.createElement('b')
        const n11 = document.createTextNode('')
        n10.append(n11)
        n9.append(n10)
        const n12 = document.createComment('if')
        const n12show = toggle(n12, () => {
          const n13 = document.createElement('small')
          const n14 = document.createTextNode('')
          n13.append(n14)
          return { nodes: [n13], update: () => {
            n14.data = text(state.text)
          } }
        }, undefined)
        n9.append(n12)
        n5.append(n9)
        const n15 = document.createComment('if')
        const n15show = toggle(n15, () => {
          const n16 = document.createElement('span')
          n16.setAttribute('data-slot', "dynamic-island-value")
          const n17 = document.createTextNode('')
          n16.append(n17)
          return { nodes: [n16], update: () => {
            n17.data = text(state.value)
          } }
        }, undefined)
        n5.append(n15)
        const n18 = document.createComment('if')
        const n18show = toggle(n18, () => {
          const n19 = document.createElement('span')
          n19.setAttribute('data-slot', "dynamic-island-beat")
          n19.setAttribute('aria-hidden', "true")
          const n20 = document.createElement('i')
          n19.append(n20)
          const n21 = document.createElement('i')
          n19.append(n21)
          const n22 = document.createElement('i')
          n19.append(n22)
          const n23 = document.createElement('i')
          n19.append(n23)
          return { nodes: [n19], update: () => {
          } }
        }, undefined)
        n5.append(n18)
        return { nodes: [n5], update: () => {
          attr(n5, 'aria-expanded', state.open ? 'true' : 'false')
          n6show(Boolean(state.image))
          n11.data = text(state.title)
          n12show(Boolean(state.text))
          n15show(Boolean(state.value))
          n18show(Boolean(state.kind === 'music'))
        } }
      }, undefined)
      n3.append(n4)
      const n24 = document.createComment('if')
      const n24show = toggle(n24, () => {
        const n25 = document.createElement('div')
        n25.setAttribute('data-slot', "dynamic-island-more")
        const n26 = document.createComment('if')
        const n26show = toggle(n26, () => {
          const n27 = document.createElement('span')
          n27.setAttribute('data-slot', "dynamic-island-bar")
          n27.setAttribute('aria-hidden', "true")
          const n28 = document.createElement('i')
          n27.append(n28)
          return { nodes: [n27], update: () => {
            n27.style.setProperty('--part', text(state.part))
          } }
        }, undefined)
        n25.append(n26)
        const n29 = document.createElement('div')
        n29.setAttribute('data-slot', "dynamic-island-actions")
        const n30 = document.createComment('each')
        const n30list = keyed(n30, (a: any) => a.id, (a: any) => {
          const n31 = document.createElement('button')
          n31.setAttribute('type', "button")
          n31.addEventListener('click', () => controller.act(a.id))
          const n32 = document.createTextNode('')
          n31.append(n32)
          const update = (next: any) => {
            a = next
            attr(n31, 'data-tone', a.tone)
            n32.data = text(a.label)
          }
          update(a)
          return { node: n31, update }
        })
        n29.append(n30)
        n25.append(n29)
        return { nodes: [n25], update: () => {
          n26show(Boolean(state.hasBar))
          n30list(state.actions)
        } }
      }, undefined)
      n3.append(n24)
      const update = (next: any) => {
        f = next
        attr(n3, 'data-face', state.open ? 'full' : state.has ? 'small' : 'rest')
        n4show(Boolean(state.has))
        n24show(Boolean(state.open))
      }
      update(f)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'data-open', state.open ? '' : undefined)
      attr(n1, 'data-kind', state.kind)
      n2list(state.faces)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'dynamic-island', controller: controller, agent: {'actions':{'toggle':'Open it, or fold it back to a pill.','act':'Press one of its buttons: pass the button id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDynamicIsland(tag = 'us-dynamic-island') {
  if (!customElements.get(tag)) customElements.define(tag, DynamicIslandElement)
}
