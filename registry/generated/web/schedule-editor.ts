// Generated from registry/schedule-editor/schedule-editor.spec.mjs: edit the spec, then run `pnpm generate`.
// Pick when something repeats in plain choices, read it back as a sentence, and get the cron rule. Shows the next runs too.
// <us-schedule-editor>: set `value`, `label`, `runs`, `from` as properties, listen for "valuechange" (the event's detail).
import { createScheduleEditor } from '@uispace/core/schedule-editor'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/segmented-control'

export class ScheduleEditorElement extends HTMLElement {

  #controller = createScheduleEditor({
    value: undefined,
    label: undefined,
    runs: undefined,
    from: undefined,
    onValueChange: (detail) => this.dispatchEvent(new CustomEvent('valuechange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #value?: string
  get value(): string | undefined { return this.#value }
  set value(value: string | undefined) {
    this.#value = value
    this.#controller.setValue(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
  }

  #runs?: number
  get runs(): number | undefined { return this.#runs }
  set runs(value: number | undefined) {
    this.#runs = value
    this.#controller.setRuns(value)
  }

  #from?: string
  get from(): string | undefined { return this.#from }
  set from(value: string | undefined) {
    this.#from = value
    this.#controller.setFrom(value)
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
    n0.setAttribute('data-slot', "schedule-editor")
    n0.setAttribute('role', "group")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "schedule-editor-row")
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "schedule-editor-label")
    const n3 = document.createTextNode("Every")
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('ui-segmented-control')
    n4.setAttribute('data-part', "schedule-editor-every")
    n4.setAttribute('aria-label', "Repeat every")
    n4.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.repeat($value) })
    const n5 = document.createElement('ui-segmented-control-indicator')
    n4.append(n5)
    const n6 = document.createComment('each')
    const n6list = keyed(n6, (x: any) => x.id, (x: any) => {
      const n7 = document.createElement('ui-segmented-control-item')
      const n8 = document.createTextNode('')
      n7.append(n8)
      const update = (next: any) => {
        x = next
        n8.data = text(x.label)
        if ('value' in n7) { const n7$value = x.id; queueMicrotask(() => { if ((n7 as any).value !== n7$value) (n7 as any).value = n7$value }) } else attr(n7, 'value', x.id)
      }
      update(x)
      return { node: n7, update }
    })
    n4.append(n6)
    n1.append(n4)
    n0.append(n1)
    const n9 = document.createComment('if')
    const n9show = toggle(n9, () => {
      const n10 = document.createElement('div')
      n10.setAttribute('data-slot', "schedule-editor-row")
      const n11 = document.createElement('span')
      n11.setAttribute('data-slot', "schedule-editor-label")
      const n12 = document.createTextNode("On")
      n11.append(n12)
      n10.append(n11)
      const n13 = document.createElement('div')
      n13.setAttribute('data-slot', "schedule-editor-days")
      n13.setAttribute('role', "group")
      n13.setAttribute('aria-label', "Days")
      const n14 = document.createComment('each')
      const n14list = keyed(n14, (d: any) => d.id, (d: any) => {
        const n15 = document.createElement('button')
        n15.setAttribute('type', "button")
        n15.setAttribute('data-slot', "schedule-editor-day")
        n15.addEventListener('click', () => controller.day(d.id))
        const n16 = document.createTextNode('')
        n15.append(n16)
        const update = (next: any) => {
          d = next
          attr(n15, 'aria-label', d.name)
          attr(n15, 'aria-pressed', d.on ? 'true' : 'false')
          n16.data = text(d.short)
        }
        update(d)
        return { node: n15, update }
      })
      n13.append(n14)
      n10.append(n13)
      return { nodes: [n10], update: () => {
        n14list(state.days)
      } }
    }, undefined)
    n0.append(n9)
    const n17 = document.createComment('if')
    const n17show = toggle(n17, () => {
      const n18 = document.createElement('div')
      n18.setAttribute('data-slot', "schedule-editor-row")
      const n19 = document.createElement('span')
      n19.setAttribute('data-slot', "schedule-editor-label")
      const n20 = document.createTextNode("On day")
      n19.append(n20)
      n18.append(n19)
      const n21 = document.createElement('input')
      n21.setAttribute('data-slot', "schedule-editor-field")
      n21.setAttribute('data-field', "date")
      n21.setAttribute('type', "number")
      n21.setAttribute('min', "1")
      n21.setAttribute('max', "31")
      n21.setAttribute('aria-label', "Day of the month")
      n18.append(n21)
      const n22 = document.createComment('if')
      const n22show = toggle(n22, () => {
        const n23 = document.createElement('small')
        const n24 = document.createTextNode("Shorter months are skipped.")
        n23.append(n24)
        return { nodes: [n23], update: () => {
        } }
      }, undefined)
      n18.append(n22)
      return { nodes: [n18], update: () => {
        n22show(Boolean(state.late))
      } }
    }, undefined)
    n0.append(n17)
    const n25 = document.createComment('if')
    const n25show = toggle(n25, () => {
      const n26 = document.createElement('div')
      n26.setAttribute('data-slot', "schedule-editor-row")
      const n27 = document.createElement('span')
      n27.setAttribute('data-slot', "schedule-editor-label")
      const n28 = document.createTextNode("At")
      n27.append(n28)
      n26.append(n27)
      const n29 = document.createElement('input')
      n29.setAttribute('data-slot', "schedule-editor-field")
      n29.setAttribute('data-field', "time")
      n29.setAttribute('type', "time")
      n29.setAttribute('aria-label', "Time")
      n26.append(n29)
      return { nodes: [n26], update: () => {
      } }
    }, undefined)
    n0.append(n25)
    const n30 = document.createComment('if')
    const n30show = toggle(n30, () => {
      const n31 = document.createElement('div')
      n31.setAttribute('data-slot', "schedule-editor-row")
      const n32 = document.createElement('span')
      n32.setAttribute('data-slot', "schedule-editor-label")
      const n33 = document.createTextNode("At")
      n32.append(n33)
      n31.append(n32)
      const n34 = document.createElement('input')
      n34.setAttribute('data-slot', "schedule-editor-field")
      n34.setAttribute('data-field', "minute")
      n34.setAttribute('type', "number")
      n34.setAttribute('min', "0")
      n34.setAttribute('max', "59")
      n34.setAttribute('aria-label', "Minutes past the hour")
      n31.append(n34)
      const n35 = document.createElement('small')
      const n36 = document.createTextNode("minutes past the hour")
      n35.append(n36)
      n31.append(n35)
      return { nodes: [n31], update: () => {
      } }
    }, undefined)
    n0.append(n30)
    const n37 = document.createElement('footer')
    n37.setAttribute('data-slot', "schedule-editor-foot")
    const n38 = document.createElement('p')
    n38.setAttribute('data-slot', "schedule-editor-text")
    n38.setAttribute('aria-live', "polite")
    const n39 = document.createTextNode('')
    n38.append(n39)
    n37.append(n38)
    const n40 = document.createElement('code')
    n40.setAttribute('data-slot', "schedule-editor-rule")
    const n41 = document.createTextNode('')
    n40.append(n41)
    n37.append(n40)
    const n42 = document.createElement('ol')
    n42.setAttribute('data-slot', "schedule-editor-runs")
    n42.setAttribute('aria-label', "Next runs")
    const n43 = document.createComment('each')
    const n43list = keyed(n43, (r: any) => r.id, (r: any) => {
      const n44 = document.createElement('li')
      const n45 = document.createElement('span')
      const n46 = document.createTextNode('')
      n45.append(n46)
      n44.append(n45)
      const n47 = document.createElement('b')
      const n48 = document.createTextNode('')
      n47.append(n48)
      n44.append(n47)
      const update = (next: any) => {
        r = next
        n44.style.setProperty('--i', text(r.i))
        n46.data = text(r.day)
        n48.data = text(r.time)
      }
      update(r)
      return { node: n44, update }
    })
    n42.append(n43)
    n37.append(n42)
    n0.append(n37)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
      attr(n0, 'class', (this.className || undefined))
      n6list(state.choices)
      if ('value' in n4) { const n4$value = state.every; queueMicrotask(() => { if ((n4 as any).value !== n4$value) (n4 as any).value = n4$value }) } else attr(n4, 'value', state.every)
      n9show(Boolean(state.showDays))
      n17show(Boolean(state.showDate))
      n25show(Boolean(state.showTime))
      n30show(Boolean(state.showMinute))
      n39.data = text(state.text)
      n41.data = text(state.rule)
      n43list(state.runs)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'schedule-editor', controller: controller, agent: {'actions':{'repeat':'How often it runs: pass \'hour\', \'day\', \'week\' or \'month\'.','day':'Add or drop a weekday: pass 0 (Sunday) to 6 (Saturday).','at':'The time of day: pass \'HH:MM\'.','minutePast':'For hourly runs, the minute past the hour: pass 0 to 59.','onDate':'For monthly runs, the day of the month: pass 1 to 31.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineScheduleEditor(tag = 'us-schedule-editor') {
  if (!customElements.get(tag)) customElements.define(tag, ScheduleEditorElement)
}
