// Generated from registry/media-upload/media-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// Drop, paste or choose photos, films and papers. Each one shows at once, is checked and made smaller, goes up a few at a time, and can be put in order, edited, stopped or tried again.
// <us-media-upload>: set `files`, `send`, `accept`, `maxMb`, `maxFiles`, `minSide`, `shrinkTo`, `layout`, `editable`, `manual`, `name`, `prompt`, `hint` as properties, listen for "fileschange", "uploaded" (the event's detail).
import { createMediaUpload, type MediaFile, type SendFile } from '@uispace/core/media-upload'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { definePhotoEditor } from './photo-editor'

export class MediaUploadElement extends HTMLElement {

  #controller = createMediaUpload({
    files: undefined,
    send: undefined,
    accept: undefined,
    maxMb: undefined,
    maxFiles: undefined,
    minSide: undefined,
    shrinkTo: undefined,
    layout: undefined,
    editable: undefined,
    manual: undefined,
    name: undefined,
    prompt: undefined,
    hint: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('fileschange', { detail })),
    onUploaded: (detail) => this.dispatchEvent(new CustomEvent('uploaded', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #files?: MediaFile[]
  get files(): MediaFile[] | undefined { return this.#files }
  set files(value: MediaFile[] | undefined) {
    this.#files = value
    this.#controller.setFiles(value)
  }

  #send?: SendFile
  get send(): SendFile | undefined { return this.#send }
  set send(value: SendFile | undefined) {
    this.#send = value
    this.#controller.setSend(value)
  }

  #accept?: string
  get accept(): string | undefined { return this.#accept }
  set accept(value: string | undefined) {
    this.#accept = value
    this.#controller.setAccept(value)
  }

  #maxMb?: number
  get maxMb(): number | undefined { return this.#maxMb }
  set maxMb(value: number | undefined) {
    this.#maxMb = value
    this.#controller.setMaxMb(value)
  }

  #maxFiles?: number
  get maxFiles(): number | undefined { return this.#maxFiles }
  set maxFiles(value: number | undefined) {
    this.#maxFiles = value
    this.#controller.setMaxFiles(value)
  }

  #minSide?: number
  get minSide(): number | undefined { return this.#minSide }
  set minSide(value: number | undefined) {
    this.#minSide = value
    this.#controller.setMinSide(value)
  }

  #shrinkTo?: number
  get shrinkTo(): number | undefined { return this.#shrinkTo }
  set shrinkTo(value: number | undefined) {
    this.#shrinkTo = value
    this.#controller.setShrinkTo(value)
  }

  #layout?: 'grid' | 'list'
  get layout(): 'grid' | 'list' | undefined { return this.#layout }
  set layout(value: 'grid' | 'list' | undefined) {
    this.#layout = value
    this.#controller.setLayout(value)
  }

  #editable?: boolean
  get editable(): boolean | undefined { return this.#editable }
  set editable(value: boolean | undefined) {
    this.#editable = value
    this.#controller.setEditable(value)
  }

  #manual?: boolean
  get manual(): boolean | undefined { return this.#manual }
  set manual(value: boolean | undefined) {
    this.#manual = value
    this.#controller.setManual(value)
  }

  #name?: string
  get name(): string | undefined { return this.#name }
  set name(value: string | undefined) {
    this.#name = value
    this.#controller.setName(value)
  }

  #prompt?: string
  get prompt(): string | undefined { return this.#prompt }
  set prompt(value: string | undefined) {
    this.#prompt = value
    this.#controller.setPrompt(value)
  }

  #hint?: string
  get hint(): string | undefined { return this.#hint }
  set hint(value: string | undefined) {
    this.#hint = value
    this.#controller.setHint(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    definePhotoEditor()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "media-upload")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('input')
    n1.setAttribute('type', "file")
    n1.setAttribute('data-slot', "media-upload-input")
    n1.setAttribute('tabindex', "-1")
    n1.setAttribute('aria-hidden', "true")
    n0.append(n1)
    const n2 = document.createComment('if')
    const n2show = toggle(n2, () => {
      const n3 = document.createElement('input')
      n3.setAttribute('type', "file")
      n3.setAttribute('data-slot', "media-upload-value")
      n3.setAttribute('tabindex', "-1")
      n3.setAttribute('aria-hidden', "true")
      return { nodes: [n3], update: () => {
        attr(n3, 'name', state.field)
        n3.toggleAttribute('multiple', Boolean(state.many))
      } }
    }, undefined)
    n0.append(n2)
    const n4 = document.createComment('if')
    const n4show = toggle(n4, () => {
      const n5 = document.createElement('button')
      n5.setAttribute('type', "button")
      n5.setAttribute('data-slot', "media-upload-browse")
      n5.addEventListener('click', () => controller.browse())
      const n6 = document.createElement('span')
      n6.setAttribute('data-slot', "media-upload-pile")
      n6.setAttribute('aria-hidden', "true")
      const n7 = document.createElement('i')
      n6.append(n7)
      const n8 = document.createElement('i')
      n6.append(n8)
      const n9 = document.createElement('i')
      const n10 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n10.setAttribute('viewBox', "0 0 24 24")
      n10.setAttribute('aria-hidden', "true")
      n10.setAttribute('data-icon', "")
      const n11 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n11.setAttribute('d', "M12 15V4")
      n10.append(n11)
      const n12 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n12.setAttribute('d', "m7.5 8.5 4.5-4.5 4.5 4.5")
      n10.append(n12)
      const n13 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n13.setAttribute('d', "M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3")
      n10.append(n13)
      n9.append(n10)
      n6.append(n9)
      n5.append(n6)
      const n14 = document.createElement('span')
      n14.setAttribute('data-slot', "media-upload-words")
      const n15 = document.createElement('b')
      const n16 = document.createTextNode('')
      n15.append(n16)
      n14.append(n15)
      const n17 = document.createElement('small')
      const n18 = document.createTextNode('')
      n17.append(n18)
      n14.append(n17)
      n5.append(n14)
      const n19 = document.createElement('span')
      n19.setAttribute('data-slot', "media-upload-choose")
      n19.setAttribute('aria-hidden', "true")
      const n20 = document.createTextNode("Choose")
      n19.append(n20)
      n5.append(n19)
      return { nodes: [n5], update: () => {
        n16.data = text(state.prompt)
        n18.data = text(state.hint)
      } }
    }, undefined)
    n0.append(n4)
    const n21 = document.createComment('if')
    const n21show = toggle(n21, () => {
      const n22 = document.createElement('ol')
      n22.setAttribute('data-slot', "media-upload-files")
      const n23 = document.createComment('each')
      const n23list = keyed(n23, (f: any) => f.id, (f: any) => {
        const n24 = document.createElement('li')
        n24.setAttribute('data-slot', "media-upload-item")
        const n25 = document.createElement('div')
        n25.setAttribute('data-slot', "media-upload-card")
        n25.setAttribute('tabindex', "0")
        n25.setAttribute('role', "group")
        const n26 = document.createElement('div')
        n26.setAttribute('data-slot', "media-upload-picture")
        const n27 = document.createComment('if')
        const n27show = toggle(n27, () => {
          const n28 = document.createElement('img')
          n28.setAttribute('alt', "")
          n28.setAttribute('draggable', "false")
          n28.setAttribute('decoding', "async")
          return { nodes: [n28], update: () => {
            attr(n28, 'src', f.url)
          } }
        }, undefined)
        n26.append(n27)
        const n29 = document.createComment('if')
        const n29show = toggle(n29, () => {
          const n30 = document.createElement('video')
          n30.setAttribute('preload', "metadata")
          n30.setAttribute('aria-hidden', "true")
          return { nodes: [n30], update: () => {
            attr(n30, 'src', f.url)
          } }
        }, undefined)
        n26.append(n29)
        const n31 = document.createComment('if')
        const n31show = toggle(n31, () => {
          const n32 = document.createElement('span')
          n32.setAttribute('data-slot', "media-upload-paper")
          const n33 = document.createTextNode('')
          n32.append(n33)
          return { nodes: [n32], update: () => {
            n33.data = text(f.kind)
          } }
        }, undefined)
        n26.append(n31)
        const n34 = document.createComment('if')
        const n34show = toggle(n34, () => {
          const n35 = document.createElement('i')
          n35.setAttribute('data-slot', "media-upload-film")
          n35.setAttribute('aria-hidden', "true")
          const n36 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n36.setAttribute('viewBox', "0 0 24 24")
          n36.setAttribute('aria-hidden', "true")
          n36.setAttribute('data-icon', "")
          const n37 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n37.setAttribute('d', "M7 4v16l13-8Z")
          n36.append(n37)
          n35.append(n36)
          return { nodes: [n35], update: () => {
          } }
        }, undefined)
        n26.append(n34)
        const n38 = document.createComment('if')
        const n38show = toggle(n38, () => {
          const n39 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n39.setAttribute('data-slot', "media-upload-ring")
          n39.setAttribute('viewBox', "0 0 36 36")
          n39.setAttribute('aria-hidden', "true")
          const n40 = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
          n40.setAttribute('cx', "18")
          n40.setAttribute('cy', "18")
          n40.setAttribute('r', "14")
          n39.append(n40)
          const n41 = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
          n41.setAttribute('cx', "18")
          n41.setAttribute('cy', "18")
          n41.setAttribute('r', "14")
          n41.setAttribute('pathLength', "1")
          n39.append(n41)
          return { nodes: [n39], update: () => {
          } }
        }, undefined)
        n26.append(n38)
        const n42 = document.createComment('if')
        const n42show = toggle(n42, () => {
          const n43 = document.createElement('i')
          n43.setAttribute('data-slot', "media-upload-tick")
          n43.setAttribute('aria-hidden', "true")
          const n44 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n44.setAttribute('viewBox', "0 0 24 24")
          n44.setAttribute('aria-hidden', "true")
          n44.setAttribute('data-icon', "")
          const n45 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n45.setAttribute('d', "m5 12.5 4.5 4.5L19 7.5")
          n44.append(n45)
          n43.append(n44)
          return { nodes: [n43], update: () => {
          } }
        }, undefined)
        n26.append(n42)
        n25.append(n26)
        const n46 = document.createElement('div')
        n46.setAttribute('data-slot', "media-upload-about")
        const n47 = document.createElement('b')
        const n48 = document.createTextNode('')
        n47.append(n48)
        n46.append(n47)
        const n49 = document.createElement('small')
        const n50 = document.createTextNode('')
        n49.append(n50)
        n46.append(n49)
        n25.append(n46)
        const n51 = document.createElement('div')
        n51.setAttribute('data-slot', "media-upload-actions")
        const n52 = document.createComment('if')
        const n52show = toggle(n52, () => {
          const n53 = document.createElement('button')
          n53.setAttribute('type', "button")
          n53.setAttribute('data-slot', "media-upload-button")
          n53.addEventListener('click', () => controller.retry(f.id))
          const n54 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n54.setAttribute('viewBox', "0 0 24 24")
          n54.setAttribute('aria-hidden', "true")
          n54.setAttribute('data-icon', "")
          const n55 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n55.setAttribute('d', "M3 12a9 9 0 0 1 15-6.7L21 8")
          n54.append(n55)
          const n56 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n56.setAttribute('d', "M21 3v5h-5")
          n54.append(n56)
          const n57 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n57.setAttribute('d', "M21 12a9 9 0 0 1-15 6.7L3 16")
          n54.append(n57)
          const n58 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n58.setAttribute('d', "M3 21v-5h5")
          n54.append(n58)
          n53.append(n54)
          return { nodes: [n53], update: () => {
            attr(n53, 'aria-label', f.retryLabel)
          } }
        }, undefined)
        n51.append(n52)
        const n59 = document.createComment('if')
        const n59show = toggle(n59, () => {
          const n60 = document.createElement('button')
          n60.setAttribute('type', "button")
          n60.setAttribute('data-slot', "media-upload-button")
          n60.addEventListener('click', () => controller.edit(f.id))
          const n61 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n61.setAttribute('viewBox', "0 0 24 24")
          n61.setAttribute('aria-hidden', "true")
          n61.setAttribute('data-icon', "")
          const n62 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n62.setAttribute('d', "M12 20h9")
          n61.append(n62)
          const n63 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n63.setAttribute('d', "M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z")
          n61.append(n63)
          n60.append(n61)
          return { nodes: [n60], update: () => {
            attr(n60, 'aria-label', f.editLabel)
          } }
        }, undefined)
        n51.append(n59)
        const n64 = document.createElement('button')
        n64.setAttribute('type', "button")
        n64.setAttribute('data-slot', "media-upload-button")
        n64.addEventListener('click', () => controller.remove(f.id))
        const n65 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        n65.setAttribute('viewBox', "0 0 24 24")
        n65.setAttribute('aria-hidden', "true")
        n65.setAttribute('data-icon', "")
        const n66 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n66.setAttribute('d', "M18 6 6 18")
        n65.append(n66)
        const n67 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n67.setAttribute('d', "m6 6 12 12")
        n65.append(n67)
        n64.append(n65)
        n51.append(n64)
        n25.append(n51)
        n24.append(n25)
        const update = (next: any) => {
          f = next
          attr(n24, 'data-id', f.id)
          attr(n24, 'data-held', f.held ? '' : undefined)
          attr(n25, 'aria-label', f.said)
          attr(n25, 'data-status', f.status)
          attr(n25, 'data-movable', f.movable ? '' : undefined)
          n25.style.setProperty('--p', text(f.p))
          n27show(Boolean(f.photo))
          n29show(Boolean(f.film))
          n31show(Boolean(!f.photo && !f.film))
          n34show(Boolean(f.film))
          n38show(Boolean(f.busy))
          n42show(Boolean(f.status === 'done'))
          n48.data = text(f.name)
          n50.data = text(f.note)
          n52show(Boolean(f.canRetry))
          n59show(Boolean(f.canEdit))
          attr(n64, 'aria-label', f.removeLabel)
        }
        update(f)
        return { node: n24, update }
      })
      n22.append(n23)
      return { nodes: [n22], update: () => {
        n23list(state.files)
      } }
    }, undefined)
    n0.append(n21)
    const n68 = document.createComment('if')
    const n68show = toggle(n68, () => {
      const n69 = document.createElement('button')
      n69.setAttribute('type', "button")
      n69.setAttribute('data-slot', "button")
      n69.setAttribute('data-variant', "solid")
      n69.addEventListener('click', () => controller.start())
      const n70 = document.createTextNode('')
      n69.append(n70)
      return { nodes: [n69], update: () => {
        n70.data = text(state.start)
      } }
    }, undefined)
    n0.append(n68)
    const n71 = document.createElement('span')
    n71.setAttribute('data-slot', "sr-only")
    n71.setAttribute('role', "status")
    const n72 = document.createTextNode('')
    n71.append(n72)
    n0.append(n71)
    const n73 = document.createComment('if')
    const n73show = toggle(n73, () => {
      const n74 = document.createElement('div')
      n74.setAttribute('data-slot', "media-upload-editor")
      n74.setAttribute('data-us', "")
      n74.setAttribute('role', "dialog")
      n74.setAttribute('aria-modal', "true")
      const n75 = document.createElement('us-photo-editor') as any
      n75.doneLabel = "Use it"
      n75.addEventListener('save', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.edited($event) })
      n75.addEventListener('dismiss', () => { controller.closeEditor() })
      n74.append(n75)
      return { nodes: [n74], update: () => {
        attr(n74, 'aria-label', state.editLabel)
        if (n75.image !== (state.editUrl)) n75.image = state.editUrl
        if (n75.alt !== (state.editName)) n75.alt = state.editName
        if (n75.closable !== (true)) n75.closable = true
        if (n75.maxSize !== (state.editSize)) n75.maxSize = state.editSize
      } }
    }, undefined)
    n0.append(n73)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.prompt)
      attr(n0, 'data-layout', state.layout)
      attr(n0, 'data-over', state.over ? '' : undefined)
      attr(n0, 'data-near', state.near ? '' : undefined)
      attr(n0, 'data-some', state.some ? '' : undefined)
      attr(n0, 'data-one', state.many ? undefined : '')
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'accept', state.accept || undefined)
      n1.toggleAttribute('multiple', Boolean(state.many))
      n2show(Boolean(state.field))
      n4show(Boolean(!state.full))
      n21show(Boolean(state.some))
      n68show(Boolean(state.start))
      n72.data = text(state.said)
      n73show(Boolean(state.editing))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'media-upload', controller: controller, agent: {'actions':{'start':'Send the files that are waiting.','remove':'Take a file out: pass its id.','retry':'Try a file that failed again: pass its id.','edit':'Open a photo in the editor: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineMediaUpload(tag = 'us-media-upload') {
  if (!customElements.get(tag)) customElements.define(tag, MediaUploadElement)
}
