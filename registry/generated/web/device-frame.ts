// Generated from registry/device-frame/device-frame.spec.mjs: edit the spec, then run `pnpm generate`.
// An iPhone, an Android phone or a browser window around whatever you put inside, for screenshots and live demos.
// <us-device-frame>: set `device`, `url` as properties, listen for  (the event's detail); children fill the content.
import { createDeviceFrame, type Device } from '@uispace/core/device-frame'
import { attr, slotted, text, toggle } from '@uispace/web/render'

export class DeviceFrameElement extends HTMLElement {

  #given?: Node[]
  #controller = createDeviceFrame({
    device: undefined,
    url: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #device?: Device
  get device(): Device | undefined { return this.#device }
  set device(value: Device | undefined) {
    this.#device = value
    this.#controller.setDevice(value)
  }

  #url?: string
  get url(): string | undefined { return this.#url }
  set url(value: string | undefined) {
    this.#url = value
    this.#controller.setUrl(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "device-frame")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('div')
      n2.setAttribute('data-slot', "device-frame-bar")
      const n3 = document.createElement('span')
      n3.setAttribute('data-slot', "device-frame-dots")
      n3.setAttribute('aria-hidden', "true")
      n2.append(n3)
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "device-frame-url")
      const n5 = document.createTextNode('')
      n4.append(n5)
      n2.append(n4)
      return { nodes: [n2], update: () => {
        n5.data = text(state.url)
      } }
    }, () => {
      const n6 = document.createElement('span')
      n6.setAttribute('data-slot', "device-frame-notch")
      n6.setAttribute('aria-hidden', "true")
      return { nodes: [n6], update: () => {
      } }
    })
    n0.append(n1)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "device-frame-screen")
    const n8 = document.createElement('span')
    n8.style.display = 'contents'
    const n8given = slotted(given, 'default')
    const n8render = n8given.length ? () => n8given : undefined
    if (!n8render) (() => {

      n8.append()
      return () => {
      }
    })()
    if (n8render) n8.append(...[n8render()].flat())
    n7.append(n8)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-device', state.device)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.device === 'browser'))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'device-frame', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDeviceFrame(tag = 'us-device-frame') {
  if (!customElements.get(tag)) customElements.define(tag, DeviceFrameElement)
}
