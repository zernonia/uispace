// Generated from registry/media-upload/media-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// Files from anywhere: dropped, pasted, a folder, a link, the camera, the microphone, the screen. Photos, films and sound show and play at once, are checked and made ready, and go up in pieces that survive a lost connection.
// <us-media-upload>: set `files`, `send`, `unsend`, `accept`, `maxMb`, `maxFiles`, `limits`, `check`, `images`, `transform`, `rename`, `poster`, `sources`, `layout`, `columns`, `mediaHeight`, `fit`, `parallax`, `editable`, `renameable`, `manual`, `atOnce`, `retries`, `keep`, `dropAnywhere`, `noDrop`, `disabled`, `name`, `formValue`, `prompt`, `hint`, `words`, `editorWords`, `locale` as properties, listen for "fileschange", "uploaded", "alluploaded" (the event's detail).
import { createMediaUpload, type MediaFile, type SendFile, type MediaLimits, type MediaImages, type MediaSource, type MediaWords, type MediaCheck, type MediaTransform, type MediaUnsend, type MediaRename, type MediaPoster } from '@uispace/core/media-upload'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/segmented-control'
import { definePhotoEditor } from './photo-editor'

export class MediaUploadElement extends HTMLElement {

  #controller = createMediaUpload({
    files: undefined,
    send: undefined,
    unsend: undefined,
    accept: undefined,
    maxMb: undefined,
    maxFiles: undefined,
    limits: undefined,
    check: undefined,
    images: undefined,
    transform: undefined,
    rename: undefined,
    poster: undefined,
    sources: undefined,
    layout: undefined,
    columns: undefined,
    mediaHeight: undefined,
    fit: undefined,
    parallax: undefined,
    editable: undefined,
    renameable: undefined,
    manual: undefined,
    atOnce: undefined,
    retries: undefined,
    keep: undefined,
    dropAnywhere: undefined,
    noDrop: undefined,
    disabled: undefined,
    name: undefined,
    formValue: undefined,
    prompt: undefined,
    hint: undefined,
    words: undefined,
    editorWords: undefined,
    locale: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('fileschange', { detail })),
    onUploaded: (detail) => this.dispatchEvent(new CustomEvent('uploaded', { detail })),
    onAllUploaded: (detail) => this.dispatchEvent(new CustomEvent('alluploaded', { detail })),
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

  #unsend?: MediaUnsend
  get unsend(): MediaUnsend | undefined { return this.#unsend }
  set unsend(value: MediaUnsend | undefined) {
    this.#unsend = value
    this.#controller.setUnsend(value)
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

  #limits?: MediaLimits
  get limits(): MediaLimits | undefined { return this.#limits }
  set limits(value: MediaLimits | undefined) {
    this.#limits = value
    this.#controller.setLimits(value)
  }

  #check?: MediaCheck
  get check(): MediaCheck | undefined { return this.#check }
  set check(value: MediaCheck | undefined) {
    this.#check = value
    this.#controller.setCheck(value)
  }

  #images?: MediaImages
  get images(): MediaImages | undefined { return this.#images }
  set images(value: MediaImages | undefined) {
    this.#images = value
    this.#controller.setImages(value)
  }

  #transform?: MediaTransform
  get transform(): MediaTransform | undefined { return this.#transform }
  set transform(value: MediaTransform | undefined) {
    this.#transform = value
    this.#controller.setTransform(value)
  }

  #rename?: MediaRename
  get rename(): MediaRename | undefined { return this.#rename }
  set rename(value: MediaRename | undefined) {
    this.#rename = value
    this.#controller.setRename(value)
  }

  #poster?: MediaPoster
  get poster(): MediaPoster | undefined { return this.#poster }
  set poster(value: MediaPoster | undefined) {
    this.#poster = value
    this.#controller.setPoster(value)
  }

  #sources?: MediaSource[]
  get sources(): MediaSource[] | undefined { return this.#sources }
  set sources(value: MediaSource[] | undefined) {
    this.#sources = value
    this.#controller.setSources(value)
  }

  #layout?: 'grid' | 'list' | 'cards'
  get layout(): 'grid' | 'list' | 'cards' | undefined { return this.#layout }
  set layout(value: 'grid' | 'list' | 'cards' | undefined) {
    this.#layout = value
    this.#controller.setLayout(value)
  }

  #columns?: number
  get columns(): number | undefined { return this.#columns }
  set columns(value: number | undefined) {
    this.#columns = value
    this.#controller.setColumns(value)
  }

  #mediaHeight?: 'auto' | number | number[]
  get mediaHeight(): 'auto' | number | number[] | undefined { return this.#mediaHeight }
  set mediaHeight(value: 'auto' | number | number[] | undefined) {
    this.#mediaHeight = value
    this.#controller.setMediaHeight(value)
  }

  #fit?: 'cover' | 'contain'
  get fit(): 'cover' | 'contain' | undefined { return this.#fit }
  set fit(value: 'cover' | 'contain' | undefined) {
    this.#fit = value
    this.#controller.setFit(value)
  }

  #parallax?: number
  get parallax(): number | undefined { return this.#parallax }
  set parallax(value: number | undefined) {
    this.#parallax = value
    this.#controller.setParallax(value)
  }

  #editable?: boolean
  get editable(): boolean | undefined { return this.#editable }
  set editable(value: boolean | undefined) {
    this.#editable = value
    this.#controller.setEditable(value)
  }

  #renameable?: boolean
  get renameable(): boolean | undefined { return this.#renameable }
  set renameable(value: boolean | undefined) {
    this.#renameable = value
    this.#controller.setRenameable(value)
  }

  #manual?: boolean
  get manual(): boolean | undefined { return this.#manual }
  set manual(value: boolean | undefined) {
    this.#manual = value
    this.#controller.setManual(value)
  }

  #atOnce?: number
  get atOnce(): number | undefined { return this.#atOnce }
  set atOnce(value: number | undefined) {
    this.#atOnce = value
    this.#controller.setAtOnce(value)
  }

  #retries?: number
  get retries(): number | undefined { return this.#retries }
  set retries(value: number | undefined) {
    this.#retries = value
    this.#controller.setRetries(value)
  }

  #keep?: string
  get keep(): string | undefined { return this.#keep }
  set keep(value: string | undefined) {
    this.#keep = value
    this.#controller.setKeep(value)
  }

  #dropAnywhere?: boolean
  get dropAnywhere(): boolean | undefined { return this.#dropAnywhere }
  set dropAnywhere(value: boolean | undefined) {
    this.#dropAnywhere = value
    this.#controller.setDropAnywhere(value)
  }

  #noDrop?: boolean
  get noDrop(): boolean | undefined { return this.#noDrop }
  set noDrop(value: boolean | undefined) {
    this.#noDrop = value
    this.#controller.setNoDrop(value)
  }

  #disabled?: boolean
  get disabled(): boolean | undefined { return this.#disabled }
  set disabled(value: boolean | undefined) {
    this.#disabled = value
    this.#controller.setDisabled(value)
  }

  #name?: string
  get name(): string | undefined { return this.#name }
  set name(value: string | undefined) {
    this.#name = value
    this.#controller.setName(value)
  }

  #formValue?: 'files' | 'results' | 'data'
  get formValue(): 'files' | 'results' | 'data' | undefined { return this.#formValue }
  set formValue(value: 'files' | 'results' | 'data' | undefined) {
    this.#formValue = value
    this.#controller.setFormValue(value)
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

  #words?: Partial<MediaWords>
  get words(): Partial<MediaWords> | undefined { return this.#words }
  set words(value: Partial<MediaWords> | undefined) {
    this.#words = value
    this.#controller.setWords(value)
  }

  #editorWords?: Partial<import('@uispace/core/photo-editor').PhotoWords>
  get editorWords(): Partial<import('@uispace/core/photo-editor').PhotoWords> | undefined { return this.#editorWords }
  set editorWords(value: Partial<import('@uispace/core/photo-editor').PhotoWords> | undefined) {
    this.#editorWords = value
    this.#controller.setEditorWords(value)
  }

  #locale?: string
  get locale(): string | undefined { return this.#locale }
  set locale(value: string | undefined) {
    this.#locale = value
    this.#controller.setLocale(value)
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
      const n5 = document.createElement('input')
      n5.setAttribute('type', "hidden")
      n5.setAttribute('data-slot', "media-upload-text")
      return { nodes: [n5], update: () => {
        attr(n5, 'name', state.textField)
      } }
    }, undefined)
    n0.append(n4)
    const n6 = document.createComment('if')
    const n6show = toggle(n6, () => {
      const n7 = document.createElement('div')
      n7.setAttribute('data-slot', "media-upload-add")
      const n8 = document.createElement('button')
      n8.setAttribute('type', "button")
      n8.setAttribute('data-slot', "media-upload-browse")
      n8.addEventListener('click', () => controller.browse())
      const n9 = document.createElement('span')
      n9.setAttribute('data-slot', "media-upload-pile")
      n9.setAttribute('aria-hidden', "true")
      const n10 = document.createElement('i')
      n9.append(n10)
      const n11 = document.createElement('i')
      n9.append(n11)
      const n12 = document.createElement('i')
      const n13 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n13.setAttribute('viewBox', "0 0 24 24")
      n13.setAttribute('aria-hidden', "true")
      n13.setAttribute('data-icon', "")
      const n14 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n14.setAttribute('d', "M12 15V4")
      n13.append(n14)
      const n15 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n15.setAttribute('d', "m7.5 8.5 4.5-4.5 4.5 4.5")
      n13.append(n15)
      const n16 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n16.setAttribute('d', "M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3")
      n13.append(n16)
      n12.append(n13)
      n9.append(n12)
      n8.append(n9)
      const n17 = document.createElement('span')
      n17.setAttribute('data-slot', "media-upload-words")
      const n18 = document.createElement('b')
      const n19 = document.createTextNode('')
      n18.append(n19)
      n17.append(n18)
      const n20 = document.createComment('if')
      const n20show = toggle(n20, () => {
        const n21 = document.createElement('small')
        const n22 = document.createTextNode('')
        n21.append(n22)
        return { nodes: [n21], update: () => {
          n22.data = text(state.hint)
        } }
      }, undefined)
      n17.append(n20)
      n8.append(n17)
      const n23 = document.createElement('span')
      n23.setAttribute('data-slot', "media-upload-choose")
      n23.setAttribute('aria-hidden', "true")
      const n24 = document.createTextNode('')
      n23.append(n24)
      n8.append(n23)
      n7.append(n8)
      const n25 = document.createComment('if')
      const n25show = toggle(n25, () => {
        const n26 = document.createElement('div')
        n26.setAttribute('data-slot', "media-upload-sources")
        const n27 = document.createComment('if')
        const n27show = toggle(n27, () => {
          const n28 = document.createElement('button')
          n28.setAttribute('type', "button")
          n28.setAttribute('data-slot', "media-upload-source")
          n28.addEventListener('click', () => controller.browseFolder())
          const n29 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n29.setAttribute('viewBox', "0 0 24 24")
          n29.setAttribute('aria-hidden', "true")
          n29.setAttribute('data-icon', "")
          const n30 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n30.setAttribute('d', "M3 6a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z")
          n29.append(n30)
          n28.append(n29)
          const n31 = document.createElement('span')
          const n32 = document.createTextNode('')
          n31.append(n32)
          n28.append(n31)
          return { nodes: [n28], update: () => {
            n28.toggleAttribute('disabled', Boolean(state.disabled))
            n32.data = text(state.words.folder)
          } }
        }, undefined)
        n26.append(n27)
        const n33 = document.createComment('if')
        const n33show = toggle(n33, () => {
          const n34 = document.createElement('button')
          n34.setAttribute('type', "button")
          n34.setAttribute('data-slot', "media-upload-source")
          n34.addEventListener('click', () => controller.capture('camera'))
          const n35 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n35.setAttribute('viewBox', "0 0 24 24")
          n35.setAttribute('aria-hidden', "true")
          n35.setAttribute('data-icon', "")
          const n36 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n36.setAttribute('d', "M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z")
          n35.append(n36)
          const n37 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n37.setAttribute('d', "M12 9.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z")
          n35.append(n37)
          n34.append(n35)
          const n38 = document.createElement('span')
          const n39 = document.createTextNode('')
          n38.append(n39)
          n34.append(n38)
          return { nodes: [n34], update: () => {
            n34.toggleAttribute('disabled', Boolean(state.disabled))
            n39.data = text(state.words.camera)
          } }
        }, undefined)
        n26.append(n33)
        const n40 = document.createComment('if')
        const n40show = toggle(n40, () => {
          const n41 = document.createElement('button')
          n41.setAttribute('type', "button")
          n41.setAttribute('data-slot', "media-upload-source")
          n41.addEventListener('click', () => controller.capture('voice'))
          const n42 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n42.setAttribute('viewBox', "0 0 24 24")
          n42.setAttribute('aria-hidden', "true")
          n42.setAttribute('data-icon', "")
          const n43 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n43.setAttribute('d', "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z")
          n42.append(n43)
          const n44 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n44.setAttribute('d', "M5 11a7 7 0 0 0 14 0")
          n42.append(n44)
          const n45 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n45.setAttribute('d', "M12 18v3")
          n42.append(n45)
          n41.append(n42)
          const n46 = document.createElement('span')
          const n47 = document.createTextNode('')
          n46.append(n47)
          n41.append(n46)
          return { nodes: [n41], update: () => {
            n41.toggleAttribute('disabled', Boolean(state.disabled))
            n47.data = text(state.words.voice)
          } }
        }, undefined)
        n26.append(n40)
        const n48 = document.createComment('if')
        const n48show = toggle(n48, () => {
          const n49 = document.createElement('button')
          n49.setAttribute('type', "button")
          n49.setAttribute('data-slot', "media-upload-source")
          n49.addEventListener('click', () => controller.capture('screen'))
          const n50 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n50.setAttribute('viewBox', "0 0 24 24")
          n50.setAttribute('aria-hidden', "true")
          n50.setAttribute('data-icon', "")
          const n51 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n51.setAttribute('d', "M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z")
          n50.append(n51)
          const n52 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n52.setAttribute('d', "M8 21h8")
          n50.append(n52)
          const n53 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n53.setAttribute('d', "M12 17v4")
          n50.append(n53)
          n49.append(n50)
          const n54 = document.createElement('span')
          const n55 = document.createTextNode('')
          n54.append(n55)
          n49.append(n54)
          return { nodes: [n49], update: () => {
            n49.toggleAttribute('disabled', Boolean(state.disabled))
            n55.data = text(state.words.screen)
          } }
        }, undefined)
        n26.append(n48)
        const n56 = document.createComment('if')
        const n56show = toggle(n56, () => {
          const n57 = document.createElement('button')
          n57.setAttribute('type', "button")
          n57.setAttribute('data-slot', "media-upload-source")
          n57.addEventListener('click', () => controller.askLink())
          const n58 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n58.setAttribute('viewBox', "0 0 24 24")
          n58.setAttribute('aria-hidden', "true")
          n58.setAttribute('data-icon', "")
          const n59 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n59.setAttribute('d', "M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7")
          n58.append(n59)
          const n60 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n60.setAttribute('d', "M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7")
          n58.append(n60)
          n57.append(n58)
          const n61 = document.createElement('span')
          const n62 = document.createTextNode('')
          n61.append(n62)
          n57.append(n61)
          return { nodes: [n57], update: () => {
            n57.toggleAttribute('disabled', Boolean(state.disabled))
            n62.data = text(state.words.link)
          } }
        }, undefined)
        n26.append(n56)
        return { nodes: [n26], update: () => {
          n27show(Boolean(state.folder))
          n33show(Boolean(state.camera))
          n40show(Boolean(state.voice))
          n48show(Boolean(state.screen))
          n56show(Boolean(state.link))
        } }
      }, undefined)
      n7.append(n25)
      const n63 = document.createComment('if')
      const n63show = toggle(n63, () => {
        const n64 = document.createElement('div')
        n64.setAttribute('data-slot', "media-upload-linking")
        const n65 = document.createElement('input')
        n65.setAttribute('type', "url")
        n65.setAttribute('data-slot', "media-upload-address")
        n65.setAttribute('autocomplete', "off")
        n64.append(n65)
        const n66 = document.createElement('button')
        n66.setAttribute('type', "button")
        n66.setAttribute('data-slot', "button")
        n66.setAttribute('data-variant', "solid")
        n66.addEventListener('click', () => controller.fetchLink())
        const n67 = document.createTextNode('')
        n66.append(n67)
        n64.append(n66)
        return { nodes: [n64], update: () => {
          attr(n65, 'placeholder', state.words.linkHint)
          attr(n65, 'aria-label', state.words.linkHint)
          n66.toggleAttribute('disabled', Boolean(state.fetching))
          n67.data = text(state.words.add)
        } }
      }, undefined)
      n7.append(n63)
      return { nodes: [n7], update: () => {
        n8.toggleAttribute('disabled', Boolean(state.disabled))
        n19.data = text(state.prompt)
        n20show(Boolean(state.hint))
        n24.data = text(state.words.choose)
        n25show(Boolean(state.sources))
        n63show(Boolean(state.linking))
      } }
    }, undefined)
    n0.append(n6)
    const n68 = document.createComment('if')
    const n68show = toggle(n68, () => {
      const n69 = document.createElement('p')
      n69.setAttribute('data-slot', "media-upload-problem")
      const n70 = document.createTextNode('')
      n69.append(n70)
      return { nodes: [n69], update: () => {
        n70.data = text(state.problem)
      } }
    }, undefined)
    n0.append(n68)
    const n71 = document.createComment('if')
    const n71show = toggle(n71, () => {
      const n72 = document.createElement('div')
      n72.setAttribute('data-slot', "media-upload-total")
      const n73 = document.createElement('i')
      n73.setAttribute('aria-hidden', "true")
      n72.append(n73)
      const n74 = document.createElement('span')
      const n75 = document.createTextNode('')
      n74.append(n75)
      n72.append(n74)
      const n76 = document.createElement('button')
      n76.setAttribute('type', "button")
      n76.setAttribute('data-slot', "button")
      n76.setAttribute('data-variant', "outline")
      n76.setAttribute('data-size', "sm")
      n76.addEventListener('click', () => controller.pause())
      const n77 = document.createTextNode('')
      n76.append(n77)
      n72.append(n76)
      return { nodes: [n72], update: () => {
        n72.style.setProperty('--p', text(state.totalP))
        n75.data = text(state.totalWords)
        attr(n76, 'aria-pressed', state.paused ? 'true' : 'false')
        n77.data = text(state.pauseLabel)
      } }
    }, undefined)
    n0.append(n71)
    const n78 = document.createComment('if')
    const n78show = toggle(n78, () => {
      const n79 = document.createElement('ol')
      n79.setAttribute('data-slot', "media-upload-files")
      const n80 = document.createComment('each')
      const n80list = keyed(n80, (f: any) => f.id, (f: any) => {
        const n81 = document.createElement('li')
        n81.setAttribute('data-slot', "media-upload-item")
        const n82 = document.createElement('div')
        n82.setAttribute('data-slot', "media-upload-card")
        n82.setAttribute('tabindex', "0")
        n82.setAttribute('role', "group")
        const n83 = document.createElement('div')
        n83.setAttribute('data-slot', "media-upload-head")
        const n84 = document.createComment('if')
        const n84show = toggle(n84, () => {
          const n85 = document.createElement('button')
          n85.setAttribute('type', "button")
          n85.setAttribute('data-slot', "media-upload-button")
          n85.setAttribute('data-remove', "")
          n85.addEventListener('click', () => controller.remove(f.id))
          const n86 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n86.setAttribute('viewBox', "0 0 24 24")
          n86.setAttribute('aria-hidden', "true")
          n86.setAttribute('data-icon', "")
          const n87 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n87.setAttribute('d', "M18 6 6 18")
          n86.append(n87)
          const n88 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n88.setAttribute('d', "m6 6 12 12")
          n86.append(n88)
          n85.append(n86)
          return { nodes: [n85], update: () => {
            attr(n85, 'aria-label', f.removeLabel)
            attr(n85, 'title', f.removeLabel)
          } }
        }, undefined)
        n83.append(n84)
        const n89 = document.createElement('div')
        n89.setAttribute('data-slot', "media-upload-about")
        const n90 = document.createComment('if')
        const n90show = toggle(n90, () => {
          const n91 = document.createElement('input')
          n91.setAttribute('type', "text")
          n91.setAttribute('data-slot', "media-upload-naming")
          n91.setAttribute('autocomplete', "off")
          return { nodes: [n91], update: () => {
            attr(n91, 'aria-label', f.nameLabel)
          } }
        }, undefined)
        n89.append(n90)
        const n92 = document.createComment('if')
        const n92show = toggle(n92, () => {
          const n93 = document.createElement('button')
          n93.setAttribute('type', "button")
          n93.setAttribute('data-slot', "media-upload-name")
          n93.addEventListener('click', () => controller.rename(f.id))
          const n94 = document.createTextNode('')
          n93.append(n94)
          return { nodes: [n93], update: () => {
            attr(n93, 'aria-label', f.nameLabel)
            n94.data = text(f.name)
          } }
        }, undefined)
        n89.append(n92)
        const n95 = document.createComment('if')
        const n95show = toggle(n95, () => {
          const n96 = document.createElement('b')
          n96.setAttribute('data-slot', "media-upload-name")
          const n97 = document.createTextNode('')
          n96.append(n97)
          return { nodes: [n96], update: () => {
            n97.data = text(f.name)
          } }
        }, undefined)
        n89.append(n95)
        const n98 = document.createElement('small')
        const n99 = document.createTextNode('')
        n98.append(n99)
        n89.append(n98)
        n83.append(n89)
        const n100 = document.createElement('div')
        n100.setAttribute('data-slot', "media-upload-actions")
        const n101 = document.createComment('if')
        const n101show = toggle(n101, () => {
          const n102 = document.createElement('button')
          n102.setAttribute('type', "button")
          n102.setAttribute('data-slot', "media-upload-button")
          n102.addEventListener('click', () => controller.retry(f.id))
          const n103 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n103.setAttribute('viewBox', "0 0 24 24")
          n103.setAttribute('aria-hidden', "true")
          n103.setAttribute('data-icon', "")
          const n104 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n104.setAttribute('d', "M3 12a9 9 0 0 1 15-6.7L21 8")
          n103.append(n104)
          const n105 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n105.setAttribute('d', "M21 3v5h-5")
          n103.append(n105)
          const n106 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n106.setAttribute('d', "M21 12a9 9 0 0 1-15 6.7L3 16")
          n103.append(n106)
          const n107 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n107.setAttribute('d', "M3 21v-5h5")
          n103.append(n107)
          n102.append(n103)
          return { nodes: [n102], update: () => {
            attr(n102, 'aria-label', f.retryLabel)
            attr(n102, 'title', f.retryLabel)
          } }
        }, undefined)
        n100.append(n101)
        const n108 = document.createComment('if')
        const n108show = toggle(n108, () => {
          const n109 = document.createElement('button')
          n109.setAttribute('type', "button")
          n109.setAttribute('data-slot', "media-upload-button")
          n109.addEventListener('click', () => controller.cut(f.id))
          const n110 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n110.setAttribute('viewBox', "0 0 24 24")
          n110.setAttribute('aria-hidden', "true")
          n110.setAttribute('data-icon', "")
          const n111 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n111.setAttribute('d', "M6 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z")
          n110.append(n111)
          const n112 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n112.setAttribute('d', "M6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z")
          n110.append(n112)
          const n113 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n113.setAttribute('d', "M20 4 8.1 15.9")
          n110.append(n113)
          const n114 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n114.setAttribute('d', "m14.5 14.5 5.5 5.5")
          n110.append(n114)
          const n115 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n115.setAttribute('d', "M8.1 8.1 12 12")
          n110.append(n115)
          n109.append(n110)
          return { nodes: [n109], update: () => {
            attr(n109, 'aria-label', f.cutLabel)
            attr(n109, 'title', f.cutLabel)
          } }
        }, undefined)
        n100.append(n108)
        const n116 = document.createComment('if')
        const n116show = toggle(n116, () => {
          const n117 = document.createElement('button')
          n117.setAttribute('type', "button")
          n117.setAttribute('data-slot', "media-upload-button")
          n117.addEventListener('click', () => controller.edit(f.id))
          const n118 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n118.setAttribute('viewBox', "0 0 24 24")
          n118.setAttribute('aria-hidden', "true")
          n118.setAttribute('data-icon', "")
          const n119 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n119.setAttribute('d', "M12 20h9")
          n118.append(n119)
          const n120 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n120.setAttribute('d', "M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z")
          n118.append(n120)
          n117.append(n118)
          return { nodes: [n117], update: () => {
            attr(n117, 'aria-label', f.editLabel)
            attr(n117, 'title', f.editLabel)
          } }
        }, undefined)
        n100.append(n116)
        const n121 = document.createComment('if')
        const n121show = toggle(n121, () => {
          const n122 = document.createElement('button')
          n122.setAttribute('type', "button")
          n122.setAttribute('data-slot', "media-upload-button")
          n122.addEventListener('click', () => controller.sendOne(f.id))
          const n123 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n123.setAttribute('viewBox', "0 0 24 24")
          n123.setAttribute('aria-hidden', "true")
          n123.setAttribute('data-icon', "")
          const n124 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n124.setAttribute('d', "M12 19V6")
          n123.append(n124)
          const n125 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n125.setAttribute('d', "m6.5 11.5 5.5-5.5 5.5 5.5")
          n123.append(n125)
          n122.append(n123)
          return { nodes: [n122], update: () => {
            attr(n122, 'aria-label', f.sendLabel)
            attr(n122, 'title', f.sendLabel)
          } }
        }, undefined)
        n100.append(n121)
        n83.append(n100)
        n82.append(n83)
        const n126 = document.createElement('div')
        n126.setAttribute('data-slot', "media-upload-picture")
        const n127 = document.createComment('if')
        const n127show = toggle(n127, () => {
          const n128 = document.createElement('img')
          n128.setAttribute('alt', "")
          n128.setAttribute('draggable', "false")
          n128.setAttribute('decoding', "async")
          return { nodes: [n128], update: () => {
            attr(n128, 'src', f.poster)
          } }
        }, undefined)
        n126.append(n127)
        const n129 = document.createComment('if')
        const n129show = toggle(n129, () => {
          const n130 = document.createElement('video')
          n130.setAttribute('preload', "metadata")
          n130.setAttribute('tabindex', "-1")
          n130.setAttribute('aria-hidden', "true")
          return { nodes: [n130], update: () => {
            attr(n130, 'data-src', f.filmUrl)
          } }
        }, undefined)
        n126.append(n129)
        const n131 = document.createComment('if')
        const n131show = toggle(n131, () => {
          const n132 = document.createElement('audio')
          n132.setAttribute('preload', "metadata")
          return { nodes: [n132], update: () => {
            attr(n132, 'data-src', f.url)
          } }
        }, undefined)
        n126.append(n131)
        const n133 = document.createComment('if')
        const n133show = toggle(n133, () => {
          const n134 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n134.setAttribute('data-slot', "media-upload-wave")
          n134.setAttribute('viewBox', "0 0 260 40")
          n134.setAttribute('preserveAspectRatio', "none")
          n134.setAttribute('aria-hidden', "true")
          const n135 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n134.append(n135)
          const n136 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n134.append(n136)
          return { nodes: [n134], update: () => {
            attr(n135, 'd', f.shape)
            attr(n136, 'd', f.shape)
          } }
        }, undefined)
        n126.append(n133)
        const n137 = document.createComment('if')
        const n137show = toggle(n137, () => {
          const n138 = document.createElement('pre')
          n138.setAttribute('data-slot', "media-upload-page")
          n138.setAttribute('aria-hidden', "true")
          const n139 = document.createTextNode('')
          n138.append(n139)
          return { nodes: [n138], update: () => {
            n139.data = text(f.text)
          } }
        }, undefined)
        n126.append(n137)
        const n140 = document.createComment('if')
        const n140show = toggle(n140, () => {
          const n141 = document.createElement('span')
          n141.setAttribute('data-slot', "media-upload-paper")
          const n142 = document.createTextNode('')
          n141.append(n142)
          return { nodes: [n141], update: () => {
            n142.data = text(f.kind)
          } }
        }, undefined)
        n126.append(n140)
        const n143 = document.createComment('if')
        const n143show = toggle(n143, () => {
          const n144 = document.createElement('div')
          n144.setAttribute('data-slot', "media-upload-player")
          const n145 = document.createElement('button')
          n145.setAttribute('type', "button")
          n145.setAttribute('data-slot', "media-upload-button")
          n145.setAttribute('data-play', "")
          n145.addEventListener('click', () => controller.play(f.id))
          const n146 = document.createElement('span')
          const n147 = document.createComment('if')
          const n147show = toggle(n147, () => {
            const n148 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
            n148.setAttribute('viewBox', "0 0 24 24")
            n148.setAttribute('aria-hidden', "true")
            n148.setAttribute('data-icon', "")
            const n149 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
            n149.setAttribute('d', "M7 4h3v16H7Z")
            n148.append(n149)
            const n150 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
            n150.setAttribute('d', "M14 4h3v16h-3Z")
            n148.append(n150)
            return { nodes: [n148], update: () => {
            } }
          }, undefined)
          n146.append(n147)
          const n151 = document.createComment('if')
          const n151show = toggle(n151, () => {
            const n152 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
            n152.setAttribute('viewBox', "0 0 24 24")
            n152.setAttribute('aria-hidden', "true")
            n152.setAttribute('data-icon', "")
            const n153 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
            n153.setAttribute('d', "M7 4v16l13-8Z")
            n152.append(n153)
            return { nodes: [n152], update: () => {
            } }
          }, undefined)
          n146.append(n151)
          n145.append(n146)
          n144.append(n145)
          const n154 = document.createElement('input')
          n154.setAttribute('type', "range")
          n154.setAttribute('data-slot', "media-upload-seek")
          n154.setAttribute('min', "0")
          n154.setAttribute('max', "1000")
          n154.setAttribute('step', "1")
          n144.append(n154)
          const n155 = document.createElement('span')
          n155.setAttribute('data-slot', "media-upload-time")
          n155.setAttribute('aria-hidden', "true")
          n144.append(n155)
          const n156 = document.createComment('if')
          const n156show = toggle(n156, () => {
            const n157 = document.createElement('button')
            n157.setAttribute('type', "button")
            n157.setAttribute('data-slot', "media-upload-button")
            n157.addEventListener('click', () => controller.mute(f.id))
            const n158 = document.createElement('span')
            const n159 = document.createComment('if')
            const n159show = toggle(n159, () => {
              const n160 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
              n160.setAttribute('viewBox', "0 0 24 24")
              n160.setAttribute('aria-hidden', "true")
              n160.setAttribute('data-icon', "")
              const n161 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
              n161.setAttribute('d', "M11 5 6 9H3v6h3l5 4Z")
              n160.append(n161)
              const n162 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
              n162.setAttribute('d', "M15.5 8.5a5 5 0 0 1 0 7")
              n160.append(n162)
              const n163 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
              n163.setAttribute('d', "M18.5 5.5a9 9 0 0 1 0 13")
              n160.append(n163)
              return { nodes: [n160], update: () => {
              } }
            }, undefined)
            n158.append(n159)
            const n164 = document.createComment('if')
            const n164show = toggle(n164, () => {
              const n165 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
              n165.setAttribute('viewBox', "0 0 24 24")
              n165.setAttribute('aria-hidden', "true")
              n165.setAttribute('data-icon', "")
              const n166 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
              n166.setAttribute('d', "M11 5 6 9H3v6h3l5 4Z")
              n165.append(n166)
              const n167 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
              n167.setAttribute('d', "m22 9-6 6")
              n165.append(n167)
              const n168 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
              n168.setAttribute('d', "m16 9 6 6")
              n165.append(n168)
              return { nodes: [n165], update: () => {
              } }
            }, undefined)
            n158.append(n164)
            n157.append(n158)
            return { nodes: [n157], update: () => {
              attr(n157, 'aria-label', f.muteLabel)
              attr(n157, 'title', f.muteLabel)
              n159show(Boolean(f.loud))
              n164show(Boolean(!f.loud))
            } }
          }, undefined)
          n144.append(n156)
          return { nodes: [n144], update: () => {
            attr(n145, 'aria-label', f.playLabel)
            attr(n145, 'title', f.playLabel)
            n147show(Boolean(f.playing))
            n151show(Boolean(!f.playing))
            attr(n154, 'aria-label', f.seekLabel)
            attr(n155, 'data-length', f.length)
            n156show(Boolean(f.film))
          } }
        }, undefined)
        n126.append(n143)
        const n169 = document.createComment('if')
        const n169show = toggle(n169, () => {
          const n170 = document.createElement('div')
          n170.setAttribute('data-slot', "media-upload-cut")
          const n171 = document.createElement('div')
          n171.setAttribute('data-slot', "media-upload-track")
          const n172 = document.createElement('i')
          n172.setAttribute('aria-hidden', "true")
          n171.append(n172)
          const n173 = document.createElement('button')
          n173.setAttribute('type', "button")
          n173.setAttribute('data-cut', "a")
          n173.setAttribute('role', "slider")
          n173.setAttribute('aria-valuemin', "0")
          n171.append(n173)
          const n174 = document.createElement('button')
          n174.setAttribute('type', "button")
          n174.setAttribute('data-cut', "b")
          n174.setAttribute('role', "slider")
          n174.setAttribute('aria-valuemin', "0")
          n171.append(n174)
          n170.append(n171)
          const n175 = document.createElement('span')
          const n176 = document.createTextNode('')
          n175.append(n176)
          n170.append(n175)
          const n177 = document.createElement('button')
          n177.setAttribute('type', "button")
          n177.addEventListener('click', () => controller.cancelCut())
          const n178 = document.createTextNode('')
          n177.append(n178)
          n170.append(n177)
          const n179 = document.createElement('button')
          n179.setAttribute('type', "button")
          n179.setAttribute('data-main', "")
          n179.addEventListener('click', () => controller.applyCut())
          const n180 = document.createTextNode('')
          n179.append(n180)
          n170.append(n179)
          return { nodes: [n170], update: () => {
            n170.style.setProperty('--a', text(f.a))
            n170.style.setProperty('--b', text(f.b))
            attr(n173, 'aria-label', state.words.from)
            attr(n173, 'aria-valuenow', f.aNow)
            attr(n173, 'aria-valuemax', f.all)
            attr(n173, 'aria-valuetext', f.trimTime)
            attr(n174, 'aria-label', state.words.to)
            attr(n174, 'aria-valuenow', f.bNow)
            attr(n174, 'aria-valuemax', f.all)
            attr(n174, 'aria-valuetext', f.trimTime)
            n176.data = text(f.trimTime)
            n178.data = text(state.words.cancel)
            n180.data = text(state.words.done)
          } }
        }, undefined)
        n126.append(n169)
        const n181 = document.createComment('if')
        const n181show = toggle(n181, () => {
          const n182 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n182.setAttribute('data-slot', "media-upload-ring")
          n182.setAttribute('viewBox', "0 0 36 36")
          n182.setAttribute('aria-hidden', "true")
          const n183 = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
          n183.setAttribute('cx', "18")
          n183.setAttribute('cy', "18")
          n183.setAttribute('r', "14")
          n182.append(n183)
          const n184 = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
          n184.setAttribute('cx', "18")
          n184.setAttribute('cy', "18")
          n184.setAttribute('r', "14")
          n184.setAttribute('pathLength', "1")
          n182.append(n184)
          return { nodes: [n182], update: () => {
          } }
        }, undefined)
        n126.append(n181)
        const n185 = document.createComment('if')
        const n185show = toggle(n185, () => {
          const n186 = document.createElement('i')
          n186.setAttribute('data-slot', "media-upload-tick")
          n186.setAttribute('aria-hidden', "true")
          const n187 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          n187.setAttribute('viewBox', "0 0 24 24")
          n187.setAttribute('aria-hidden', "true")
          n187.setAttribute('data-icon', "")
          const n188 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          n188.setAttribute('d', "m5 12.5 4.5 4.5L19 7.5")
          n187.append(n188)
          n186.append(n187)
          return { nodes: [n186], update: () => {
          } }
        }, undefined)
        n126.append(n185)
        n82.append(n126)
        n81.append(n82)
        const update = (next: any) => {
          f = next
          attr(n81, 'data-id', f.id)
          attr(n81, 'data-held', f.held ? '' : undefined)
          attr(n82, 'aria-label', f.said)
          attr(n82, 'data-status', f.status)
          attr(n82, 'data-movable', f.movable ? '' : undefined)
          attr(n82, 'data-tinted', f.tinted ? '' : undefined)
          n82.style.setProperty('--p', text(f.p))
          n82.style.setProperty('--tint', text(f.tint))
          n84show(Boolean(f.canRemove))
          n90show(Boolean(f.naming))
          n92show(Boolean(!f.naming && f.canName))
          n95show(Boolean(!f.naming && !f.canName))
          n99.data = text(f.note)
          n101show(Boolean(f.canRetry))
          n108show(Boolean(f.canCut))
          n116show(Boolean(f.canEdit))
          n121show(Boolean(f.canSend))
          attr(n126, 'data-natural', f.natural ? '' : undefined)
          attr(n126, 'data-fixed', f.fixed ? '' : undefined)
          n126.style.setProperty('--ratio', text(f.ratio))
          n126.style.setProperty('--tall', text(f.tall))
          n127show(Boolean(f.photo))
          n129show(Boolean(f.film))
          n131show(Boolean(f.sound))
          n133show(Boolean(f.sound))
          n137show(Boolean(f.page))
          n140show(Boolean(f.paper))
          n143show(Boolean(f.plays))
          n169show(Boolean(f.trim))
          n181show(Boolean(f.busy))
          n185show(Boolean(f.status === 'done'))
        }
        update(f)
        return { node: n81, update }
      })
      n79.append(n80)
      return { nodes: [n79], update: () => {
        n80list(state.files)
      } }
    }, undefined)
    n0.append(n78)
    const n189 = document.createComment('if')
    const n189show = toggle(n189, () => {
      const n190 = document.createElement('div')
      n190.setAttribute('data-slot', "media-upload-foot")
      const n191 = document.createComment('if')
      const n191show = toggle(n191, () => {
        const n192 = document.createElement('span')
        n192.setAttribute('data-slot', "media-upload-undo")
        const n193 = document.createElement('span')
        const n194 = document.createTextNode('')
        n193.append(n194)
        n192.append(n193)
        const n195 = document.createElement('button')
        n195.setAttribute('type', "button")
        n195.addEventListener('click', () => controller.undo())
        const n196 = document.createTextNode('')
        n195.append(n196)
        n192.append(n195)
        return { nodes: [n192], update: () => {
          n194.data = text(state.undo)
          n196.data = text(state.words.undo)
        } }
      }, undefined)
      n190.append(n191)
      const n197 = document.createComment('if')
      const n197show = toggle(n197, () => {
        const n198 = document.createElement('button')
        n198.setAttribute('type', "button")
        n198.setAttribute('data-slot', "button")
        n198.setAttribute('data-variant', "solid")
        n198.addEventListener('click', () => controller.start())
        const n199 = document.createTextNode('')
        n198.append(n199)
        return { nodes: [n198], update: () => {
          n199.data = text(state.start)
        } }
      }, undefined)
      n190.append(n197)
      return { nodes: [n190], update: () => {
        n191show(Boolean(state.undo))
        n197show(Boolean(state.start))
      } }
    }, undefined)
    n0.append(n189)
    const n200 = document.createElement('span')
    n200.setAttribute('data-slot', "sr-only")
    n200.setAttribute('role', "status")
    const n201 = document.createTextNode('')
    n200.append(n201)
    n0.append(n200)
    const n202 = document.createComment('if')
    const n202show = toggle(n202, () => {
      const n203 = document.createElement('div')
      n203.setAttribute('data-slot', "media-upload-capture")
      n203.setAttribute('data-us', "")
      n203.setAttribute('role', "dialog")
      n203.setAttribute('aria-modal', "true")
      const n204 = document.createElement('div')
      n204.setAttribute('data-slot', "media-upload-booth")
      const n205 = document.createComment('if')
      const n205show = toggle(n205, () => {
        const n206 = document.createElement('video')
        n206.setAttribute('data-slot', "media-upload-live")
        n206.setAttribute('aria-hidden', "true")
        return { nodes: [n206], update: () => {
        } }
      }, undefined)
      n204.append(n205)
      const n207 = document.createComment('if')
      const n207show = toggle(n207, () => {
        const n208 = document.createElement('canvas')
        n208.setAttribute('data-slot', "media-upload-levels")
        n208.setAttribute('aria-hidden', "true")
        return { nodes: [n208], update: () => {
        } }
      }, undefined)
      n204.append(n207)
      const n209 = document.createComment('if')
      const n209show = toggle(n209, () => {
        const n210 = document.createElement('p')
        n210.setAttribute('role', "alert")
        const n211 = document.createTextNode('')
        n210.append(n211)
        return { nodes: [n210], update: () => {
          n211.data = text(state.camError)
        } }
      }, undefined)
      n204.append(n209)
      const n212 = document.createComment('if')
      const n212show = toggle(n212, () => {
        const n213 = document.createElement('span')
        n213.setAttribute('data-slot', "media-upload-clock")
        const n214 = document.createElement('i')
        n214.setAttribute('aria-hidden', "true")
        n213.append(n214)
        const n215 = document.createTextNode('')
        n213.append(n215)
        return { nodes: [n213], update: () => {
          n215.data = text(state.camTime)
        } }
      }, undefined)
      n204.append(n212)
      const n216 = document.createElement('div')
      n216.setAttribute('data-slot', "media-upload-desk")
      const n217 = document.createElement('button')
      n217.setAttribute('type', "button")
      n217.setAttribute('data-slot', "media-upload-button")
      n217.addEventListener('click', () => controller.closeCapture())
      const n218 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n218.setAttribute('viewBox', "0 0 24 24")
      n218.setAttribute('aria-hidden', "true")
      n218.setAttribute('data-icon', "")
      const n219 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n219.setAttribute('d', "M18 6 6 18")
      n218.append(n219)
      const n220 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n220.setAttribute('d', "m6 6 12 12")
      n218.append(n220)
      n217.append(n218)
      n216.append(n217)
      const n221 = document.createElement('button')
      n221.setAttribute('type', "button")
      n221.setAttribute('data-slot', "media-upload-shutter")
      n221.addEventListener('click', () => controller.shutter())
      const n222 = document.createElement('i')
      n221.append(n222)
      n216.append(n221)
      const n223 = document.createComment('if')
      const n223show = toggle(n223, () => {
        const n224 = document.createElement('button')
        n224.setAttribute('type', "button")
        n224.setAttribute('data-slot', "media-upload-button")
        n224.addEventListener('click', () => controller.flipCamera())
        const n225 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        n225.setAttribute('viewBox', "0 0 24 24")
        n225.setAttribute('aria-hidden', "true")
        n225.setAttribute('data-icon', "")
        const n226 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n226.setAttribute('d', "M3 12a9 9 0 0 1 15-6.7L21 8")
        n225.append(n226)
        const n227 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n227.setAttribute('d', "M21 3v5h-5")
        n225.append(n227)
        const n228 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n228.setAttribute('d', "M21 12a9 9 0 0 1-15 6.7L3 16")
        n225.append(n228)
        const n229 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n229.setAttribute('d', "M3 21v-5h5")
        n225.append(n229)
        n224.append(n225)
        return { nodes: [n224], update: () => {
          attr(n224, 'aria-label', state.words.flip)
          attr(n224, 'title', state.words.flip)
        } }
      }, undefined)
      n216.append(n223)
      const n230 = document.createComment('if')
      const n230show = toggle(n230, () => {
        const n231 = document.createElement('span')
        return { nodes: [n231], update: () => {
        } }
      }, undefined)
      n216.append(n230)
      n204.append(n216)
      const n232 = document.createComment('if')
      const n232show = toggle(n232, () => {
        const n233 = document.createElement('ui-segmented-control')
        n233.setAttribute('data-part', "media-upload-modes")
        n233.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.captureMode($value) })
        const n234 = document.createElement('ui-segmented-control-indicator')
        n233.append(n234)
        const n235 = document.createElement('ui-segmented-control-item')
        n235.setAttribute('value', "photo")
        const n236 = document.createTextNode('')
        n235.append(n236)
        n233.append(n235)
        const n237 = document.createElement('ui-segmented-control-item')
        n237.setAttribute('value', "film")
        const n238 = document.createTextNode('')
        n237.append(n238)
        n233.append(n237)
        return { nodes: [n233], update: () => {
          attr(n233, 'aria-label', state.camLabel)
          n236.data = text(state.words.photo)
          n238.data = text(state.words.film)
          if ('value' in n233) { const n233$value = state.camMode; queueMicrotask(() => { if ((n233 as any).value !== n233$value) (n233 as any).value = n233$value }) } else attr(n233, 'value', state.camMode)
        } }
      }, undefined)
      n204.append(n232)
      n203.append(n204)
      return { nodes: [n203], update: () => {
        attr(n203, 'aria-label', state.camLabel)
        attr(n203, 'data-kind', state.cam)
        attr(n203, 'data-recording', state.camOn ? '' : undefined)
        n205show(Boolean(state.cam !== 'voice'))
        n207show(Boolean(state.cam === 'voice'))
        n209show(Boolean(state.camError))
        n212show(Boolean(state.camOn))
        attr(n217, 'aria-label', state.words.close)
        attr(n217, 'title', state.words.close)
        attr(n221, 'aria-label', state.camOn ? state.words.done : state.camFilm ? state.words.record : state.words.shoot)
        attr(n221, 'data-film', state.camFilm || state.cam !== 'camera' ? '' : undefined)
        n221.toggleAttribute('disabled', Boolean(!state.camLive))
        n223show(Boolean(state.camMany))
        n230show(Boolean(!state.camMany))
        n232show(Boolean(state.camChoose))
      } }
    }, undefined)
    n0.append(n202)
    const n239 = document.createComment('if')
    const n239show = toggle(n239, () => {
      const n240 = document.createElement('div')
      n240.setAttribute('data-slot', "media-upload-editor")
      n240.setAttribute('data-us', "")
      n240.setAttribute('role', "dialog")
      n240.setAttribute('aria-modal', "true")
      const n241 = document.createElement('us-photo-editor') as any
      n241.addEventListener('save', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.edited($event) })
      n241.addEventListener('dismiss', () => { controller.closeEditor() })
      n240.append(n241)
      return { nodes: [n240], update: () => {
        attr(n240, 'aria-label', state.editLabel)
        if (n241.image !== (state.editUrl)) n241.image = state.editUrl
        if (n241.alt !== (state.editName)) n241.alt = state.editName
        if (n241.closable !== (true)) n241.closable = true
        if (n241.maxSize !== (state.editSize)) n241.maxSize = state.editSize
        if (n241.type !== (state.editType)) n241.type = state.editType
        if (n241.words !== (state.editorWords)) n241.words = state.editorWords
      } }
    }, undefined)
    n0.append(n239)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.prompt)
      attr(n0, 'data-layout', state.layout)
      attr(n0, 'data-fit', state.fit)
      attr(n0, 'data-parallax', state.parallax ? '' : undefined)
      attr(n0, 'data-over', state.over ? '' : undefined)
      attr(n0, 'data-near', state.near ? '' : undefined)
      attr(n0, 'data-some', state.some ? '' : undefined)
      attr(n0, 'data-one', state.many ? undefined : '')
      attr(n0, 'data-disabled', state.disabled ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--parallax', text(state.parallaxHalf))
      n0.style.setProperty('--parallax-by', text(state.parallaxBy))
      attr(n1, 'accept', state.accept || undefined)
      n1.toggleAttribute('multiple', Boolean(state.many))
      n1.toggleAttribute('disabled', Boolean(state.disabled))
      n2show(Boolean(state.field))
      n4show(Boolean(state.textField))
      n6show(Boolean(!state.full))
      n68show(Boolean(state.problem))
      n71show(Boolean(state.totalOn))
      n78show(Boolean(state.some))
      n189show(Boolean(state.undo || state.start))
      n201.data = text(state.said)
      n202show(Boolean(state.cam))
      n239show(Boolean(state.editing))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'media-upload', controller: controller, agent: {'actions':{'start':'Send the files that are waiting.','pause':'Stop the uploads, or let them go on.','remove':'Take a file out: pass its id.','undo':'Bring back the file that was just taken out.','retry':'Try a file that failed again: pass its id.','edit':'Open a photo in the editor: pass its id.','play':'Play or pause a film or a sound: pass its id.'}} })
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
