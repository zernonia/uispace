// Generated from registry/photo-editor/photo-editor.spec.mjs: edit the spec, then run `pnpm generate`.
// Crop, straighten, filter, correct, draw on and hide parts of a photo, all in the browser. Every step can be undone, edits can be saved and opened again, and Done hands you a finished file.
// <us-photo-editor>: set `image`, `alt`, `edits`, `tabs`, `tab`, `aspects`, `colors`, `type`, `quality`, `maxSize`, `doneLabel`, `closable`, `round`, `words` as properties, listen for "save", "dismiss", "edit" (the event's detail).
import { createPhotoEditor, type PhotoEdits, type PhotoTab, type PhotoAspect, type PhotoWords } from '@uispace/core/photo-editor'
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
    round: undefined,
    words: undefined,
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

  #round?: boolean
  get round(): boolean | undefined { return this.#round }
  set round(value: boolean | undefined) {
    this.#round = value
    this.#controller.setRound(value)
  }

  #words?: Partial<PhotoWords>
  get words(): Partial<PhotoWords> | undefined { return this.#words }
  set words(value: Partial<PhotoWords> | undefined) {
    this.#words = value
    this.#controller.setWords(value)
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
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "photo-editor-bar")
    const n2 = document.createElement('button')
    n2.setAttribute('type', "button")
    n2.setAttribute('data-slot', "photo-editor-button")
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
    const n11 = document.createTextNode('')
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
      const n15 = document.createTextNode('')
      n14.append(n15)
      return { nodes: [n14], update: () => {
        n15.data = text(state.words.cancel)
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
        n22.data = text(state.failed ? state.words.failed : state.words.opening)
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
      n24.append(n26)
      const n27 = document.createElement('button')
      n27.setAttribute('type', "button")
      n27.setAttribute('data-slot', "photo-editor-grip")
      n27.setAttribute('data-grip', "ne")
      n24.append(n27)
      const n28 = document.createElement('button')
      n28.setAttribute('type', "button")
      n28.setAttribute('data-slot', "photo-editor-grip")
      n28.setAttribute('data-grip', "se")
      n24.append(n28)
      const n29 = document.createElement('button')
      n29.setAttribute('type', "button")
      n29.setAttribute('data-slot', "photo-editor-grip")
      n29.setAttribute('data-grip', "sw")
      n24.append(n29)
      const n30 = document.createElement('button')
      n30.setAttribute('type', "button")
      n30.setAttribute('data-slot', "photo-editor-grip")
      n30.setAttribute('data-grip', "n")
      n30.setAttribute('tabindex', "-1")
      n24.append(n30)
      const n31 = document.createElement('button')
      n31.setAttribute('type', "button")
      n31.setAttribute('data-slot', "photo-editor-grip")
      n31.setAttribute('data-grip', "e")
      n31.setAttribute('tabindex', "-1")
      n24.append(n31)
      const n32 = document.createElement('button')
      n32.setAttribute('type', "button")
      n32.setAttribute('data-slot', "photo-editor-grip")
      n32.setAttribute('data-grip', "s")
      n32.setAttribute('tabindex', "-1")
      n24.append(n32)
      const n33 = document.createElement('button')
      n33.setAttribute('type', "button")
      n33.setAttribute('data-slot', "photo-editor-grip")
      n33.setAttribute('data-grip', "w")
      n33.setAttribute('tabindex', "-1")
      n24.append(n33)
      return { nodes: [n24], update: () => {
        attr(n24, 'data-round', state.round ? '' : undefined)
        attr(n26, 'aria-label', state.words.topLeft)
        attr(n27, 'aria-label', state.words.topRight)
        attr(n28, 'aria-label', state.words.bottomRight)
        attr(n29, 'aria-label', state.words.bottomLeft)
        attr(n30, 'aria-label', state.words.top)
        attr(n31, 'aria-label', state.words.right)
        attr(n32, 'aria-label', state.words.bottom)
        attr(n33, 'aria-label', state.words.left)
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
        n37.setAttribute('tabindex', "-1")
        return { nodes: [n37], update: () => {
          attr(n37, 'aria-label', state.words.size)
        } }
      }, undefined)
      n35.append(n36)
      const n38 = document.createComment('if')
      const n38show = toggle(n38, () => {
        const n39 = document.createElement('button')
        n39.setAttribute('type', "button")
        n39.setAttribute('data-slot', "photo-editor-grip")
        n39.setAttribute('data-grip', "turn")
        n39.setAttribute('tabindex', "-1")
        return { nodes: [n39], update: () => {
          attr(n39, 'aria-label', state.words.rotate)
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
      n41.setAttribute('tabindex', "-1")
      return { nodes: [n41], update: () => {
        attr(n41, 'aria-label', state.words.arrowStart)
      } }
    }, undefined)
    n18.append(n40)
    const n42 = document.createComment('if')
    const n42show = toggle(n42, () => {
      const n43 = document.createElement('button')
      n43.setAttribute('type', "button")
      n43.setAttribute('data-slot', "photo-editor-grip")
      n43.setAttribute('data-grip', "z")
      n43.setAttribute('tabindex', "-1")
      return { nodes: [n43], update: () => {
        attr(n43, 'aria-label', state.words.arrowEnd)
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
      n47.unit = "°"
      n47.addEventListener('valuechange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.tilt($event.value) })
      n47.addEventListener('commit', () => { controller.rest() })
      n46.append(n47)
      const n48 = document.createElement('div')
      n48.setAttribute('data-slot', "photo-editor-row")
      const n49 = document.createElement('button')
      n49.setAttribute('type', "button")
      n49.setAttribute('data-slot', "photo-editor-button")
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
      const n58 = document.createComment('if')
      const n58show = toggle(n58, () => {
        const n59 = document.createElement('ui-radio-group')
        n59.setAttribute('data-part', "photo-editor-shapes")
        n59.setAttribute('data-variant', "chips")
        n59.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.shape($value) })
        const n60 = document.createComment('each')
        const n60list = keyed(n60, (a: any) => a.id, (a: any) => {
          const n61 = document.createElement('ui-radio')
          const n62 = document.createTextNode('')
          n61.append(n62)
          const update = (next: any) => {
            a = next
            n62.data = text(a.label)
            if ('value' in n61) { const n61$value = a.id; queueMicrotask(() => { if ((n61 as any).value !== n61$value) (n61 as any).value = n61$value }) } else attr(n61, 'value', a.id)
          }
          update(a)
          return { node: n61, update }
        })
        n59.append(n60)
        return { nodes: [n59], update: () => {
          attr(n59, 'aria-label', state.words.shape)
          n60list(state.aspects)
          if ('value' in n59) { const n59$value = state.aspect; queueMicrotask(() => { if ((n59 as any).value !== n59$value) (n59 as any).value = n59$value }) } else attr(n59, 'value', state.aspect)
        } }
      }, undefined)
      n48.append(n58)
      n46.append(n48)
      return { nodes: [n46], update: () => {
        if (n47.label !== (state.words.straighten)) n47.label = state.words.straighten
        if (n47.ruler !== (true)) n47.ruler = true
        if (n47.value !== (state.tilt)) n47.value = state.tilt
        if (n47.min !== (-45)) n47.min = -45
        if (n47.max !== (45)) n47.max = 45
        if (n47.step !== (1)) n47.step = 1
        attr(n49, 'aria-label', state.words.turn)
        attr(n49, 'title', state.words.turn)
        attr(n53, 'aria-label', state.words.mirror)
        attr(n53, 'title', state.words.mirror)
        n58show(Boolean(!state.round))
      } }
    }, undefined)
    n44.append(n45)
    const n63 = document.createComment('if')
    const n63show = toggle(n63, () => {
      const n64 = document.createElement('div')
      n64.setAttribute('data-slot', "photo-editor-panel")
      const n65 = document.createElement('ui-radio-group')
      n65.setAttribute('data-part', "photo-editor-filters")
      n65.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.filter($value) })
      const n66 = document.createComment('each')
      const n66list = keyed(n66, (f: any) => f.id, (f: any) => {
        const n67 = document.createElement('ui-radio')
        const n68 = document.createElement('canvas')
        n68.setAttribute('width', "112")
        n68.setAttribute('height', "112")
        n68.setAttribute('aria-hidden', "true")
        n67.append(n68)
        const n69 = document.createElement('span')
        const n70 = document.createTextNode('')
        n69.append(n70)
        n67.append(n69)
        const update = (next: any) => {
          f = next
          attr(n68, 'data-filter', f.id)
          n70.data = text(f.label)
          if ('value' in n67) { const n67$value = f.id; queueMicrotask(() => { if ((n67 as any).value !== n67$value) (n67 as any).value = n67$value }) } else attr(n67, 'value', f.id)
        }
        update(f)
        return { node: n67, update }
      })
      n65.append(n66)
      n64.append(n65)
      return { nodes: [n64], update: () => {
        attr(n65, 'aria-label', state.words.filter)
        n66list(state.filters)
        if ('value' in n65) { const n65$value = state.filter; queueMicrotask(() => { if ((n65 as any).value !== n65$value) (n65 as any).value = n65$value }) } else attr(n65, 'value', state.filter)
      } }
    }, undefined)
    n44.append(n63)
    const n71 = document.createComment('if')
    const n71show = toggle(n71, () => {
      const n72 = document.createElement('div')
      n72.setAttribute('data-slot', "photo-editor-panel")
      const n73 = document.createElement('us-number-scrubber') as any
      n73.addEventListener('valuechange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.adjust($event.value) })
      n73.addEventListener('commit', () => { controller.rest() })
      n72.append(n73)
      const n74 = document.createElement('ui-radio-group')
      n74.setAttribute('data-part', "photo-editor-kinds")
      n74.setAttribute('data-variant', "chips")
      n74.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.choose($value) })
      const n75 = document.createComment('each')
      const n75list = keyed(n75, (a: any) => a.id, (a: any) => {
        const n76 = document.createElement('ui-radio')
        const n77 = document.createTextNode('')
        n76.append(n77)
        const n78 = document.createComment('if')
        const n78show = toggle(n78, () => {
          const n79 = document.createElement('i')
          n79.setAttribute('data-slot', "photo-editor-dot")
          return { nodes: [n79], update: () => {
          } }
        }, undefined)
        n76.append(n78)
        const update = (next: any) => {
          a = next
          n77.data = text(a.label)
          n78show(Boolean(a.on))
          if ('value' in n76) { const n76$value = a.id; queueMicrotask(() => { if ((n76 as any).value !== n76$value) (n76 as any).value = n76$value }) } else attr(n76, 'value', a.id)
        }
        update(a)
        return { node: n76, update }
      })
      n74.append(n75)
      n72.append(n74)
      return { nodes: [n72], update: () => {
        if (n73.label !== (state.amountLabel)) n73.label = state.amountLabel
        if (n73.ruler !== (true)) n73.ruler = true
        if (n73.value !== (state.amount)) n73.value = state.amount
        if (n73.min !== (-100)) n73.min = -100
        if (n73.max !== (100)) n73.max = 100
        if (n73.step !== (2)) n73.step = 2
        attr(n74, 'aria-label', state.words.change)
        n75list(state.adjusts)
        if ('value' in n74) { const n74$value = state.adjusting; queueMicrotask(() => { if ((n74 as any).value !== n74$value) (n74 as any).value = n74$value }) } else attr(n74, 'value', state.adjusting)
      } }
    }, undefined)
    n44.append(n71)
    const n80 = document.createComment('if')
    const n80show = toggle(n80, () => {
      const n81 = document.createElement('div')
      n81.setAttribute('data-slot', "photo-editor-panel")
      const n82 = document.createElement('ui-radio-group')
      n82.setAttribute('data-part', "photo-editor-pens")
      n82.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.take($value) })
      const n83 = document.createElement('ui-radio')
      n83.setAttribute('value', "move")
      const n84 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n84.setAttribute('viewBox', "0 0 24 24")
      n84.setAttribute('aria-hidden', "true")
      n84.setAttribute('data-icon', "")
      const n85 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n85.setAttribute('d', "m4 3 7.5 18 2.6-7.4L21.5 11Z")
      n84.append(n85)
      n83.append(n84)
      n82.append(n83)
      const n86 = document.createElement('ui-radio')
      n86.setAttribute('value', "pen")
      const n87 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n87.setAttribute('viewBox', "0 0 24 24")
      n87.setAttribute('aria-hidden', "true")
      n87.setAttribute('data-icon', "")
      const n88 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n88.setAttribute('d', "M12 20h9")
      n87.append(n88)
      const n89 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n89.setAttribute('d', "M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z")
      n87.append(n89)
      n86.append(n87)
      n82.append(n86)
      const n90 = document.createElement('ui-radio')
      n90.setAttribute('value', "arrow")
      const n91 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n91.setAttribute('viewBox', "0 0 24 24")
      n91.setAttribute('aria-hidden', "true")
      n91.setAttribute('data-icon', "")
      const n92 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n92.setAttribute('d', "M5 19 19 5")
      n91.append(n92)
      const n93 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n93.setAttribute('d', "M9 5h10v10")
      n91.append(n93)
      n90.append(n91)
      n82.append(n90)
      const n94 = document.createElement('ui-radio')
      n94.setAttribute('value', "box")
      const n95 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n95.setAttribute('viewBox', "0 0 24 24")
      n95.setAttribute('aria-hidden', "true")
      n95.setAttribute('data-icon', "")
      const n96 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n96.setAttribute('d', "M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z")
      n95.append(n96)
      n94.append(n95)
      n82.append(n94)
      const n97 = document.createElement('ui-radio')
      n97.setAttribute('value', "oval")
      const n98 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n98.setAttribute('viewBox', "0 0 24 24")
      n98.setAttribute('aria-hidden', "true")
      n98.setAttribute('data-icon', "")
      const n99 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n99.setAttribute('d', "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z")
      n98.append(n99)
      n97.append(n98)
      n82.append(n97)
      const n100 = document.createElement('ui-radio')
      n100.setAttribute('value', "text")
      const n101 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n101.setAttribute('viewBox', "0 0 24 24")
      n101.setAttribute('aria-hidden', "true")
      n101.setAttribute('data-icon', "")
      const n102 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n102.setAttribute('d', "M5 7V5h14v2")
      n101.append(n102)
      const n103 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n103.setAttribute('d', "M12 5v14")
      n101.append(n103)
      const n104 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n104.setAttribute('d', "M9 19h6")
      n101.append(n104)
      n100.append(n101)
      n82.append(n100)
      const n105 = document.createElement('ui-radio')
      n105.setAttribute('value', "hide")
      const n106 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n106.setAttribute('viewBox', "0 0 24 24")
      n106.setAttribute('aria-hidden', "true")
      n106.setAttribute('data-icon', "")
      const n107 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n107.setAttribute('d', "M4 4h16v16H4Z")
      n106.append(n107)
      const n108 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n108.setAttribute('d', "M4 12h16")
      n106.append(n108)
      const n109 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n109.setAttribute('d', "M12 4v16")
      n106.append(n109)
      const n110 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n110.setAttribute('d', "m4 8 4-4")
      n106.append(n110)
      const n111 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n111.setAttribute('d', "m12 20 8-8")
      n106.append(n111)
      n105.append(n106)
      n82.append(n105)
      n81.append(n82)
      const n112 = document.createElement('div')
      n112.setAttribute('data-slot', "photo-editor-row")
      const n113 = document.createComment('if')
      const n113show = toggle(n113, () => {
        const n114 = document.createElement('input')
        n114.setAttribute('type', "text")
        n114.setAttribute('data-slot', "photo-editor-words")
        n114.setAttribute('autocomplete', "off")
        return { nodes: [n114], update: () => {
          attr(n114, 'aria-label', state.words.words)
          attr(n114, 'placeholder', state.words.words)
        } }
      }, undefined)
      n112.append(n113)
      const n115 = document.createComment('if')
      const n115show = toggle(n115, () => {
        const n116 = document.createElement('ui-radio-group')
        n116.setAttribute('data-part', "photo-editor-colors")
        n116.setAttribute('data-variant', "swatches")
        n116.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.paint($value) })
        const n117 = document.createComment('each')
        const n117list = keyed(n117, (c: any) => c, (c: any) => {
          const n118 = document.createElement('ui-radio')
          const update = (next: any) => {
            c = next
            attr(n118, 'aria-label', c)
            n118.style.setProperty('--swatch', text(c))
            if ('value' in n118) { const n118$value = c; queueMicrotask(() => { if ((n118 as any).value !== n118$value) (n118 as any).value = n118$value }) } else attr(n118, 'value', c)
          }
          update(c)
          return { node: n118, update }
        })
        n116.append(n117)
        return { nodes: [n116], update: () => {
          attr(n116, 'aria-label', state.words.color)
          n117list(state.colors)
          if ('value' in n116) { const n116$value = state.color; queueMicrotask(() => { if ((n116 as any).value !== n116$value) (n116 as any).value = n116$value }) } else attr(n116, 'value', state.color)
        } }
      }, undefined)
      n112.append(n115)
      const n119 = document.createComment('if')
      const n119show = toggle(n119, () => {
        const n120 = document.createElement('small')
        const n121 = document.createTextNode('')
        n120.append(n121)
        return { nodes: [n120], update: () => {
          n121.data = text(state.words.hideHint)
        } }
      }, undefined)
      n112.append(n119)
      const n122 = document.createComment('if')
      const n122show = toggle(n122, () => {
        const n123 = document.createElement('button')
        n123.setAttribute('type', "button")
        n123.setAttribute('data-slot', "photo-editor-button")
        n123.addEventListener('click', () => controller.fill())
        const n124 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        n124.setAttribute('viewBox', "0 0 24 24")
        n124.setAttribute('aria-hidden', "true")
        n124.setAttribute('data-icon', "")
        const n125 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n125.setAttribute('d', "M12 3 5 13a8 8 0 1 0 14 0Z")
        n124.append(n125)
        const n126 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n126.setAttribute('d', "M6 15h12")
        n124.append(n126)
        n123.append(n124)
        return { nodes: [n123], update: () => {
          attr(n123, 'aria-label', state.words.fill)
          attr(n123, 'title', state.words.fill)
          attr(n123, 'aria-pressed', state.filled ? 'true' : 'false')
        } }
      }, undefined)
      n112.append(n122)
      const n127 = document.createComment('if')
      const n127show = toggle(n127, () => {
        const n128 = document.createElement('button')
        n128.setAttribute('type', "button")
        n128.setAttribute('data-slot', "photo-editor-button")
        n128.addEventListener('click', () => controller.copy())
        const n129 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        n129.setAttribute('viewBox', "0 0 24 24")
        n129.setAttribute('aria-hidden', "true")
        n129.setAttribute('data-icon', "")
        const n130 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n130.setAttribute('d', "M8 8h12v12H8z")
        n129.append(n130)
        const n131 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n131.setAttribute('d', "M16 8V4H4v12h4")
        n129.append(n131)
        n128.append(n129)
        return { nodes: [n128], update: () => {
          attr(n128, 'aria-label', state.words.copy)
          attr(n128, 'title', state.words.copy)
        } }
      }, undefined)
      n112.append(n127)
      const n132 = document.createComment('if')
      const n132show = toggle(n132, () => {
        const n133 = document.createElement('button')
        n133.setAttribute('type', "button")
        n133.setAttribute('data-slot', "photo-editor-button")
        n133.addEventListener('click', () => controller.remove())
        const n134 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        n134.setAttribute('viewBox', "0 0 24 24")
        n134.setAttribute('aria-hidden', "true")
        n134.setAttribute('data-icon', "")
        const n135 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n135.setAttribute('d', "M3 6h18")
        n134.append(n135)
        const n136 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n136.setAttribute('d', "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6")
        n134.append(n136)
        const n137 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n137.setAttribute('d', "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2")
        n134.append(n137)
        n133.append(n134)
        return { nodes: [n133], update: () => {
          attr(n133, 'aria-label', state.words.remove)
          attr(n133, 'title', state.words.remove)
        } }
      }, undefined)
      n112.append(n132)
      n81.append(n112)
      return { nodes: [n81], update: () => {
        attr(n82, 'aria-label', state.words.tool)
        attr(n83, 'aria-label', state.words.move)
        attr(n83, 'title', state.words.move)
        attr(n86, 'aria-label', state.words.pen)
        attr(n86, 'title', state.words.pen)
        attr(n90, 'aria-label', state.words.arrow)
        attr(n90, 'title', state.words.arrow)
        attr(n94, 'aria-label', state.words.box)
        attr(n94, 'title', state.words.box)
        attr(n97, 'aria-label', state.words.oval)
        attr(n97, 'title', state.words.oval)
        attr(n100, 'aria-label', state.words.text)
        attr(n100, 'title', state.words.text)
        attr(n105, 'aria-label', state.words.hide)
        attr(n105, 'title', state.words.hide)
        if ('value' in n82) { const n82$value = state.tool; queueMicrotask(() => { if ((n82 as any).value !== n82$value) (n82 as any).value = n82$value }) } else attr(n82, 'value', state.tool)
        n113show(Boolean(state.isText))
        n115show(Boolean(state.canColor))
        n119show(Boolean(!state.canColor && !state.hasPick))
        n122show(Boolean(state.canFill))
        n127show(Boolean(state.hasPick))
        n132show(Boolean(state.hasPick))
      } }
    }, undefined)
    n44.append(n80)
    n0.append(n44)
    const n138 = document.createComment('if')
    const n138show = toggle(n138, () => {
      const n139 = document.createElement('ui-segmented-control')
      n139.setAttribute('data-part', "photo-editor-tabs")
      n139.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.show($value) })
      const n140 = document.createElement('ui-segmented-control-indicator')
      n139.append(n140)
      const n141 = document.createComment('each')
      const n141list = keyed(n141, (t: any) => t.id, (t: any) => {
        const n142 = document.createElement('ui-segmented-control-item')
        const n143 = document.createTextNode('')
        n142.append(n143)
        const update = (next: any) => {
          t = next
          n143.data = text(t.label)
          if ('value' in n142) { const n142$value = t.id; queueMicrotask(() => { if ((n142 as any).value !== n142$value) (n142 as any).value = n142$value }) } else attr(n142, 'value', t.id)
        }
        update(t)
        return { node: n142, update }
      })
      n139.append(n141)
      return { nodes: [n139], update: () => {
        attr(n139, 'aria-label', state.words.tools)
        n141list(state.tabs)
        if ('value' in n139) { const n139$value = state.tab; queueMicrotask(() => { if ((n139 as any).value !== n139$value) (n139 as any).value = n139$value }) } else attr(n139, 'value', state.tab)
      } }
    }, undefined)
    n0.append(n138)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.words.editor)
      attr(n0, 'data-tab', state.tab)
      attr(n0, 'data-busy', state.busy ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n2, 'aria-label', state.words.undo)
      attr(n2, 'title', state.words.undo)
      n2.toggleAttribute('disabled', Boolean(!state.canUndo))
      attr(n6, 'aria-label', state.words.redo)
      attr(n6, 'title', state.words.redo)
      n6.toggleAttribute('disabled', Boolean(!state.canRedo))
      n10.toggleAttribute('disabled', Boolean(!state.changed))
      n11.data = text(state.words.reset)
      n13show(Boolean(state.closable))
      n16.toggleAttribute('disabled', Boolean(!state.ready || state.busy))
      n17.data = text(state.done)
      attr(n18, 'aria-label', state.cropping ? state.words.cropStage : state.words.stage)
      attr(n18, 'data-tool', state.tab === 'draw' ? state.tool : undefined)
      attr(n19, 'aria-label', state.alt)
      n20show(Boolean(!state.ready))
      n23show(Boolean(state.ready && state.cropping))
      n34show(Boolean(state.hasPick))
      n40show(Boolean(state.ends))
      n42show(Boolean(state.ends))
      n45show(Boolean(state.tab === 'crop'))
      n63show(Boolean(state.tab === 'filter'))
      n71show(Boolean(state.tab === 'adjust'))
      n80show(Boolean(state.tab === 'draw'))
      n138show(Boolean(state.many))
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
