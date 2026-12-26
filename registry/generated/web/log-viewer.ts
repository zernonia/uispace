// Generated from registry/log-viewer/log-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// A log viewer that follows new lines as they stream in until you scroll up, filtered by level and search with the matches marked.
// <us-log-viewer>: set `lines`, `heading` as properties, listen for  (the event's detail).
import { createLogViewer, type LogLine } from '@uispace/core/log-viewer'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class LogViewerElement extends HTMLElement {

  #controller = createLogViewer({
    lines: [] as LogLine[],
    heading: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #lines: LogLine[] = [] as LogLine[]
  get lines(): LogLine[] { return this.#lines }
  set lines(value: LogLine[]) {
    this.#lines = value
    this.#controller.setLines(value)
  }

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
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
    n0.setAttribute('data-slot', "log-viewer")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "log-viewer-head")
    const n2 = document.createElement('b')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('div')
    n4.setAttribute('data-slot', "log-viewer-levels")
    n4.setAttribute('role', "group")
    n4.setAttribute('aria-label', "Level")
    const n5 = document.createComment('each')
    const n5list = keyed(n5, (v: any) => v.id, (v: any) => {
      const n6 = document.createElement('button')
      n6.setAttribute('type', "button")
      n6.addEventListener('click', () => controller.filter(v.id))
      const n7 = document.createTextNode('')
      n6.append(n7)
      const update = (next: any) => {
        v = next
        attr(n6, 'data-level', v.id)
        attr(n6, 'aria-pressed', v.on ? 'true' : 'false')
        n7.data = text(v.label)
      }
      update(v)
      return { node: n6, update }
    })
    n4.append(n5)
    n1.append(n4)
    const n8 = document.createElement('input')
    n8.setAttribute('type', "search")
    n8.setAttribute('data-slot', "log-viewer-search")
    n8.setAttribute('placeholder', "Search logs")
    n8.setAttribute('aria-label', "Search logs")
    n1.append(n8)
    n0.append(n1)
    const n9 = document.createElement('ol')
    n9.setAttribute('data-slot', "log-viewer-lines")
    n9.setAttribute('tabindex', "0")
    n9.setAttribute('aria-live', "polite")
    const n10 = document.createComment('each')
    const n10list = keyed(n10, (ln: any) => ln.id, (ln: any) => {
      const n11 = document.createElement('li')
      n11.setAttribute('data-slot', "log-viewer-line")
      const n12 = document.createElement('time')
      const n13 = document.createTextNode('')
      n12.append(n13)
      n11.append(n12)
      const n14 = document.createElement('span')
      n14.setAttribute('data-slot', "log-viewer-level")
      const n15 = document.createTextNode('')
      n14.append(n15)
      n11.append(n14)
      const n16 = document.createElement('span')
      const n17 = document.createTextNode('')
      n16.append(n17)
      const n18 = document.createElement('mark')
      const n19 = document.createTextNode('')
      n18.append(n19)
      n16.append(n18)
      const n20 = document.createTextNode('')
      n16.append(n20)
      n11.append(n16)
      const update = (next: any) => {
        ln = next
        attr(n11, 'data-level', ln.level)
        n13.data = text(ln.time)
        n15.data = text(ln.level)
        n17.data = text(ln.before)
        n19.data = text(ln.hit)
        n20.data = text(ln.after)
      }
      update(ln)
      return { node: n11, update }
    })
    n9.append(n10)
    n0.append(n9)
    const n21 = document.createComment('if')
    const n21show = toggle(n21, () => {
      const n22 = document.createElement('p')
      n22.setAttribute('data-slot', "log-viewer-empty")
      const n23 = document.createTextNode("No lines match.")
      n22.append(n23)
      return { nodes: [n22], update: () => {
      } }
    }, undefined)
    n0.append(n21)
    const n24 = document.createComment('if')
    const n24show = toggle(n24, () => {
      const n25 = document.createElement('button')
      n25.setAttribute('type', "button")
      n25.setAttribute('data-slot', "log-viewer-resume")
      n25.addEventListener('click', () => controller.resume())
      const n26 = document.createTextNode("↓ Follow new lines")
      n25.append(n26)
      return { nodes: [n25], update: () => {
      } }
    }, undefined)
    n0.append(n24)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.heading)
      n5list(state.levels)
      n10list(state.lines)
      n21show(Boolean(state.none))
      n24show(Boolean(state.paused))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'log-viewer', controller: controller, agent: {'actions':{'filter':'Show one level: pass \'all\', \'info\', \'warn\' or \'error\'.','search':'Filter the lines: pass the search text.','resume':'Follow new lines again after scrolling up.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineLogViewer(tag = 'us-log-viewer') {
  if (!customElements.get(tag)) customElements.define(tag, LogViewerElement)
}
