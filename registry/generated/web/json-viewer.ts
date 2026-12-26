// Generated from registry/json-viewer/json-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// A JSON tree whose objects and arrays fold and unfold with a turning caret, values coloured by type and folded nodes previewing their size.
// <us-json-viewer>: set `data`, `expand`, `label` as properties, listen for  (the event's detail).
import { createJsonViewer } from '@uispace/core/json-viewer'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/tree'

export class JsonViewerElement extends HTMLElement {

  #controller = createJsonViewer({
    data: undefined as unknown as unknown,
    expand: undefined,
    label: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #data: unknown = undefined as unknown as unknown
  get data(): unknown { return this.#data }
  set data(value: unknown) {
    this.#data = value
    this.#controller.setData(value)
  }

  #expand?: number
  get expand(): number | undefined { return this.#expand }
  set expand(value: number | undefined) {
    this.#expand = value
    this.#controller.setExpand(value)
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
    n0.setAttribute('data-slot', "json-viewer")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('ui-tree')
    n1.setAttribute('data-part', "json-viewer-tree")
    n1.setAttribute('aria-label', "JSON")
    n1.setAttribute('mode', "none")
    n1.addEventListener('expandedchange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.setExpanded($value) })
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (r: any) => r.id, (r: any) => {
      const n3 = document.createElement('ui-tree-item')
      n3.setAttribute('data-part', "json-viewer-row")
      const n4 = document.createElement('ui-tree-item-label')
      n4.setAttribute('data-part', "json-viewer-label")
      const n5 = document.createComment('if')
      const n5show = toggle(n5, () => {
        const n6 = document.createElement('ui-tree-item-indicator')
        n6.setAttribute('data-part', "json-viewer-toggle")
        return { nodes: [n6], update: () => {
        } }
      }, () => {
        const n7 = document.createElement('span')
        n7.setAttribute('data-part', "json-viewer-spacer")
        return { nodes: [n7], update: () => {
        } }
      })
      n4.append(n5)
      const n8 = document.createComment('if')
      const n8show = toggle(n8, () => {
        const n9 = document.createElement('span')
        n9.setAttribute('data-part', "json-viewer-key")
        const n10 = document.createTextNode('')
        n9.append(n10)
        const n11 = document.createTextNode(":")
        n9.append(n11)
        return { nodes: [n9], update: () => {
          n10.data = text(r.key)
        } }
      }, undefined)
      n4.append(n8)
      const n12 = document.createElement('span')
      n12.setAttribute('data-part', "json-viewer-value")
      const n13 = document.createTextNode('')
      n12.append(n13)
      n4.append(n12)
      const n14 = document.createComment('if')
      const n14show = toggle(n14, () => {
        const n15 = document.createElement('span')
        n15.setAttribute('data-part', "json-viewer-comma")
        const n16 = document.createTextNode(",")
        n15.append(n16)
        return { nodes: [n15], update: () => {
        } }
      }, undefined)
      n4.append(n14)
      n3.append(n4)
      const n17 = document.createComment('each')
      const n17list = keyed(n17, (c: any) => c.id, (c: any) => {
        const n18 = document.createElement('div')
        n18.setAttribute('data-part', "json-viewer-close")
        n18.setAttribute('aria-hidden', "true")
        const n19 = document.createElement('span')
        n19.setAttribute('data-part', "json-viewer-value")
        n19.setAttribute('data-type', "close")
        const n20 = document.createTextNode('')
        n19.append(n20)
        n18.append(n19)
        const n21 = document.createComment('if')
        const n21show = toggle(n21, () => {
          const n22 = document.createElement('span')
          n22.setAttribute('data-part', "json-viewer-comma")
          const n23 = document.createTextNode(",")
          n22.append(n23)
          return { nodes: [n22], update: () => {
          } }
        }, undefined)
        n18.append(n21)
        const update = (next: any) => {
          c = next
          n18.style.setProperty('--depth', text(c.depth))
          n20.data = text(c.value)
          n21show(Boolean(c.comma))
        }
        update(c)
        return { node: n18, update }
      })
      n3.append(n17)
      const update = (next: any) => {
        r = next
        n3.style.setProperty('--depth', text(r.depth))
        n3.style.setProperty('--i', text(r.i))
        n5show(Boolean(r.branch))
        n8show(Boolean(r.key))
        attr(n12, 'data-type', r.type)
        n13.data = text(r.value)
        n14show(Boolean(r.comma))
        n17list(r.after)
        if ('value' in n3) { const n3$value = r.path; queueMicrotask(() => { if ((n3 as any).value !== n3$value) (n3 as any).value = n3$value }) } else attr(n3, 'value', r.path)
      }
      update(r)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n2list(state.rows)
      if ('items' in n1) { const n1$items = state.items; queueMicrotask(() => { if ((n1 as any).items !== n1$items) (n1 as any).items = n1$items }) } else attr(n1, 'items', state.items)
      if ('expanded' in n1) { const n1$expanded = state.expanded; queueMicrotask(() => { if ((n1 as any).expanded !== n1$expanded) (n1 as any).expanded = n1$expanded }) } else attr(n1, 'expanded', state.expanded)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'json-viewer', controller: controller, agent: {'actions':{'toggle':'Fold or unfold a node: pass its path.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineJsonViewer(tag = 'us-json-viewer') {
  if (!customElements.get(tag)) customElements.define(tag, JsonViewerElement)
}
