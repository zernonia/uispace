// Generated from registry/gantt-chart/gantt-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A plan as bars over time, tied together by arrows. Drag a bar to move it, an edge to stretch it, and whatever waits for it moves along.
// <us-gantt-chart>: set `tasks`, `scale`, `today`, `label` as properties, listen for "taskschange", "pick", "scalechange" (the event's detail).
import { createGanttChart, type GanttTask, type GanttScale } from '@uispace/core/gantt-chart'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/segmented-control'

export class GanttChartElement extends HTMLElement {

  #controller = createGanttChart({
    tasks: [] as GanttTask[],
    scale: undefined,
    today: undefined,
    label: undefined,
    onTasksChange: (detail) => this.dispatchEvent(new CustomEvent('taskschange', { detail })),
    onPick: (detail) => this.dispatchEvent(new CustomEvent('pick', { detail })),
    onScaleChange: (detail) => this.dispatchEvent(new CustomEvent('scalechange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #tasks: GanttTask[] = [] as GanttTask[]
  get tasks(): GanttTask[] { return this.#tasks }
  set tasks(value: GanttTask[]) {
    this.#tasks = value
    this.#controller.setTasks(value)
  }

  #scale?: GanttScale
  get scale(): GanttScale | undefined { return this.#scale }
  set scale(value: GanttScale | undefined) {
    this.#scale = value
    this.#controller.setScale(value)
  }

  #today?: string
  get today(): string | undefined { return this.#today }
  set today(value: string | undefined) {
    this.#today = value
    this.#controller.setToday(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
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
    n0.setAttribute('data-slot', "gantt-chart")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "gantt-chart-bar-top")
    const n2 = document.createElement('h3')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('span')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    const n6 = document.createElement('ui-segmented-control')
    n6.setAttribute('data-part', "gantt-chart-scales")
    n6.setAttribute('aria-label', "Scale")
    n6.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.zoom($value) })
    const n7 = document.createElement('ui-segmented-control-indicator')
    n6.append(n7)
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (s: any) => s.id, (s: any) => {
      const n9 = document.createElement('ui-segmented-control-item')
      const n10 = document.createTextNode('')
      n9.append(n10)
      const update = (next: any) => {
        s = next
        n10.data = text(s.label)
        if ('value' in n9) { const n9$value = s.id; queueMicrotask(() => { if ((n9 as any).value !== n9$value) (n9 as any).value = n9$value }) } else attr(n9, 'value', s.id)
      }
      update(s)
      return { node: n9, update }
    })
    n6.append(n8)
    n1.append(n6)
    n0.append(n1)
    const n11 = document.createElement('div')
    n11.setAttribute('data-slot', "gantt-chart-view")
    const n12 = document.createElement('div')
    n12.setAttribute('data-slot', "gantt-chart-corner")
    n12.setAttribute('aria-hidden', "true")
    const n13 = document.createTextNode("Task")
    n12.append(n13)
    n11.append(n12)
    const n14 = document.createElement('div')
    n14.setAttribute('data-slot', "gantt-chart-dates")
    n14.setAttribute('aria-hidden', "true")
    const n15 = document.createComment('each')
    const n15list = keyed(n15, (m: any) => m.id, (m: any) => {
      const n16 = document.createElement('b')
      const n17 = document.createElement('span')
      const n18 = document.createTextNode('')
      n17.append(n18)
      n16.append(n17)
      const update = (next: any) => {
        m = next
        n16.style.setProperty('--x', text(m.x))
        n16.style.setProperty('--w', text(m.w))
        n18.data = text(m.label)
      }
      update(m)
      return { node: n16, update }
    })
    n14.append(n15)
    const n19 = document.createComment('each')
    const n19list = keyed(n19, (t: any) => t.id, (t: any) => {
      const n20 = document.createElement('span')
      n20.setAttribute('data-slot', "gantt-chart-date")
      const n21 = document.createComment('if')
      const n21show = toggle(n21, () => {
        const n22 = document.createElement('small')
        const n23 = document.createTextNode('')
        n22.append(n23)
        return { nodes: [n22], update: () => {
          n23.data = text(t.sub)
        } }
      }, undefined)
      n20.append(n21)
      const n24 = document.createElement('i')
      const n25 = document.createTextNode('')
      n24.append(n25)
      n20.append(n24)
      const update = (next: any) => {
        t = next
        attr(n20, 'data-rest', t.rest ? '' : undefined)
        attr(n20, 'data-today', t.today ? '' : undefined)
        n20.style.setProperty('--x', text(t.x))
        n20.style.setProperty('--w', text(t.w))
        n21show(Boolean(t.sub))
        n25.data = text(t.label)
      }
      update(t)
      return { node: n20, update }
    })
    n14.append(n19)
    n11.append(n14)
    const n26 = document.createElement('div')
    n26.setAttribute('data-slot', "gantt-chart-names")
    const n27 = document.createComment('each')
    const n27list = keyed(n27, (r: any) => r.id, (r: any) => {
      const n28 = document.createElement('div')
      n28.setAttribute('data-slot', "gantt-chart-name")
      const n29 = document.createComment('if')
      const n29show = toggle(n29, () => {
        const n30 = document.createElement('button')
        n30.setAttribute('type', "button")
        n30.setAttribute('data-slot', "gantt-chart-fold")
        n30.addEventListener('click', () => controller.fold(r.label))
        const n31 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        n31.setAttribute('viewBox', "0 0 16 16")
        n31.setAttribute('aria-hidden', "true")
        const n32 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n32.setAttribute('d', "m6 4 4 4-4 4")
        n31.append(n32)
        n30.append(n31)
        const n33 = document.createElement('span')
        const n34 = document.createTextNode('')
        n33.append(n34)
        n30.append(n33)
        const n35 = document.createElement('small')
        const n36 = document.createTextNode('')
        n35.append(n36)
        n30.append(n35)
        return { nodes: [n30], update: () => {
          attr(n30, 'aria-expanded', r.open ? 'true' : 'false')
          n34.data = text(r.label)
          n36.data = text(r.sub)
        } }
      }, () => {
        const n37 = document.createElement('button')
        n37.setAttribute('type', "button")
        n37.setAttribute('data-slot', "gantt-chart-open")
        n37.addEventListener('click', () => controller.pick(r.id))
        const n38 = document.createComment('if')
        const n38show = toggle(n38, () => {
          const n39 = document.createElement('img')
          n39.setAttribute('alt', "")
          n39.setAttribute('decoding', "async")
          return { nodes: [n39], update: () => {
            attr(n39, 'src', r.image)
          } }
        }, undefined)
        n37.append(n38)
        const n40 = document.createElement('span')
        const n41 = document.createTextNode('')
        n40.append(n41)
        n37.append(n40)
        return { nodes: [n37], update: () => {
          n38show(Boolean(r.image))
          n41.data = text(r.label)
        } }
      })
      n28.append(n29)
      const update = (next: any) => {
        r = next
        attr(n28, 'data-group', r.group ? '' : undefined)
        attr(n28, 'data-picked', r.picked ? '' : undefined)
        n28.style.setProperty('--y', text(r.y))
        n28.style.setProperty('--h', text(r.h))
        n28.style.setProperty('--c', text(r.color))
        n29show(Boolean(r.group))
      }
      update(r)
      return { node: n28, update }
    })
    n26.append(n27)
    n11.append(n26)
    const n42 = document.createElement('div')
    n42.setAttribute('data-slot', "gantt-chart-plot")
    const n43 = document.createComment('if')
    const n43show = toggle(n43, () => {
      const n44 = document.createElement('span')
      n44.setAttribute('data-slot', "gantt-chart-today")
      n44.setAttribute('aria-hidden', "true")
      return { nodes: [n44], update: () => {
        n44.style.setProperty('--x', text(state.today))
      } }
    }, undefined)
    n42.append(n43)
    const n45 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n45.setAttribute('data-slot', "gantt-chart-links")
    n45.setAttribute('aria-hidden', "true")
    const n46 = document.createComment('each')
    const n46list = keyed(n46, (l: any) => l.id, (l: any) => {
      const n47 = document.createElementNS('http://www.w3.org/2000/svg', 'g')
      const n48 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n47.append(n48)
      const n49 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n49.setAttribute('data-tip', "")
      n47.append(n49)
      const update = (next: any) => {
        l = next
        attr(n47, 'data-lit', l.lit ? '' : undefined)
        attr(n47, 'data-dim', l.dim ? '' : undefined)
        attr(n48, 'd', l.d)
        attr(n49, 'd', l.tip)
      }
      update(l)
      return { node: n47, update }
    })
    n45.append(n46)
    const n50 = document.createComment('if')
    const n50show = toggle(n50, () => {
      const n51 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n51.setAttribute('data-wire', "")
      return { nodes: [n51], update: () => {
        attr(n51, 'd', state.wire)
      } }
    }, undefined)
    n45.append(n50)
    n42.append(n45)
    const n52 = document.createComment('each')
    const n52list = keyed(n52, (b: any) => b.id, (b: any) => {
      const n53 = document.createElement('div')
      n53.setAttribute('data-slot', "gantt-chart-bar")
      const n54 = document.createElement('button')
      n54.setAttribute('type', "button")
      n54.setAttribute('data-slot', "gantt-chart-press")
      const n55 = document.createElement('span')
      n55.setAttribute('data-slot', "gantt-chart-done")
      n55.setAttribute('aria-hidden', "true")
      n54.append(n55)
      const n56 = document.createElement('span')
      n56.setAttribute('data-slot', "gantt-chart-label")
      const n57 = document.createTextNode('')
      n56.append(n57)
      n54.append(n56)
      n53.append(n54)
      const n58 = document.createElement('span')
      n58.setAttribute('data-grab', "start")
      n58.setAttribute('aria-hidden', "true")
      n53.append(n58)
      const n59 = document.createElement('span')
      n59.setAttribute('data-grab', "end")
      n59.setAttribute('aria-hidden', "true")
      n53.append(n59)
      const n60 = document.createElement('span')
      n60.setAttribute('data-grab', "link")
      n60.setAttribute('aria-hidden', "true")
      n53.append(n60)
      const update = (next: any) => {
        b = next
        attr(n53, 'data-id', b.id)
        attr(n53, 'data-picked', b.picked ? '' : undefined)
        attr(n53, 'data-dragging', b.dragging ? '' : undefined)
        attr(n53, 'data-aim', b.aim ? '' : undefined)
        attr(n53, 'data-milestone', b.milestone ? '' : undefined)
        attr(n53, 'data-inside', b.inside ? '' : undefined)
        n53.style.setProperty('--c', text(b.color))
        n53.style.setProperty('--x', text(b.x))
        n53.style.setProperty('--y', text(b.y))
        n53.style.setProperty('--w', text(b.w))
        n53.style.setProperty('--done', text(b.done))
        attr(n54, 'aria-label', b.aria)
        attr(n54, 'aria-pressed', b.picked ? 'true' : 'false')
        n57.data = text(b.label)
      }
      update(b)
      return { node: n53, update }
    })
    n42.append(n52)
    n11.append(n42)
    n0.append(n11)
    const n61 = document.createElement('p')
    n61.setAttribute('data-slot', "sr-only")
    n61.setAttribute('aria-live', "polite")
    const n62 = document.createTextNode('')
    n61.append(n62)
    n0.append(n61)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
      attr(n0, 'data-dragging', state.dragging)
      attr(n0, 'data-scale', state.scale)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.label)
      n5.data = text(state.range)
      n8list(state.scales)
      if ('value' in n6) { const n6$value = state.scale; queueMicrotask(() => { if ((n6 as any).value !== n6$value) (n6 as any).value = n6$value }) } else attr(n6, 'value', state.scale)
      n11.style.setProperty('--wide', text(state.wide))
      n11.style.setProperty('--tall', text(state.tall))
      n11.style.setProperty('--unit', text(state.unit))
      n11.style.setProperty('--rest', text(state.weekend))
      n15list(state.months)
      n19list(state.ticks)
      n27list(state.rows)
      n43show(Boolean(state.today))
      n46list(state.links)
      n50show(Boolean(state.wire))
      n52list(state.bars)
      n62.data = text(state.said)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'gantt-chart', controller: controller, agent: {'actions':{'zoom':'Show days, weeks or months: pass \'day\', \'week\' or \'month\'.','pick':'Pick a task: pass its id.','fold':'Fold or unfold a group: pass its name.','moveBy':'Move a task: pass its id and a number of days. What waits for it moves along.','stretchBy':'Make a task longer or shorter: pass its id and a number of days.','tie':'Make a task wait for another, or stop waiting: pass its id and the other’s.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineGanttChart(tag = 'us-gantt-chart') {
  if (!customElements.get(tag)) customElements.define(tag, GanttChartElement)
}
