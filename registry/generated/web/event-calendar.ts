// Generated from registry/event-calendar/event-calendar.spec.mjs: edit the spec, then run `pnpm generate`.
// A month, a week or a day of events. Drag one to move it, pull its edge to stretch it, draw on the empty hours to add one, or do it all from the keyboard.
// <us-event-calendar>: set `items`, `period`, `date`, `now`, `from`, `to`, `step`, `weekStart` as properties, listen for "itemschange", "pick", "periodchange" (the event's detail).
import { createEventCalendar, type CalendarItem, type CalendarView } from '@uispace/core/event-calendar'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/segmented-control'

export class EventCalendarElement extends HTMLElement {

  #controller = createEventCalendar({
    items: [] as CalendarItem[],
    period: undefined,
    date: undefined,
    now: undefined,
    from: undefined,
    to: undefined,
    step: undefined,
    weekStart: undefined,
    onItemsChange: (detail) => this.dispatchEvent(new CustomEvent('itemschange', { detail })),
    onPick: (detail) => this.dispatchEvent(new CustomEvent('pick', { detail })),
    onPeriodChange: (detail) => this.dispatchEvent(new CustomEvent('periodchange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: CalendarItem[] = [] as CalendarItem[]
  get items(): CalendarItem[] { return this.#items }
  set items(value: CalendarItem[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #period?: CalendarView
  get period(): CalendarView | undefined { return this.#period }
  set period(value: CalendarView | undefined) {
    this.#period = value
    this.#controller.setPeriod(value)
  }

  #date?: string
  get date(): string | undefined { return this.#date }
  set date(value: string | undefined) {
    this.#date = value
    this.#controller.setDate(value)
  }

  #now?: string
  get now(): string | undefined { return this.#now }
  set now(value: string | undefined) {
    this.#now = value
    this.#controller.setNow(value)
  }

  #from?: number
  get from(): number | undefined { return this.#from }
  set from(value: number | undefined) {
    this.#from = value
    this.#controller.setFrom(value)
  }

  #to?: number
  get to(): number | undefined { return this.#to }
  set to(value: number | undefined) {
    this.#to = value
    this.#controller.setTo(value)
  }

  #step?: number
  get step(): number | undefined { return this.#step }
  set step(value: number | undefined) {
    this.#step = value
    this.#controller.setStep(value)
  }

  #weekStart?: number
  get weekStart(): number | undefined { return this.#weekStart }
  set weekStart(value: number | undefined) {
    this.#weekStart = value
    this.#controller.setWeekStart(value)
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
    n0.setAttribute('data-slot', "event-calendar")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "event-calendar-bar")
    const n2 = document.createElement('h3')
    n2.setAttribute('data-slot', "event-calendar-title")
    n2.setAttribute('aria-live', "polite")
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('div')
    n4.setAttribute('data-slot', "event-calendar-nav")
    const n5 = document.createElement('button')
    n5.setAttribute('type', "button")
    n5.setAttribute('data-slot', "event-calendar-step")
    n5.addEventListener('click', () => controller.go(-1))
    const n6 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n6.setAttribute('viewBox', "0 0 16 16")
    n6.setAttribute('aria-hidden', "true")
    const n7 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n7.setAttribute('d', "M10 3.5 5.5 8l4.5 4.5")
    n6.append(n7)
    n5.append(n6)
    n4.append(n5)
    const n8 = document.createElement('button')
    n8.setAttribute('type', "button")
    n8.setAttribute('data-slot', "event-calendar-today")
    n8.addEventListener('click', () => controller.go(0))
    const n9 = document.createTextNode("Today")
    n8.append(n9)
    n4.append(n8)
    const n10 = document.createElement('button')
    n10.setAttribute('type', "button")
    n10.setAttribute('data-slot', "event-calendar-step")
    n10.addEventListener('click', () => controller.go(1))
    const n11 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n11.setAttribute('viewBox', "0 0 16 16")
    n11.setAttribute('aria-hidden', "true")
    const n12 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n12.setAttribute('d', "m6 3.5 4.5 4.5L6 12.5")
    n11.append(n12)
    n10.append(n11)
    n4.append(n10)
    n1.append(n4)
    const n13 = document.createElement('ui-segmented-control')
    n13.setAttribute('data-part', "event-calendar-views")
    n13.setAttribute('aria-label', "View")
    n13.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.show($value) })
    const n14 = document.createElement('ui-segmented-control-indicator')
    n13.append(n14)
    const n15 = document.createComment('each')
    const n15list = keyed(n15, (v: any) => v.id, (v: any) => {
      const n16 = document.createElement('ui-segmented-control-item')
      const n17 = document.createTextNode('')
      n16.append(n17)
      const update = (next: any) => {
        v = next
        n17.data = text(v.label)
        if ('value' in n16) { const n16$value = v.id; queueMicrotask(() => { if ((n16 as any).value !== n16$value) (n16 as any).value = n16$value }) } else attr(n16, 'value', v.id)
      }
      update(v)
      return { node: n16, update }
    })
    n13.append(n15)
    n1.append(n13)
    n0.append(n1)
    const n18 = document.createElement('div')
    n18.setAttribute('data-slot', "event-calendar-heads")
    const n19 = document.createComment('each')
    const n19list = keyed(n19, (h: any) => h.id, (h: any) => {
      const n20 = document.createElement('div')
      n20.setAttribute('data-slot', "event-calendar-head")
      const n21 = document.createElement('span')
      const n22 = document.createTextNode('')
      n21.append(n22)
      n20.append(n21)
      const n23 = document.createComment('if')
      const n23show = toggle(n23, () => {
        const n24 = document.createElement('button')
        n24.setAttribute('type', "button")
        n24.setAttribute('data-slot', "event-calendar-num")
        n24.addEventListener('click', () => controller.openDay(h.id))
        const n25 = document.createTextNode('')
        n24.append(n25)
        return { nodes: [n24], update: () => {
          attr(n24, 'aria-label', 'Open ' + h.aria)
          n25.data = text(h.num)
        } }
      }, undefined)
      n20.append(n23)
      const update = (next: any) => {
        h = next
        attr(n20, 'data-today', h.today ? '' : undefined)
        n22.data = text(h.name)
        n23show(Boolean(h.num))
      }
      update(h)
      return { node: n20, update }
    })
    n18.append(n19)
    n0.append(n18)
    const n26 = document.createComment('if')
    const n26show = toggle(n26, () => {
      const n27 = document.createElement('div')
      n27.setAttribute('data-slot', "event-calendar-strip")
      const n28 = document.createElement('span')
      n28.setAttribute('data-slot', "event-calendar-strip-label")
      const n29 = document.createTextNode("All day")
      n28.append(n29)
      n27.append(n28)
      const n30 = document.createElement('div')
      n30.setAttribute('data-slot', "event-calendar-strip-lane")
      const n31 = document.createComment('each')
      const n31list = keyed(n31, (s: any) => s.key, (s: any) => {
        const n32 = document.createElement('button')
        n32.setAttribute('type', "button")
        n32.setAttribute('data-slot', "event-calendar-whole")
        n32.addEventListener('click', () => controller.pick(s.id))
        const n33 = document.createTextNode('')
        n32.append(n33)
        const update = (next: any) => {
          s = next
          attr(n32, 'aria-label', s.aria)
          attr(n32, 'data-picked', s.picked ? '' : undefined)
          n32.style.setProperty('--c', text(s.color))
          n32.style.setProperty('--x', text(s.x))
          n32.style.setProperty('--w', text(s.w))
          n32.style.setProperty('--row', text(s.row))
          n33.data = text(s.title)
        }
        update(s)
        return { node: n32, update }
      })
      n30.append(n31)
      n27.append(n30)
      return { nodes: [n27], update: () => {
        n27.style.setProperty('--rows', text(state.stripRows))
        n31list(state.strips)
      } }
    }, undefined)
    n0.append(n26)
    const n34 = document.createElement('div')
    n34.setAttribute('data-slot', "event-calendar-body")
    const n35 = document.createComment('if')
    const n35show = toggle(n35, () => {
      const n36 = document.createElement('div')
      n36.setAttribute('data-slot', "event-calendar-hours")
      n36.setAttribute('aria-hidden', "true")
      const n37 = document.createComment('each')
      const n37list = keyed(n37, (t: any) => t.id, (t: any) => {
        const n38 = document.createElement('span')
        const n39 = document.createTextNode('')
        n38.append(n39)
        const update = (next: any) => {
          t = next
          n39.data = text(t.label)
        }
        update(t)
        return { node: n38, update }
      })
      n36.append(n37)
      return { nodes: [n36], update: () => {
        n37list(state.hours)
      } }
    }, undefined)
    n34.append(n35)
    const n40 = document.createElement('div')
    n40.setAttribute('data-slot', "event-calendar-sheet")
    const n41 = document.createElement('div')
    n41.setAttribute('data-slot', "event-calendar-cells")
    const n42 = document.createComment('each')
    const n42list = keyed(n42, (d: any) => d.id, (d: any) => {
      const n43 = document.createElement('div')
      n43.setAttribute('data-slot', "event-calendar-cell")
      const n44 = document.createComment('if')
      const n44show = toggle(n44, () => {
        const n45 = document.createElement('button')
        n45.setAttribute('type', "button")
        n45.setAttribute('data-slot', "event-calendar-num")
        n45.addEventListener('click', () => controller.openDay(d.id))
        const n46 = document.createTextNode('')
        n45.append(n46)
        return { nodes: [n45], update: () => {
          attr(n45, 'aria-label', 'Open ' + d.aria)
          n46.data = text(d.num)
        } }
      }, undefined)
      n43.append(n44)
      const update = (next: any) => {
        d = next
        attr(n43, 'data-today', d.today ? '' : undefined)
        attr(n43, 'data-off', d.off ? '' : undefined)
        attr(n43, 'data-rest', d.rest ? '' : undefined)
        n44show(Boolean(d.num))
      }
      update(d)
      return { node: n43, update }
    })
    n41.append(n42)
    n40.append(n41)
    const n47 = document.createComment('if')
    const n47show = toggle(n47, () => {
      const n48 = document.createElement('div')
      n48.setAttribute('data-slot', "event-calendar-now")
      n48.setAttribute('aria-hidden', "true")
      const n49 = document.createElement('span')
      const n50 = document.createTextNode('')
      n49.append(n50)
      n48.append(n49)
      return { nodes: [n48], update: () => {
        n48.style.setProperty('--x', text(state.line?.x))
        n48.style.setProperty('--y', text(state.line?.y))
        n48.style.setProperty('--w', text(state.line?.w))
        n50.data = text(state.line?.label)
      } }
    }, undefined)
    n40.append(n47)
    const n51 = document.createComment('each')
    const n51list = keyed(n51, (e: any) => e.key, (e: any) => {
      const n52 = document.createElement('div')
      n52.setAttribute('data-slot', "event-calendar-event")
      const n53 = document.createElement('button')
      n53.setAttribute('type', "button")
      n53.setAttribute('data-slot', "event-calendar-press")
      const n54 = document.createElement('b')
      const n55 = document.createTextNode('')
      n54.append(n55)
      n53.append(n54)
      const n56 = document.createComment('if')
      const n56show = toggle(n56, () => {
        const n57 = document.createElement('small')
        const n58 = document.createTextNode('')
        n57.append(n58)
        return { nodes: [n57], update: () => {
          n58.data = text(e.time)
        } }
      }, undefined)
      n53.append(n56)
      const n59 = document.createComment('if')
      const n59show = toggle(n59, () => {
        const n60 = document.createElement('small')
        const n61 = document.createTextNode('')
        n60.append(n61)
        return { nodes: [n60], update: () => {
          n61.data = text(e.place)
        } }
      }, undefined)
      n53.append(n59)
      n52.append(n53)
      const n62 = document.createComment('if')
      const n62show = toggle(n62, () => {
        const n63 = document.createElement('input')
        n63.setAttribute('data-slot', "event-calendar-name")
        n63.setAttribute('type', "text")
        n63.setAttribute('placeholder', "New event")
        n63.setAttribute('aria-label', "Event title")
        n63.setAttribute('autocomplete', "off")
        return { nodes: [n63], update: () => {
        } }
      }, undefined)
      n52.append(n62)
      const n64 = document.createComment('if')
      const n64show = toggle(n64, () => {
        const n65 = document.createElement('span')
        n65.setAttribute('data-slot', "event-calendar-edge")
        n65.setAttribute('data-edge', "start")
        n65.setAttribute('aria-hidden', "true")
        return { nodes: [n65], update: () => {
        } }
      }, undefined)
      n52.append(n64)
      const n66 = document.createComment('if')
      const n66show = toggle(n66, () => {
        const n67 = document.createElement('span')
        n67.setAttribute('data-slot', "event-calendar-edge")
        n67.setAttribute('data-edge', "end")
        n67.setAttribute('aria-hidden', "true")
        return { nodes: [n67], update: () => {
        } }
      }, undefined)
      n52.append(n66)
      const update = (next: any) => {
        e = next
        attr(n52, 'data-id', e.id)
        attr(n52, 'data-whole', e.whole ? '' : undefined)
        attr(n52, 'data-small', e.small ? '' : undefined)
        attr(n52, 'data-first', e.first ? '' : undefined)
        attr(n52, 'data-last', e.last ? '' : undefined)
        attr(n52, 'data-picked', e.picked ? '' : undefined)
        attr(n52, 'data-dragging', e.dragging ? '' : undefined)
        attr(n52, 'data-fixed', e.fixed ? '' : undefined)
        n52.style.setProperty('--c', text(e.color))
        n52.style.setProperty('--x', text(e.x))
        n52.style.setProperty('--y', text(e.y))
        n52.style.setProperty('--w', text(e.w))
        n52.style.setProperty('--h', text(e.h))
        n52.style.setProperty('--z', text(e.z))
        attr(n53, 'aria-label', e.aria)
        attr(n53, 'aria-pressed', e.picked ? 'true' : 'false')
        n55.data = text(e.title)
        n56show(Boolean(e.time))
        n59show(Boolean(e.place))
        n62show(Boolean(e.naming))
        n64show(Boolean(state.timed && !e.fixed))
        n66show(Boolean(state.timed && !e.fixed))
      }
      update(e)
      return { node: n52, update }
    })
    n40.append(n51)
    const n68 = document.createComment('each')
    const n68list = keyed(n68, (m: any) => m.id, (m: any) => {
      const n69 = document.createElement('button')
      n69.setAttribute('type', "button")
      n69.setAttribute('data-slot', "event-calendar-more")
      n69.addEventListener('click', () => controller.openDay(m.day))
      const n70 = document.createTextNode('')
      n69.append(n70)
      const update = (next: any) => {
        m = next
        attr(n69, 'aria-label', m.aria)
        n69.style.setProperty('--x', text(m.x))
        n69.style.setProperty('--y', text(m.y))
        n70.data = text(m.label)
      }
      update(m)
      return { node: n69, update }
    })
    n40.append(n68)
    n34.append(n40)
    n0.append(n34)
    const n71 = document.createElement('p')
    n71.setAttribute('data-slot', "sr-only")
    n71.setAttribute('aria-live', "polite")
    const n72 = document.createTextNode('')
    n71.append(n72)
    n0.append(n71)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-view', state.view)
      attr(n0, 'data-dragging', state.dragging ? '' : undefined)
      attr(n0, 'aria-label', state.title)
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--cols', text(state.cols))
      n0.style.setProperty('--weeks', text(state.weeks))
      n0.style.setProperty('--span', text(state.span))
      n3.data = text(state.title)
      attr(n5, 'aria-label', 'Previous ' + state.unit)
      attr(n10, 'aria-label', 'Next ' + state.unit)
      n15list(state.views)
      if ('value' in n13) { const n13$value = state.view; queueMicrotask(() => { if ((n13 as any).value !== n13$value) (n13 as any).value = n13$value }) } else attr(n13, 'value', state.view)
      n19list(state.heads)
      n26show(Boolean(state.strip))
      n35show(Boolean(state.timed))
      n42list(state.cells)
      n47show(Boolean(state.line))
      n51list(state.boxes)
      n68list(state.more)
      n72.data = text(state.said)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'event-calendar', controller: controller, agent: {'actions':{'show':'Change the view: pass \'day\', \'week\' or \'month\'.','go':'Forward or back by what is shown: pass 1 or -1; 0 goes to today.','openDay':'Open one day: pass its date, \'YYYY-MM-DD\'.','pick':'Pick an event: pass its id.','add':'Add an event: pass a title, a start and an end (\'YYYY-MM-DDTHH:MM\').','moveTo':'Move an event: pass its id and the new start. It keeps its length.','rename':'Rename an event: pass its id and the title.','remove':'Remove an event: pass its id.'},'confirm':{'remove':'Remove this event from the calendar?'},'live':['line']} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineEventCalendar(tag = 'us-event-calendar') {
  if (!customElements.get(tag)) customElements.define(tag, EventCalendarElement)
}
