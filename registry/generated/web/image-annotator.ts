// Generated from registry/image-annotator/image-annotator.spec.mjs: edit the spec, then run `pnpm generate`.
// Comments pinned to a picture: press anywhere to leave one, drag it to point better, answer, and settle it when it’s dealt with. For design reviews, repairs and proofs.
// <us-image-annotator>: set `src`, `pins`, `me`, `alt`, `readonly` as properties, listen for "change" (the event's detail).
import { createImageAnnotator, type AnnotatorPin } from '@uispace/core/image-annotator'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/popover'

export class ImageAnnotatorElement extends HTMLElement {

  #controller = createImageAnnotator({
    src: undefined as unknown as string,
    pins: [] as AnnotatorPin[],
    me: undefined as unknown as { name: string; image?: string },
    alt: undefined,
    readonly: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #src: string = undefined as unknown as string
  get src(): string { return this.#src }
  set src(value: string) {
    this.#src = value
    this.#controller.setSrc(value)
  }

  #pins: AnnotatorPin[] = [] as AnnotatorPin[]
  get pins(): AnnotatorPin[] { return this.#pins }
  set pins(value: AnnotatorPin[]) {
    this.#pins = value
    this.#controller.setPins(value)
  }

  #me: { name: string; image?: string } = undefined as unknown as { name: string; image?: string }
  get me(): { name: string; image?: string } { return this.#me }
  set me(value: { name: string; image?: string }) {
    this.#me = value
    this.#controller.setMe(value)
  }

  #alt?: string
  get alt(): string | undefined { return this.#alt }
  set alt(value: string | undefined) {
    this.#alt = value
    this.#controller.setAlt(value)
  }

  #readonly?: boolean
  get readonly(): boolean | undefined { return this.#readonly }
  set readonly(value: boolean | undefined) {
    this.#readonly = value
    this.#controller.setReadonly(value)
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
    n0.setAttribute('data-slot', "image-annotator")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "image-annotator-photo")
    const n2 = document.createElement('img')
    n2.setAttribute('draggable', "false")
    n1.append(n2)
    const n3 = document.createComment('each')
    const n3list = keyed(n3, (p: any) => p.id, (p: any) => {
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "image-annotator-spot")
      const n5 = document.createElement('ui-popover')
      n5.addEventListener('openchange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.setOpen(p.id, $value) })
      const n6 = document.createElement('ui-popover-trigger')
      const n6w = document.createElement('button')
      n6.append(n6w)
      n6w.setAttribute('data-part', "image-annotator-pin")
      const n7 = document.createComment('if')
      const n7show = toggle(n7, () => {
        const n8 = document.createElement('img')
        n8.setAttribute('alt', "")
        n8.setAttribute('draggable', "false")
        n8.setAttribute('decoding', "async")
        return { nodes: [n8], update: () => {
          attr(n8, 'src', p.face)
        } }
      }, undefined)
      n6w.append(n7)
      const n9 = document.createElement('b')
      n9.setAttribute('aria-hidden', "true")
      const n10 = document.createTextNode('')
      n9.append(n10)
      n6w.append(n9)
      n5.append(n6)
      const n11 = document.createElement('ui-popover-content')
      n11.setAttribute('data-part', "image-annotator-panel")
      n11.setAttribute('data-us', "")
      n11.setAttribute('side', "right")
      n11.setAttribute('align', "start")
      const n12 = document.createElement('header')
      const n13 = document.createElement('b')
      const n14 = document.createTextNode('')
      n13.append(n14)
      n12.append(n13)
      const n15 = document.createComment('if')
      const n15show = toggle(n15, () => {
        const n16 = document.createElement('button')
        n16.setAttribute('type', "button")
        n16.addEventListener('click', () => controller.settle(p.id))
        const n17 = document.createTextNode('')
        n16.append(n17)
        return { nodes: [n16], update: () => {
          n17.data = text(p.settle)
        } }
      }, undefined)
      n12.append(n15)
      n11.append(n12)
      const n18 = document.createComment('each')
      const n18list = keyed(n18, (x: any) => x.id, (x: any) => {
        const n19 = document.createElement('div')
        n19.setAttribute('data-slot', "image-annotator-note")
        const n20 = document.createComment('if')
        const n20show = toggle(n20, () => {
          const n21 = document.createElement('img')
          n21.setAttribute('alt', "")
          n21.setAttribute('draggable', "false")
          n21.setAttribute('decoding', "async")
          return { nodes: [n21], update: () => {
            attr(n21, 'src', x.image)
          } }
        }, () => {
          const n22 = document.createElement('i')
          n22.setAttribute('aria-hidden', "true")
          const n23 = document.createTextNode('')
          n22.append(n23)
          return { nodes: [n22], update: () => {
            n23.data = text(x.initial)
          } }
        })
        n19.append(n20)
        const n24 = document.createElement('div')
        const n25 = document.createElement('span')
        const n26 = document.createElement('b')
        const n27 = document.createTextNode('')
        n26.append(n27)
        n25.append(n26)
        const n28 = document.createElement('small')
        const n29 = document.createTextNode('')
        n28.append(n29)
        n25.append(n28)
        n24.append(n25)
        const n30 = document.createElement('p')
        const n31 = document.createTextNode('')
        n30.append(n31)
        n24.append(n30)
        n19.append(n24)
        const update = (next: any) => {
          x = next
          n20show(Boolean(x.image))
          n27.data = text(x.author)
          n29.data = text(x.time)
          n31.data = text(x.text)
        }
        update(x)
        return { node: n19, update }
      })
      n11.append(n18)
      const n32 = document.createComment('if')
      const n32show = toggle(n32, () => {
        const n33 = document.createElement('div')
        n33.setAttribute('data-slot', "image-annotator-write")
        const n34 = document.createElement('textarea')
        n33.append(n34)
        const n35 = document.createElement('button')
        n35.setAttribute('type', "button")
        n35.setAttribute('data-slot', "button")
        n35.setAttribute('data-variant', "solid")
        n35.setAttribute('data-size', "sm")
        n35.addEventListener('click', () => controller.send(p.id))
        const n36 = document.createTextNode('')
        n35.append(n36)
        n33.append(n35)
        return { nodes: [n33], update: () => {
          attr(n34, 'placeholder', p.hint)
          attr(n34, 'aria-label', p.hint)
          n36.data = text(p.send)
        } }
      }, undefined)
      n11.append(n32)
      n5.append(n11)
      n4.append(n5)
      const update = (next: any) => {
        p = next
        attr(n4, 'data-open', p.open ? '' : undefined)
        attr(n4, 'data-resolved', p.resolved ? '' : undefined)
        attr(n4, 'data-new', p.isNew ? '' : undefined)
        attr(n4, 'data-moving', p.moving ? '' : undefined)
        n4.style.setProperty('--x', text(p.x))
        n4.style.setProperty('--y', text(p.y))
        attr(n6w, 'data-pin', p.id)
        attr(n6w, 'aria-label', p.label)
        n7show(Boolean(p.face))
        n10.data = text(p.n)
        attr(n11, 'data-pin', p.id)
        attr(n11, 'aria-label', p.title)
        n14.data = text(p.title)
        n15show(Boolean(!p.isNew && state.writable))
        n18list(p.notes)
        n32show(Boolean(state.writable))
        if ('open' in n5) { const n5$open = p.open; queueMicrotask(() => { if ((n5 as any).open !== n5$open) (n5 as any).open = n5$open }) } else attr(n5, 'open', p.open)
      }
      update(p)
      return { node: n4, update }
    })
    n1.append(n3)
    n0.append(n1)
    const n37 = document.createElement('footer')
    n37.setAttribute('data-slot', "image-annotator-foot")
    const n38 = document.createElement('span')
    n38.setAttribute('role', "status")
    const n39 = document.createTextNode('')
    n38.append(n39)
    n37.append(n38)
    const n40 = document.createComment('if')
    const n40show = toggle(n40, () => {
      const n41 = document.createElement('button')
      n41.setAttribute('type', "button")
      n41.setAttribute('data-slot', "image-annotator-link")
      n41.addEventListener('click', () => controller.toggleSettled())
      const n42 = document.createTextNode('')
      n41.append(n42)
      return { nodes: [n41], update: () => {
        attr(n41, 'aria-pressed', state.settled ? 'true' : 'false')
        n42.data = text(state.doneLabel)
      } }
    }, undefined)
    n37.append(n40)
    const n43 = document.createComment('if')
    const n43show = toggle(n43, () => {
      const n44 = document.createElement('button')
      n44.setAttribute('type', "button")
      n44.setAttribute('data-slot', "button")
      n44.setAttribute('data-variant', "outline")
      n44.setAttribute('data-size', "sm")
      n44.addEventListener('click', () => controller.add())
      const n45 = document.createTextNode("Add a comment")
      n44.append(n45)
      return { nodes: [n44], update: () => {
      } }
    }, undefined)
    n37.append(n43)
    n0.append(n37)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.alt || 'Picture with comments')
      attr(n0, 'data-writable', state.writable ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n2, 'src', state.src)
      attr(n2, 'alt', state.alt)
      n3list(state.pins)
      n39.data = text(state.count)
      n40show(Boolean(state.done > 0))
      n43show(Boolean(state.writable))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'image-annotator', controller: controller, agent: {'actions':{'setOpen':'Open or close a comment: pass its id, and true or false.','settle':'Mark a comment as dealt with, or open it again: pass its id.','toggleSettled':'Show or hide the settled ones.'}} })
    root.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineImageAnnotator(tag = 'us-image-annotator') {
  if (!customElements.get(tag)) customElements.define(tag, ImageAnnotatorElement)
}
