// Generated from registry/careers-list/careers-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Open roles with team chips and a search that filter as you type, a count that follows, and rows whose arrow slides on hover.
// <us-careers-list>: set `heading`, `subheading`, `jobs` as properties, listen for "apply" (the event's detail).
import { createCareersList, type Job } from '@uispace/core/blocks/careers-list'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/radio'

export class CareersListElement extends HTMLElement {

  #controller = createCareersList({
    heading: undefined as unknown as string,
    subheading: undefined,
    jobs: [] as Job[],
    onApply: (detail) => this.dispatchEvent(new CustomEvent('apply', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading: string = undefined as unknown as string
  get heading(): string { return this.#heading }
  set heading(value: string) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #jobs: Job[] = [] as Job[]
  get jobs(): Job[] { return this.#jobs }
  set jobs(value: Job[]) {
    this.#jobs = value
    this.#controller.setJobs(value)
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
    n0.setAttribute('data-slot', "careers-list")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "block-head")
    const n2 = document.createElement('h2')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('p')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    n0.append(n1)
    const n6 = document.createElement('div')
    n6.setAttribute('data-slot', "careers-list-tools")
    const n7 = document.createElement('ui-radio-group')
    n7.setAttribute('data-part', "careers-list-teams")
    n7.setAttribute('data-variant', "chips")
    n7.setAttribute('aria-label', "Team")
    n7.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.team($value) })
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (t: any) => t.id, (t: any) => {
      const n9 = document.createElement('ui-radio')
      const n10 = document.createTextNode('')
      n9.append(n10)
      const n11 = document.createElement('small')
      const n12 = document.createTextNode('')
      n11.append(n12)
      n9.append(n11)
      const update = (next: any) => {
        t = next
        n10.data = text(t.label)
        n12.data = text(t.n)
        if ('value' in n9) { const n9$value = t.id; queueMicrotask(() => { if ((n9 as any).value !== n9$value) (n9 as any).value = n9$value }) } else attr(n9, 'value', t.id)
      }
      update(t)
      return { node: n9, update }
    })
    n7.append(n8)
    n6.append(n7)
    const n13 = document.createElement('label')
    n13.setAttribute('data-slot', "careers-list-search")
    const n14 = document.createElement('span')
    n14.setAttribute('aria-hidden', "true")
    n13.append(n14)
    const n15 = document.createElement('input')
    n15.setAttribute('type', "search")
    n15.setAttribute('placeholder', "Search roles")
    n15.setAttribute('aria-label', "Search roles")
    n13.append(n15)
    n6.append(n13)
    n0.append(n6)
    const n16 = document.createElement('p')
    n16.setAttribute('data-slot', "careers-list-count")
    n16.setAttribute('aria-live', "polite")
    const n17 = document.createTextNode('')
    n16.append(n17)
    n0.append(n16)
    const n18 = document.createElement('ul')
    n18.setAttribute('data-slot', "careers-list-jobs")
    const n19 = document.createComment('each')
    const n19list = keyed(n19, (j: any) => j.id, (j: any) => {
      const n20 = document.createElement('li')
      const n21 = document.createElement('button')
      n21.setAttribute('type', "button")
      n21.setAttribute('data-slot', "careers-list-job")
      n21.addEventListener('click', () => controller.apply(j.id))
      const n22 = document.createElement('span')
      n22.setAttribute('data-slot', "careers-list-title")
      const n23 = document.createElement('b')
      const n24 = document.createTextNode('')
      n23.append(n24)
      n22.append(n23)
      const n25 = document.createComment('if')
      const n25show = toggle(n25, () => {
        const n26 = document.createElement('em')
        const n27 = document.createTextNode("New")
        n26.append(n27)
        return { nodes: [n26], update: () => {
        } }
      }, undefined)
      n22.append(n25)
      n21.append(n22)
      const n28 = document.createElement('span')
      n28.setAttribute('data-slot', "careers-list-team")
      const n29 = document.createTextNode('')
      n28.append(n29)
      n21.append(n28)
      const n30 = document.createElement('span')
      n30.setAttribute('data-slot', "careers-list-where")
      const n31 = document.createTextNode('')
      n30.append(n31)
      const n32 = document.createTextNode(" · ")
      n30.append(n32)
      const n33 = document.createTextNode('')
      n30.append(n33)
      n21.append(n30)
      const n34 = document.createElement('i')
      n34.setAttribute('aria-hidden', "true")
      n21.append(n34)
      n20.append(n21)
      const update = (next: any) => {
        j = next
        n20.style.setProperty('--i', text(j.i))
        n24.data = text(j.title)
        n25show(Boolean(j.isNew))
        n29.data = text(j.team)
        n31.data = text(j.location)
        n33.data = text(j.type)
      }
      update(j)
      return { node: n20, update }
    })
    n18.append(n19)
    n0.append(n18)
    const n35 = document.createComment('if')
    const n35show = toggle(n35, () => {
      const n36 = document.createElement('p')
      n36.setAttribute('data-slot', "careers-list-empty")
      const n37 = document.createTextNode("No roles match. Try another team or search.")
      n36.append(n37)
      return { nodes: [n36], update: () => {
      } }
    }, undefined)
    n0.append(n35)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.heading)
      n5.data = text(state.subheading)
      n8list(state.teams)
      if ('value' in n7) { const n7$value = state.teamPick; queueMicrotask(() => { if ((n7 as any).value !== n7$value) (n7 as any).value = n7$value }) } else attr(n7, 'value', state.teamPick)
      n17.data = text(state.count)
      n19list(state.jobs)
      n35show(Boolean(state.empty))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'careers-list', controller: controller, agent: {'actions':{'team':'Show one team’s roles: pass the team id from state.','apply':'Start an application for a role: pass the role id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineCareersList(tag = 'us-careers-list') {
  if (!customElements.get(tag)) customElements.define(tag, CareersListElement)
}
