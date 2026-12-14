// Generated from registry/json-viewer/json-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// A JSON tree whose objects and arrays fold and unfold with a turning caret, values coloured by type and folded nodes previewing their size.
// <us-json-viewer>: set `data`, `expand`, `label` as properties, listen for  (the event's detail).
import { createJsonViewer } from '@uispace/core/json-viewer'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class JsonViewerElement extends HTMLElement {

  #given?: Node[]
  #controller = createJsonViewer({
    data: undefined as unknown as unknown,
    expand: undefined,
    label: undefined,
  })
  #unsubscribe?: () => void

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
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "json-viewer")
    n0.setAttribute('role', "tree")
    n0.setAttribute('aria-label', "JSON")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (r: any) => r.id, (r: any) => {
      const n2 = document.createElement('div')
      n2.setAttribute('data-slot', "json-viewer-row")
      const n3 = document.createComment('if')
      const n3show = toggle(n3, () => {
        const n4 = document.createElement('button')
        n4.setAttribute('type', "button")
        n4.setAttribute('data-slot', "json-viewer-toggle")
        n4.addEventListener('click', () => controller.toggle(r.path))
        return { nodes: [n4], update: () => {
          attr(n4, 'aria-label', r.open ? 'Fold' : 'Unfold')
          attr(n4, 'data-open', r.open ? '' : undefined)
        } }
      }, () => {
        const n5 = document.createElement('span')
        n5.setAttribute('data-slot', "json-viewer-spacer")
        return { nodes: [n5], update: () => {
        } }
      })
      n2.append(n3)
      const n6 = document.createComment('if')
      const n6show = toggle(n6, () => {
        const n7 = document.createElement('span')
        n7.setAttribute('data-slot', "json-viewer-key")
        const n8 = document.createTextNode('')
        n7.append(n8)
        const n9 = document.createTextNode(":")
        n7.append(n9)
        return { nodes: [n7], update: () => {
          n8.data = text(r.key)
        } }
      }, undefined)
      n2.append(n6)
      const n10 = document.createElement('span')
      n10.setAttribute('data-slot', "json-viewer-value")
      const n11 = document.createTextNode('')
      n10.append(n11)
      n2.append(n10)
      const n12 = document.createComment('if')
      const n12show = toggle(n12, () => {
        const n13 = document.createElement('span')
        n13.setAttribute('data-slot', "json-viewer-comma")
        const n14 = document.createTextNode(",")
        n13.append(n14)
        return { nodes: [n13], update: () => {
        } }
      }, undefined)
      n2.append(n12)
      const update = (next: any) => {
        r = next
        attr(n2, 'role', r.close ? 'none' : 'treeitem')
        attr(n2, 'aria-expanded', r.branch ? (r.open ? 'true' : 'false') : undefined)
        n2.style.setProperty('--depth', text(r.depth))
        n2.style.setProperty('--i', text(r.i))
        n3show(Boolean(r.branch))
        n6show(Boolean(r.key))
        attr(n10, 'data-type', r.type)
        n11.data = text(r.value)
        n12show(Boolean(r.comma))
      }
      update(r)
      return { node: n2, update }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      n1list(state.rows)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'json-viewer', controller: controller, agent: {'actions':{'toggle':'Fold or unfold a node: pass its path.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineJsonViewer(tag = 'us-json-viewer') {
  if (!customElements.get(tag)) customElements.define(tag, JsonViewerElement)
}
