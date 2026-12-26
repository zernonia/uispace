// Generated from registry/community-globe/community-globe.spec.mjs: edit the spec, then run `pnpm generate`.
// Where the members of a community are, on a turning globe, beside a list with each one’s local time; “Awake now” keeps only those in daytime, and choosing a member turns the globe to them.
// <us-community-globe>: set `heading`, `subheading`, `geo`, `members`, `awakeOnly` as properties, listen for "select" (the event's detail).
import { createCommunityGlobe, type GeoInput, type CommunityMember } from '@uispace/maps/blocks/community-globe'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineGlobeMap } from './globe-map'

export class CommunityGlobeElement extends HTMLElement {

  #controller = createCommunityGlobe({
    heading: undefined,
    subheading: undefined,
    geo: undefined as unknown as GeoInput,
    members: [] as CommunityMember[],
    awakeOnly: undefined,
    onSelect: (detail) => this.dispatchEvent(new CustomEvent('select', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #geo: GeoInput = undefined as unknown as GeoInput
  get geo(): GeoInput { return this.#geo }
  set geo(value: GeoInput) {
    this.#geo = value
    this.#controller.setGeo(value)
  }

  #members: CommunityMember[] = [] as CommunityMember[]
  get members(): CommunityMember[] { return this.#members }
  set members(value: CommunityMember[]) {
    this.#members = value
    this.#controller.setMembers(value)
  }

  #awakeOnly?: boolean
  get awakeOnly(): boolean | undefined { return this.#awakeOnly }
  set awakeOnly(value: boolean | undefined) {
    this.#awakeOnly = value
    this.#controller.setAwakeOnly(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineGlobeMap()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "community-globe")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('header')
      n2.setAttribute('data-slot', "block-head")
      const n3 = document.createElement('h2')
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      const n5 = document.createElement('p')
      const n6 = document.createTextNode('')
      n5.append(n6)
      n2.append(n5)
      return { nodes: [n2], update: () => {
        n4.data = text(state.heading)
        n6.data = text(state.subheading)
      } }
    }, undefined)
    n0.append(n1)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "community-globe-grid")
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "community-globe-stage")
    const n9 = document.createElement('us-globe-map') as any
    n9.addEventListener('select', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.select($event.id) })
    n8.append(n9)
    n7.append(n8)
    const n10 = document.createElement('article')
    n10.setAttribute('data-slot', "block-panel")
    n10.setAttribute('data-panel', "members")
    const n11 = document.createElement('header')
    n11.setAttribute('data-slot', "block-panel-head")
    const n12 = document.createElement('h3')
    const n13 = document.createTextNode("Members")
    n12.append(n13)
    n11.append(n12)
    const n14 = document.createElement('button')
    n14.setAttribute('type', "button")
    n14.setAttribute('data-slot', "community-globe-awake")
    n14.addEventListener('click', () => controller.toggleAwake())
    const n15 = document.createTextNode("Awake now")
    n14.append(n15)
    n11.append(n14)
    n10.append(n11)
    const n16 = document.createElement('ul')
    n16.setAttribute('data-slot', "community-globe-list")
    const n17 = document.createComment('each')
    const n17list = keyed(n17, (m: any) => m.id, (m: any) => {
      const n18 = document.createElement('li')
      const n19 = document.createElement('button')
      n19.setAttribute('type', "button")
      n19.addEventListener('click', () => controller.select(m.id))
      const n20 = document.createElement('span')
      n20.setAttribute('data-slot', "community-globe-avatar")
      n20.setAttribute('aria-hidden', "true")
      const n21 = document.createComment('if')
      const n21show = toggle(n21, () => {
        const n22 = document.createElement('img')
        n22.setAttribute('alt', "")
        n22.setAttribute('decoding', "async")
        return { nodes: [n22], update: () => {
          attr(n22, 'src', m.photo)
        } }
      }, undefined)
      n20.append(n21)
      const n23 = document.createTextNode('')
      n20.append(n23)
      n19.append(n20)
      const n24 = document.createElement('span')
      n24.setAttribute('aria-hidden', "true")
      const n25 = document.createElement('b')
      const n26 = document.createTextNode('')
      n25.append(n26)
      n24.append(n25)
      const n27 = document.createElement('small')
      const n28 = document.createTextNode('')
      n27.append(n28)
      const n29 = document.createTextNode(" · ")
      n27.append(n29)
      const n30 = document.createTextNode('')
      n27.append(n30)
      n24.append(n27)
      n19.append(n24)
      const n31 = document.createElement('span')
      n31.setAttribute('data-slot', "community-globe-time")
      n31.setAttribute('aria-hidden', "true")
      const n32 = document.createElement('b')
      const n33 = document.createTextNode('')
      n32.append(n33)
      n31.append(n32)
      const n34 = document.createElement('small')
      const n35 = document.createTextNode('')
      n34.append(n35)
      n31.append(n34)
      n19.append(n31)
      const n36 = document.createElement('span')
      n36.setAttribute('data-slot', "sr-only")
      const n37 = document.createTextNode('')
      n36.append(n37)
      n19.append(n36)
      n18.append(n19)
      const update = (next: any) => {
        m = next
        attr(n19, 'aria-pressed', m.on ? 'true' : 'false')
        n21show(Boolean(m.photo))
        n23.data = text(m.initials)
        n26.data = text(m.name)
        n28.data = text(m.city)
        n30.data = text(m.role)
        attr(n31, 'data-awake', m.awake ? '' : undefined)
        n33.data = text(m.time)
        n35.data = text(m.state)
        n37.data = text(m.label)
      }
      update(m)
      return { node: n18, update }
    })
    n16.append(n17)
    n10.append(n16)
    n7.append(n10)
    n0.append(n7)
    const n38 = document.createElement('p')
    n38.setAttribute('data-slot', "block-note")
    n38.setAttribute('data-bar', "")
    const n39 = document.createTextNode('')
    n38.append(n39)
    const n40 = document.createTextNode(" · ")
    n38.append(n40)
    const n41 = document.createTextNode('')
    n38.append(n41)
    n0.append(n38)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n9.geo !== (state.geo)) n9.geo = state.geo
      if (n9.markers !== (state.markers)) n9.markers = state.markers
      if (n9.selected !== (state.selected)) n9.selected = state.selected
      if (n9.still !== (state.still)) n9.still = state.still
      if (n9.list !== (false)) n9.list = false
      attr(n14, 'aria-pressed', state.awakeOnly ? 'true' : 'false')
      n17list(state.members)
      n39.data = text(state.count)
      n41.data = text(state.awakeCount)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'community-globe', controller: controller, agent: {'actions':{'select':'Turn the globe to a member: pass their id.','toggleAwake':'Keep only members in daytime, or show everyone again.'}} })
    root.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineCommunityGlobe(tag = 'us-community-globe') {
  if (!customElements.get(tag)) customElements.define(tag, CommunityGlobeElement)
}
