// Generated from registry/photo-editor/photo-editor.spec.mjs: edit the spec, then run `pnpm generate`.
// Crop, straighten, filter, correct, draw on and hide parts of a photo, all in the browser. Every step can be undone, edits can be saved and opened again, and Done hands you a finished file.
// <us-photo-editor>: set `image`, `alt`, `edits`, `tabs`, `tab`, `aspects`, `colors`, `type`, `quality`, `maxSize`, `doneLabel`, `closable` as properties, listen for "save", "dismiss", "edit" (the event's detail).
import { createPhotoEditor, type PhotoEdits, type PhotoTab, type PhotoAspect } from '@uispace/core/photo-editor'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/radio'
import '@ui-sdk/web/segmented-control'
import { defineNumberScrubber } from './number-scrubber'

export class PhotoEditorElement extends HTMLElement {

  #controller = createPhotoEditor({
    image: undefined as unknown as string,
    alt: undefined,
    edits: undefined,
    tabs: undefined,
    tab: undefined,
    aspects: undefined,
    colors: undefined,
    type: undefined,
    quality: undefined,
    maxSize: undefined,
    doneLabel: undefined,
    closable: undefined,
    onSave: (detail) => this.dispatchEvent(new CustomEvent('save', { detail })),
    onCancel: (detail) => this.dispatchEvent(new CustomEvent('dismiss', { detail })),
    onEdit: (detail) => this.dispatchEvent(new CustomEvent('edit', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #image: string = undefined as unknown as string
  get image(): string { return this.#image }
  set image(value: string) {
    this.#image = value
    this.#controller.setImage(value)
  }

  #alt?: string
  get alt(): string | undefined { return this.#alt }
  set alt(value: string | undefined) {
    this.#alt = value
    this.#controller.setAlt(value)
  }

  #edits?: PhotoEdits
  get edits(): PhotoEdits | undefined { return this.#edits }
  set edits(value: PhotoEdits | undefined) {
    this.#edits = value
    this.#controller.setEdits(value)
  }

  #tabs?: PhotoTab[]
  get tabs(): PhotoTab[] | undefined { return this.#tabs }
  set tabs(value: PhotoTab[] | undefined) {
    this.#tabs = value
    this.#controller.setTabs(value)
  }

  #tab?: PhotoTab
  get tab(): PhotoTab | undefined { return this.#tab }
  set tab(value: PhotoTab | undefined) {
    this.#tab = value
    this.#controller.setTab(value)
  }

  #aspects?: PhotoAspect[]
  get aspects(): PhotoAspect[] | undefined { return this.#aspects }
  set aspects(value: PhotoAspect[] | undefined) {
    this.#aspects = value
    this.#controller.setAspects(value)
  }

  #colors?: string[]
  get colors(): string[] | undefined { return this.#colors }
  set colors(value: string[] | undefined) {
    this.#colors = value
    this.#controller.setColors(value)
  }

  #type?: 'image/jpeg' | 'image/png' | 'image/webp'
  get type(): 'image/jpeg' | 'image/png' | 'image/webp' | undefined { return this.#type }
  set type(value: 'image/jpeg' | 'image/png' | 'image/webp' | undefined) {
    this.#type = value
    this.#controller.setType(value)
  }

  #quality?: number
  get quality(): number | undefined { return this.#quality }
  set quality(value: number | undefined) {
    this.#quality = value
    this.#controller.setQuality(value)
  }

  #maxSize?: number
  get maxSize(): number | undefined { return this.#maxSize }
  set maxSize(value: number | undefined) {
    this.#maxSize = value
    this.#controller.setMaxSize(value)
  }

  #doneLabel?: string
  get doneLabel(): string | undefined { return this.#doneLabel }
  set doneLabel(value: string | undefined) {
    this.#doneLabel = value
    this.#controller.setDoneLabel(value)
  }

  #closable?: boolean
  get closable(): boolean | undefined { return this.#closable }
  set closable(value: boolean | undefined) {
    this.#closable = value
    this.#controller.setClosable(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineNumberScrubber()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "photo-editor")
    n0.setAttribute('aria-label', "Photo editor")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "photo-editor-bar")
    const n2 = document.createElement('button')
    n2.setAttribute('type', "button")
    n2.setAttribute('data-slot', "photo-editor-button")
    n2.setAttribute('aria-label', "Undo")
    n2.setAttribute('title', "Undo")
    n2.addEventListener('click', () => controller.undo())
    const n3 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n3.setAttribute('viewBox', "0 0 24 24")
    n3.setAttribute('aria-hidden', "true")
    n3.setAttribute('data-icon', "")
    const n4 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n4.setAttribute('d', "M9 14 4 9l5-5")
    n3.append(n4)
    const n5 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n5.setAttribute('d', "M4 9h10.5a5.5 5.5 0 0 1 0 11H11")
    n3.append(n5)
    n2.append(n3)
    n1.append(n2)
    const n6 = document.createElement('button')
    n6.setAttribute('type', "button")
    n6.setAttribute('data-slot', "photo-editor-button")
    n6.setAttribute('aria-label', "Redo")
    n6.setAttribute('title', "Redo")
    n6.addEventListener('click', () => controller.redo())
    const n7 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n7.setAttribute('viewBox', "0 0 24 24")
    n7.setAttribute('aria-hidden', "true")
    n7.setAttribute('data-icon', "")
    const n8 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n8.setAttribute('d', "m15 14 5-5-5-5")
    n7.append(n8)
    const n9 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n9.setAttribute('d', "M20 9H9.5a5.5 5.5 0 0 0 0 11H13")
    n7.append(n9)
    n6.append(n7)
    n1.append(n6)
    const n10 = document.createElement('button')
    n10.setAttribute('type', "button")
    n10.setAttribute('data-slot', "photo-editor-link")
    n10.addEventListener('click', () => controller.reset())
    const n11 = document.createTextNode("Reset")
    n10.append(n11)
    n1.append(n10)
    const n12 = document.createElement('span')
    n12.setAttribute('data-slot', "photo-editor-space")
    n1.append(n12)
    const n13 = document.createComment('if')
    const n13show = toggle(n13, () => {
      const n14 = document.createElement('button')
      n14.setAttribute('type', "button")
      n14.setAttribute('data-slot', "button")
      n14.setAttribute('data-variant', "ghost")
      n14.setAttribute('data-size', "sm")
      n14.addEventListener('click', () => controller.cancel())
      const n15 = document.createTextNode("Cancel")
      n14.append(n15)
      return { nodes: [n14], update: () => {
      } }
    }, undefined)
    n1.append(n13)
    const n16 = document.createElement('button')
    n16.setAttribute('type', "button")
    n16.setAttribute('data-slot', "button")
    n16.setAttribute('data-variant', "solid")
    n16.setAttribute('data-size', "sm")
    n16.addEventListener('click', () => controller.save())
    const n17 = document.createTextNode('')
    n16.append(n17)
    n1.append(n16)
    n0.append(n1)
    const n18 = document.createElement('div')
    n18.setAttribute('data-slot', "photo-editor-stage")
    n18.setAttribute('tabindex', "0")
    n18.setAttribute('role', "group")
    const n19 = document.createElement('canvas')
    n19.setAttribute('data-slot', "photo-editor-canvas")
    n19.setAttribute('role', "img")
    n18.append(n19)
    const n20 = document.createComment('if')
    const n20show = toggle(n20, () => {
      const n21 = document.createElement('span')
      n21.setAttribute('data-slot', "photo-editor-wait")
      n21.setAttribute('role', "status")
      const n22 = document.createTextNode('')
      n21.append(n22)
      return { nodes: [n21], update: () => {
        n22.data = text(state.failed ? 'This photo couldn’t be opened' : 'Opening…')
      } }
    }, undefined)
    n18.append(n20)
    const n23 = document.createComment('if')
    const n23show = toggle(n23, () => {
      const n24 = document.createElement('div')
      n24.setAttribute('data-slot', "photo-editor-frame")
      const n25 = document.createElement('i')
      n25.setAttribute('aria-hidden', "true")
      n24.append(n25)
      const n26 = document.createElement('button')
      n26.setAttribute('type', "button")
      n26.setAttribute('data-slot', "photo-editor-grip")
      n26.setAttribute('data-grip', "nw")
      n26.setAttribute('aria-label', "Top left corner")
      n24.append(n26)
      const n27 = document.createElement('button')
      n27.setAttribute('type', "button")
      n27.setAttribute('data-slot', "photo-editor-grip")
      n27.setAttribute('data-grip', "ne")
      n27.setAttribute('aria-label', "Top right corner")
      n24.append(n27)
      const n28 = document.createElement('button')
      n28.setAttribute('type', "button")
      n28.setAttribute('data-slot', "photo-editor-grip")
      n28.setAttribute('data-grip', "se")
      n28.setAttribute('aria-label', "Bottom right corner")
      n24.append(n28)
      const n29 = document.createElement('button')
      n29.setAttribute('type', "button")
      n29.setAttribute('data-slot', "photo-editor-grip")
      n29.setAttribute('data-grip', "sw")
      n29.setAttribute('aria-label', "Bottom left corner")
      n24.append(n29)
      const n30 = document.createElement('button')
      n30.setAttribute('type', "button")
      n30.setAttribute('data-slot', "photo-editor-grip")
      n30.setAttribute('data-grip', "n")
      n30.setAttribute('aria-label', "Top edge")
      n30.setAttribute('tabindex', "-1")
      n24.append(n30)
      const n31 = document.createElement('button')
      n31.setAttribute('type', "button")
      n31.setAttribute('data-slot', "photo-editor-grip")
      n31.setAttribute('data-grip', "e")
      n31.setAttribute('aria-label', "Right edge")
      n31.setAttribute('tabindex', "-1")
      n24.append(n31)
      const n32 = document.createElement('button')
      n32.setAttribute('type', "button")
      n32.setAttribute('data-slot', "photo-editor-grip")
      n32.setAttribute('data-grip', "s")
      n32.setAttribute('aria-label', "Bottom edge")
      n32.setAttribute('tabindex', "-1")
      n24.append(n32)
      const n33 = document.createElement('button')
      n33.setAttribute('type', "button")
      n33.setAttribute('data-slot', "photo-editor-grip")
      n33.setAttribute('data-grip', "w")
      n33.setAttribute('aria-label', "Left edge")
      n33.setAttribute('tabindex', "-1")
      n24.append(n33)
      return { nodes: [n24], update: () => {
      } }
    }, undefined)
    n18.append(n23)
    const n34 = document.createComment('if')
    const n34show = toggle(n34, () => {
      const n35 = document.createElement('div')
      n35.setAttribute('data-slot', "photo-editor-pick")
      const n36 = document.createComment('if')
      const n36show = toggle(n36, () => {
        const n37 = document.createElement('button')
        n37.setAttribute('type', "button")
        n37.setAttribute('data-slot', "photo-editor-grip")
        n37.setAttribute('data-grip', "size")
        n37.setAttribute('aria-label', "Size")
        n37.setAttribute('tabindex', "-1")
        return { nodes: [n37], update: () => {
        } }
      }, undefined)
      n35.append(n36)
      const n38 = document.createComment('if')
      const n38show = toggle(n38, () => {
        const n39 = document.createElement('button')
        n39.setAttribute('type', "button")
        n39.setAttribute('data-slot', "photo-editor-grip")
        n39.setAttribute('data-grip', "turn")
        n39.setAttribute('aria-label', "Turn")
        n39.setAttribute('tabindex', "-1")
        return { nodes: [n39], update: () => {
        } }
      }, undefined)
      n35.append(n38)
      return { nodes: [n35], update: () => {
        attr(n35, 'data-ends', state.ends ? '' : undefined)
        n36show(Boolean(state.boxy))
        n38show(Boolean(state.boxy))
      } }
    }, undefined)
    n18.append(n34)
    const n40 = document.createComment('if')
    const n40show = toggle(n40, () => {
      const n41 = document.createElement('button')
      n41.setAttribute('type', "button")
      n41.setAttribute('data-slot', "photo-editor-grip")
      n41.setAttribute('data-grip', "a")
      n41.setAttribute('aria-label', "Start of the arrow")
      n41.setAttribute('tabindex', "-1")
      return { nodes: [n41], update: () => {
      } }
    }, undefined)
    n18.append(n40)
    const n42 = document.createComment('if')
    const n42show = toggle(n42, () => {
      const n43 = document.createElement('button')
      n43.setAttribute('type', "button")
      n43.setAttribute('data-slot', "photo-editor-grip")
      n43.setAttribute('data-grip', "z")
      n43.setAttribute('aria-label', "Point of the arrow")
      n43.setAttribute('tabindex', "-1")
      return { nodes: [n43], update: () => {
      } }
    }, undefined)
    n18.append(n42)
    n0.append(n18)
    const n44 = document.createElement('div')
    n44.setAttribute('data-slot', "photo-editor-tools")
    const n45 = document.createComment('if')
    const n45show = toggle(n45, () => {
      const n46 = document.createElement('div')
      n46.setAttribute('data-slot', "photo-editor-panel")
      const n47 = document.createElement('us-number-scrubber') as any
      n47.label = "Straighten"
      n47.unit = "°"
      n47.addEventListener('valuechange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.tilt($event.value) })
      n47.addEventListener('commit', () => { controller.rest() })
      n46.append(n47)
      const n48 = document.createElement('div')
      n48.setAttribute('data-slot', "photo-editor-row")
      const n49 = document.createElement('button')
      n49.setAttribute('type', "button")
      n49.setAttribute('data-slot', "photo-editor-button")
      n49.setAttribute('aria-label', "Turn left")
      n49.setAttribute('title', "Turn left")
      n49.addEventListener('click', () => controller.rotate())
      const n50 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n50.setAttribute('viewBox', "0 0 24 24")
      n50.setAttribute('aria-hidden', "true")
      n50.setAttribute('data-icon', "")
      const n51 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n51.setAttribute('d', "M3 12a9 9 0 1 0 3-6.7L3 8")
      n50.append(n51)
      const n52 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n52.setAttribute('d', "M3 3v5h5")
      n50.append(n52)
      n49.append(n50)
      n48.append(n49)
      const n53 = document.createElement('button')
      n53.setAttribute('type', "button")
      n53.setAttribute('data-slot', "photo-editor-button")
      n53.setAttribute('aria-label', "Mirror")
      n53.setAttribute('title', "Mirror")
      n53.addEventListener('click', () => controller.mirror())
      const n54 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n54.setAttribute('viewBox', "0 0 24 24")
      n54.setAttribute('aria-hidden', "true")
      n54.setAttribute('data-icon', "")
      const n55 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n55.setAttribute('d', "M12 3v18")
      n54.append(n55)
      const n56 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n56.setAttribute('d', "M8 7 3 12l5 5Z")
      n54.append(n56)
      const n57 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n57.setAttribute('d', "m16 7 5 5-5 5Z")
      n54.append(n57)
      n53.append(n54)
      n48.append(n53)
      const n58 = document.createElement('ui-radio-group')
      n58.setAttribute('data-part', "photo-editor-shapes")
      n58.setAttribute('data-variant', "chips")
      n58.setAttribute('aria-label', "Shape")
      n58.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.shape($value) })
      const n59 = document.createComment('each')
      const n59list = keyed(n59, (a: any) => a.id, (a: any) => {
        const n60 = document.createElement('ui-radio')
        const n61 = document.createTextNode('')
        n60.append(n61)
        const update = (next: any) => {
          a = next
          n61.data = text(a.label)
          if ('value' in n60) { const n60$value = a.id; queueMicrotask(() => { if ((n60 as any).value !== n60$value) (n60 as any).value = n60$value }) } else attr(n60, 'value', a.id)
        }
        update(a)
        return { node: n60, update }
      })
      n58.append(n59)
      n48.append(n58)
      n46.append(n48)
      return { nodes: [n46], update: () => {
        if (n47.ruler !== (true)) n47.ruler = true
        if (n47.value !== (state.tilt)) n47.value = state.tilt
        if (n47.min !== (-45)) n47.min = -45
        if (n47.max !== (45)) n47.max = 45
        if (n47.step !== (1)) n47.step = 1
        n59list(state.aspects)
        if ('value' in n58) { const n58$value = state.aspect; queueMicrotask(() => { if ((n58 as any).value !== n58$value) (n58 as any).value = n58$value }) } else attr(n58, 'value', state.aspect)
      } }
    }, undefined)
    n44.append(n45)
    const n62 = document.createComment('if')
    const n62show = toggle(n62, () => {
      const n63 = document.createElement('div')
      n63.setAttribute('data-slot', "photo-editor-panel")
      const n64 = document.createElement('ui-radio-group')
      n64.setAttribute('data-part', "photo-editor-filters")
      n64.setAttribute('aria-label', "Filter")
      n64.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.filter($value) })
      const n65 = document.createComment('each')
      const n65list = keyed(n65, (f: any) => f.id, (f: any) => {
        const n66 = document.createElement('ui-radio')
        const n67 = document.createElement('canvas')
        n67.setAttribute('width', "112")
        n67.setAttribute('height', "112")
        n67.setAttribute('aria-hidden', "true")
        n66.append(n67)
        const n68 = document.createElement('span')
        const n69 = document.createTextNode('')
        n68.append(n69)
        n66.append(n68)
        const update = (next: any) => {
          f = next
          attr(n67, 'data-filter', f.id)
          n69.data = text(f.label)
          if ('value' in n66) { const n66$value = f.id; queueMicrotask(() => { if ((n66 as any).value !== n66$value) (n66 as any).value = n66$value }) } else attr(n66, 'value', f.id)
        }
        update(f)
        return { node: n66, update }
      })
      n64.append(n65)
      n63.append(n64)
      return { nodes: [n63], update: () => {
        n65list(state.filters)
        if ('value' in n64) { const n64$value = state.filter; queueMicrotask(() => { if ((n64 as any).value !== n64$value) (n64 as any).value = n64$value }) } else attr(n64, 'value', state.filter)
      } }
    }, undefined)
    n44.append(n62)
    const n70 = document.createComment('if')
    const n70show = toggle(n70, () => {
      const n71 = document.createElement('div')
      n71.setAttribute('data-slot', "photo-editor-panel")
      const n72 = document.createElement('us-number-scrubber') as any
      n72.addEventListener('valuechange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.adjust($event.value) })
      n72.addEventListener('commit', () => { controller.rest() })
      n71.append(n72)
      const n73 = document.createElement('ui-radio-group')
      n73.setAttribute('data-part', "photo-editor-kinds")
      n73.setAttribute('data-variant', "chips")
      n73.setAttribute('aria-label', "What to change")
      n73.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.choose($value) })
      const n74 = document.createComment('each')
      const n74list = keyed(n74, (a: any) => a.id, (a: any) => {
        const n75 = document.createElement('ui-radio')
        const n76 = document.createTextNode('')
        n75.append(n76)
        const n77 = document.createComment('if')
        const n77show = toggle(n77, () => {
          const n78 = document.createElement('i')
          n78.setAttribute('data-slot', "photo-editor-dot")
          return { nodes: [n78], update: () => {
          } }
        }, undefined)
        n75.append(n77)
        const update = (next: any) => {
          a = next
          n76.data = text(a.label)
          n77show(Boolean(a.on))
          if ('value' in n75) { const n75$value = a.id; queueMicrotask(() => { if ((n75 as any).value !== n75$value) (n75 as any).value = n75$value }) } else attr(n75, 'value', a.id)
        }
        update(a)
        return { node: n75, update }
      })
      n73.append(n74)
      n71.append(n73)
      return { nodes: [n71], update: () => {
        if (n72.label !== (state.amountLabel)) n72.label = state.amountLabel
        if (n72.ruler !== (true)) n72.ruler = true
        if (n72.value !== (state.amount)) n72.value = state.amount
        if (n72.min !== (-100)) n72.min = -100
        if (n72.max !== (100)) n72.max = 100
        if (n72.step !== (2)) n72.step = 2
        n74list(state.adjusts)
        if ('value' in n73) { const n73$value = state.adjusting; queueMicrotask(() => { if ((n73 as any).value !== n73$value) (n73 as any).value = n73$value }) } else attr(n73, 'value', state.adjusting)
      } }
    }, undefined)
    n44.append(n70)
    const n79 = document.createComment('if')
    const n79show = toggle(n79, () => {
      const n80 = document.createElement('div')
      n80.setAttribute('data-slot', "photo-editor-panel")
      const n81 = document.createElement('ui-radio-group')
      n81.setAttribute('data-part', "photo-editor-pens")
      n81.setAttribute('aria-label', "Tool")
      n81.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.take($value) })
      const n82 = document.createElement('ui-radio')
      n82.setAttribute('aria-label', "Move")
      n82.setAttribute('title', "Move")
      n82.setAttribute('value', "move")
      const n83 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n83.setAttribute('viewBox', "0 0 24 24")
      n83.setAttribute('aria-hidden', "true")
      n83.setAttribute('data-icon', "")
      const n84 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n84.setAttribute('d', "m4 3 7.5 18 2.6-7.4L21.5 11Z")
      n83.append(n84)
      n82.append(n83)
      n81.append(n82)
      const n85 = document.createElement('ui-radio')
      n85.setAttribute('aria-label', "Pen")
      n85.setAttribute('title', "Pen")
      n85.setAttribute('value', "pen")
      const n86 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n86.setAttribute('viewBox', "0 0 24 24")
      n86.setAttribute('aria-hidden', "true")
      n86.setAttribute('data-icon', "")
      const n87 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n87.setAttribute('d', "M12 20h9")
      n86.append(n87)
      const n88 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n88.setAttribute('d', "M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z")
      n86.append(n88)
      n85.append(n86)
      n81.append(n85)
      const n89 = document.createElement('ui-radio')
      n89.setAttribute('aria-label', "Arrow")
      n89.setAttribute('title', "Arrow")
      n89.setAttribute('value', "arrow")
      const n90 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n90.setAttribute('viewBox', "0 0 24 24")
      n90.setAttribute('aria-hidden', "true")
      n90.setAttribute('data-icon', "")
      const n91 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n91.setAttribute('d', "M5 19 19 5")
      n90.append(n91)
      const n92 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n92.setAttribute('d', "M9 5h10v10")
      n90.append(n92)
      n89.append(n90)
      n81.append(n89)
      const n93 = document.createElement('ui-radio')
      n93.setAttribute('aria-label', "Box")
      n93.setAttribute('title', "Box")
      n93.setAttribute('value', "box")
      const n94 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n94.setAttribute('viewBox', "0 0 24 24")
      n94.setAttribute('aria-hidden', "true")
      n94.setAttribute('data-icon', "")
      const n95 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n95.setAttribute('d', "M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z")
      n94.append(n95)
      n93.append(n94)
      n81.append(n93)
      const n96 = document.createElement('ui-radio')
      n96.setAttribute('aria-label', "Oval")
      n96.setAttribute('title', "Oval")
      n96.setAttribute('value', "oval")
      const n97 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n97.setAttribute('viewBox', "0 0 24 24")
      n97.setAttribute('aria-hidden', "true")
      n97.setAttribute('data-icon', "")
      const n98 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n98.setAttribute('d', "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z")
      n97.append(n98)
      n96.append(n97)
      n81.append(n96)
      const n99 = document.createElement('ui-radio')
      n99.setAttribute('aria-label', "Text")
      n99.setAttribute('title', "Text")
      n99.setAttribute('value', "text")
      const n100 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n100.setAttribute('viewBox', "0 0 24 24")
      n100.setAttribute('aria-hidden', "true")
      n100.setAttribute('data-icon', "")
      const n101 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n101.setAttribute('d', "M5 7V5h14v2")
      n100.append(n101)
      const n102 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n102.setAttribute('d', "M12 5v14")
      n100.append(n102)
      const n103 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n103.setAttribute('d', "M9 19h6")
      n100.append(n103)
      n99.append(n100)
      n81.append(n99)
      const n104 = document.createElement('ui-radio')
      n104.setAttribute('aria-label', "Hide")
      n104.setAttribute('title', "Hide")
      n104.setAttribute('value', "hide")
      const n105 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n105.setAttribute('viewBox', "0 0 24 24")
      n105.setAttribute('aria-hidden', "true")
      n105.setAttribute('data-icon', "")
      const n106 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n106.setAttribute('d', "M4 4h16v16H4Z")
      n105.append(n106)
      const n107 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n107.setAttribute('d', "M4 12h16")
      n105.append(n107)
      const n108 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n108.setAttribute('d', "M12 4v16")
      n105.append(n108)
      const n109 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n109.setAttribute('d', "m4 8 4-4")
      n105.append(n109)
      const n110 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n110.setAttribute('d', "m12 20 8-8")
      n105.append(n110)
      n104.append(n105)
      n81.append(n104)
      n80.append(n81)
      const n111 = document.createElement('div')
      n111.setAttribute('data-slot', "photo-editor-row")
      const n112 = document.createComment('if')
      const n112show = toggle(n112, () => {
        const n113 = document.createElement('input')
        n113.setAttribute('type', "text")
        n113.setAttribute('data-slot', "photo-editor-words")
        n113.setAttribute('aria-label', "Words")
        n113.setAttribute('placeholder', "Words")
        n113.setAttribute('autocomplete', "off")
        return { nodes: [n113], update: () => {
        } }
      }, undefined)
      n111.append(n112)
      const n114 = document.createComment('if')
      const n114show = toggle(n114, () => {
        const n115 = document.createElement('ui-radio-group')
        n115.setAttribute('data-part', "photo-editor-colors")
        n115.setAttribute('data-variant', "swatches")
        n115.setAttribute('aria-label', "Colour")
        n115.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.paint($value) })
        const n116 = document.createComment('each')
        const n116list = keyed(n116, (c: any) => c, (c: any) => {
          const n117 = document.createElement('ui-radio')
          const update = (next: any) => {
            c = next
            attr(n117, 'aria-label', c)
            n117.style.setProperty('--swatch', text(c))
            if ('value' in n117) { const n117$value = c; queueMicrotask(() => { if ((n117 as any).value !== n117$value) (n117 as any).value = n117$value }) } else attr(n117, 'value', c)
          }
          update(c)
          return { node: n117, update }
        })
        n115.append(n116)
        return { nodes: [n115], update: () => {
          n116list(state.colors)
          if ('value' in n115) { const n115$value = state.color; queueMicrotask(() => { if ((n115 as any).value !== n115$value) (n115 as any).value = n115$value }) } else attr(n115, 'value', state.color)
        } }
      }, undefined)
      n111.append(n114)
      const n118 = document.createComment('if')
      const n118show = toggle(n118, () => {
        const n119 = document.createElement('small')
        const n120 = document.createTextNode("Draw over what shouldn’t be seen. It is gone from the file, not covered.")
        n119.append(n120)
        return { nodes: [n119], update: () => {
        } }
      }, undefined)
      n111.append(n118)
      const n121 = document.createComment('if')
      const n121show = toggle(n121, () => {
        const n122 = document.createElement('button')
        n122.setAttribute('type', "button")
        n122.setAttribute('data-slot', "photo-editor-button")
        n122.setAttribute('aria-label', "Filled in")
        n122.setAttribute('title', "Filled in")
        n122.addEventListener('click', () => controller.fill())
        const n123 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        n123.setAttribute('viewBox', "0 0 24 24")
        n123.setAttribute('aria-hidden', "true")
        n123.setAttribute('data-icon', "")
        const n124 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n124.setAttribute('d', "M12 3 5 13a8 8 0 1 0 14 0Z")
        n123.append(n124)
        const n125 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n125.setAttribute('d', "M6 15h12")
        n123.append(n125)
        n122.append(n123)
        return { nodes: [n122], update: () => {
          attr(n122, 'aria-pressed', state.filled ? 'true' : 'false')
        } }
      }, undefined)
      n111.append(n121)
      const n126 = document.createComment('if')
      const n126show = toggle(n126, () => {
        const n127 = document.createElement('button')
        n127.setAttribute('type', "button")
        n127.setAttribute('data-slot', "photo-editor-button")
        n127.setAttribute('aria-label', "Delete")
        n127.setAttribute('title', "Delete")
        n127.addEventListener('click', () => controller.remove())
        const n128 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        n128.setAttribute('viewBox', "0 0 24 24")
        n128.setAttribute('aria-hidden', "true")
        n128.setAttribute('data-icon', "")
        const n129 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n129.setAttribute('d', "M3 6h18")
        n128.append(n129)
        const n130 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n130.setAttribute('d', "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6")
        n128.append(n130)
        const n131 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n131.setAttribute('d', "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2")
        n128.append(n131)
        n127.append(n128)
        return { nodes: [n127], update: () => {
        } }
      }, undefined)
      n111.append(n126)
      n80.append(n111)
      return { nodes: [n80], update: () => {
        if ('value' in n81) { const n81$value = state.tool; queueMicrotask(() => { if ((n81 as any).value !== n81$value) (n81 as any).value = n81$value }) } else attr(n81, 'value', state.tool)
        n112show(Boolean(state.isText))
        n114show(Boolean(state.canColor))
        n118show(Boolean(!state.canColor && !state.hasPick))
        n121show(Boolean(state.canFill))
        n126show(Boolean(state.hasPick))
      } }
    }, undefined)
    n44.append(n79)
    n0.append(n44)
    const n132 = document.createComment('if')
    const n132show = toggle(n132, () => {
      const n133 = document.createElement('ui-segmented-control')
      n133.setAttribute('data-part', "photo-editor-tabs")
      n133.setAttribute('aria-label', "Tools")
      n133.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.show($value) })
      const n134 = document.createElement('ui-segmented-control-indicator')
      n133.append(n134)
      const n135 = document.createComment('each')
      const n135list = keyed(n135, (t: any) => t.id, (t: any) => {
        const n136 = document.createElement('ui-segmented-control-item')
        const n137 = document.createTextNode('')
        n136.append(n137)
        const update = (next: any) => {
          t = next
          n137.data = text(t.label)
          if ('value' in n136) { const n136$value = t.id; queueMicrotask(() => { if ((n136 as any).value !== n136$value) (n136 as any).value = n136$value }) } else attr(n136, 'value', t.id)
        }
        update(t)
        return { node: n136, update }
      })
      n133.append(n135)
      return { nodes: [n133], update: () => {
        n135list(state.tabs)
        if ('value' in n133) { const n133$value = state.tab; queueMicrotask(() => { if ((n133 as any).value !== n133$value) (n133 as any).value = n133$value }) } else attr(n133, 'value', state.tab)
      } }
    }, undefined)
    n0.append(n132)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-tab', state.tab)
      attr(n0, 'data-busy', state.busy ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n2.toggleAttribute('disabled', Boolean(!state.canUndo))
      n6.toggleAttribute('disabled', Boolean(!state.canRedo))
      n10.toggleAttribute('disabled', Boolean(!state.changed))
      n13show(Boolean(state.closable))
      n16.toggleAttribute('disabled', Boolean(!state.ready || state.busy))
      n17.data = text(state.done)
      attr(n18, 'aria-label', state.cropping ? 'Crop: arrow keys move it' : 'Photo')
      attr(n18, 'data-tool', state.tab === 'draw' ? state.tool : undefined)
      attr(n19, 'aria-label', state.alt)
      n20show(Boolean(!state.ready))
      n23show(Boolean(state.ready && state.cropping))
      n34show(Boolean(state.hasPick))
      n40show(Boolean(state.ends))
      n42show(Boolean(state.ends))
      n45show(Boolean(state.tab === 'crop'))
      n62show(Boolean(state.tab === 'filter'))
      n70show(Boolean(state.tab === 'adjust'))
      n79show(Boolean(state.tab === 'draw'))
      n132show(Boolean(state.many))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'photo-editor', controller: controller, agent: {'actions':{'show':'Open a set of tools: crop, filter, adjust or draw.','rotate':'A quarter turn to the left.','mirror':'Mirror it left to right.','tilt':'Straighten it: degrees from -45 to 45.','shape':'Crop to a shape: free, own, 1:1, 4:5, 3:2 or 16:9.','filter':'Choose a filter: none, vivid, gold, coast, chalk, plum, print, mono or ink.','choose':'Choose what adjust changes: brightness, contrast, colour, warmth, fade or vignette.','adjust':'Set the chosen correction, from -100 to 100.','undo':'One step back.','redo':'One step forward again.','reset':'Back to the photo as it was.','save':'Make the file.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function definePhotoEditor(tag = 'us-photo-editor') {
  if (!customElements.get(tag)) customElements.define(tag, PhotoEditorElement)
}
