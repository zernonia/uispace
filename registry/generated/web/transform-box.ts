// Generated from registry/transform-box/transform-box.spec.mjs: edit the spec, then run `pnpm generate`.
// Select, move, resize and rotate items on a board, after react-moveable: eight resize handles and a rotate handle, snapping guides to the other items and the board, and a live size and angle badge.
// <us-transform-box>: set `items`, `disableSnap` as properties, listen for "change", "select" (the event's detail).
import { createTransformBox, type BoardItem } from '@uispace/core/transform-box'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class TransformBoxElement extends HTMLElement {

  #controller = createTransformBox({
    items: [] as BoardItem[],
    disableSnap: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
    onSelect: (detail) => this.dispatchEvent(new CustomEvent('select', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: BoardItem[] = [] as BoardItem[]
  get items(): BoardItem[] { return this.#items }
  set items(value: BoardItem[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #disableSnap?: boolean
  get disableSnap(): boolean | undefined { return this.#disableSnap }
  set disableSnap(value: boolean | undefined) {
    this.#disableSnap = value
    this.#controller.setDisableSnap(value)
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
    n0.setAttribute('data-slot', "transform-box")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "transform-box-board")
    n1.setAttribute('tabindex', "-1")
    n1.setAttribute('role', "group")
    n1.setAttribute('aria-roledescription', "design board")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (i: any) => i.id, (i: any) => {
      const n3 = document.createElement('div')
      n3.setAttribute('data-slot', "transform-box-item")
      n3.setAttribute('tabindex', "0")
      n3.setAttribute('role', "button")
      const n4 = document.createComment('if')
      const n4show = toggle(n4, () => {
        const n5 = document.createElement('img')
        n5.setAttribute('alt', "")
        n5.setAttribute('decoding', "async")
        n5.setAttribute('draggable', "false")
        return { nodes: [n5], update: () => {
          attr(n5, 'src', i.src)
        } }
      }, undefined)
      n3.append(n4)
      const n6 = document.createComment('if')
      const n6show = toggle(n6, () => {
        const n7 = document.createElement('span')
        n7.setAttribute('data-slot', "transform-box-label")
        const n8 = document.createTextNode('')
        n7.append(n8)
        return { nodes: [n7], update: () => {
          n8.data = text(i.label)
        } }
      }, undefined)
      n3.append(n6)
      const update = (next: any) => {
        i = next
        attr(n3, 'data-id', i.id)
        attr(n3, 'data-kind', i.kind)
        attr(n3, 'aria-pressed', i.selected ? 'true' : 'false')
        attr(n3, 'aria-label', i.aria)
        n3.style.setProperty('--x', text(i.x))
        n3.style.setProperty('--y', text(i.y))
        n3.style.setProperty('--w', text(i.w))
        n3.style.setProperty('--h', text(i.h))
        n3.style.setProperty('--rotate', text(i.rotate))
        n3.style.setProperty('--c', text(i.color))
        n3.style.setProperty('--z', text(i.z))
        n4show(Boolean(i.kind === 'image'))
        n6show(Boolean(i.kind !== 'image' && i.label))
      }
      update(i)
      return { node: n3, update }
    })
    n1.append(n2)
    const n9 = document.createComment('each')
    const n9list = keyed(n9, (g: any) => g.id, (g: any) => {
      const n10 = document.createElement('i')
      n10.setAttribute('data-slot', "transform-box-guide")
      n10.setAttribute('aria-hidden', "true")
      const update = (next: any) => {
        g = next
        attr(n10, 'data-axis', g.axis)
        n10.style.setProperty('--at', text(g.pos))
        n10.style.setProperty('--from', text(g.start))
        n10.style.setProperty('--size', text(g.size))
      }
      update(g)
      return { node: n10, update }
    })
    n1.append(n9)
    const n11 = document.createComment('if')
    const n11show = toggle(n11, () => {
      const n12 = document.createElement('div')
      n12.setAttribute('data-slot', "transform-box-frame")
      n12.setAttribute('aria-hidden', "true")
      const n13 = document.createElement('span')
      n13.setAttribute('data-slot', "transform-box-rotate")
      n12.append(n13)
      const n14 = document.createComment('each')
      const n14list = keyed(n14, (h: any) => h.id, (h: any) => {
        const n15 = document.createElement('span')
        n15.setAttribute('data-slot', "transform-box-handle")
        const update = (next: any) => {
          h = next
          attr(n15, 'data-handle', h.id)
          n15.style.setProperty('--cursor', text(h.cursor))
        }
        update(h)
        return { node: n15, update }
      })
      n12.append(n14)
      const n16 = document.createComment('if')
      const n16show = toggle(n16, () => {
        const n17 = document.createElement('span')
        n17.setAttribute('data-slot', "transform-box-badge")
        const n18 = document.createTextNode('')
        n17.append(n18)
        return { nodes: [n17], update: () => {
          n18.data = text(state.badge)
        } }
      }, undefined)
      n12.append(n16)
      return { nodes: [n12], update: () => {
        n12.style.setProperty('--x', text(state.selection?.x ?? '0px'))
        n12.style.setProperty('--y', text(state.selection?.y ?? '0px'))
        n12.style.setProperty('--w', text(state.selection?.w ?? '0px'))
        n12.style.setProperty('--h', text(state.selection?.h ?? '0px'))
        n12.style.setProperty('--rotate', text(state.selection?.rotate ?? '0deg'))
        n12.style.setProperty('--counter', text(state.selection?.counter ?? '0deg'))
        n14list(state.handles)
        n16show(Boolean(state.badge))
      } }
    }, undefined)
    n1.append(n11)
    n0.append(n1)
    const n19 = document.createComment('if')
    const n19show = toggle(n19, () => {
      const n20 = document.createElement('div')
      n20.setAttribute('data-slot', "transform-box-toolbar")
      n20.setAttribute('role', "toolbar")
      n20.setAttribute('aria-label', "Selected item")
      const n21 = document.createElement('button')
      n21.setAttribute('type', "button")
      n21.setAttribute('data-slot', "transform-box-button")
      n21.setAttribute('aria-label', "Duplicate (D)")
      n21.setAttribute('title', "Duplicate (D)")
      n21.addEventListener('click', () => controller.duplicate())
      const n22 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n22.setAttribute('viewBox', "0 0 24 24")
      n22.setAttribute('aria-hidden', "true")
      n22.setAttribute('data-icon', "")
      const n23 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n23.setAttribute('d', "M8 8h12v12H8z")
      n22.append(n23)
      const n24 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n24.setAttribute('d', "M16 8V4H4v12h4")
      n22.append(n24)
      n21.append(n22)
      n20.append(n21)
      const n25 = document.createElement('button')
      n25.setAttribute('type', "button")
      n25.setAttribute('data-slot', "transform-box-button")
      n25.setAttribute('aria-label', "Bring to front")
      n25.setAttribute('title', "Bring to front")
      n25.addEventListener('click', () => controller.bringToFront())
      const n26 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n26.setAttribute('viewBox', "0 0 24 24")
      n26.setAttribute('aria-hidden', "true")
      n26.setAttribute('data-icon', "")
      const n27 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n27.setAttribute('d', "M4 14h10v6H4z")
      n26.append(n27)
      const n28 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n28.setAttribute('d', "M10 4h10v10H10z")
      n26.append(n28)
      n25.append(n26)
      n20.append(n25)
      const n29 = document.createElement('button')
      n29.setAttribute('type', "button")
      n29.setAttribute('data-slot', "transform-box-button")
      n29.setAttribute('aria-label', "Delete")
      n29.setAttribute('title', "Delete")
      n29.setAttribute('data-agent-confirm', "Delete the selected item.")
      n29.addEventListener('click', () => controller.remove())
      const n30 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n30.setAttribute('viewBox', "0 0 24 24")
      n30.setAttribute('aria-hidden', "true")
      n30.setAttribute('data-icon', "")
      const n31 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n31.setAttribute('d', "M3 6h18")
      n30.append(n31)
      const n32 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n32.setAttribute('d', "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6")
      n30.append(n32)
      const n33 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n33.setAttribute('d', "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2")
      n30.append(n33)
      n29.append(n30)
      n20.append(n29)
      return { nodes: [n20], update: () => {
      } }
    }, undefined)
    n0.append(n19)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-mode', state.mode || undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'aria-label', state.summary)
      n2list(state.items)
      n9list(state.guides)
      n11show(Boolean(state.selection))
      n19show(Boolean(state.hasSelection))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'transform-box', controller: controller, agent: {'actions':{'select':'Select an item: pass its id, or null for none.','remove':'Delete the selected item.','duplicate':'Copy the selected item and select the copy.','bringToFront':'Bring the selected item in front of the others.'},'confirm':{'remove':'Delete the selected item.'}} })
    root.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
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

export function defineTransformBox(tag = 'us-transform-box') {
  if (!customElements.get(tag)) customElements.define(tag, TransformBoxElement)
}
