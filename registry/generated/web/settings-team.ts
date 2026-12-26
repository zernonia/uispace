// Generated from registry/settings-team/settings-team.spec.mjs: edit the spec, then run `pnpm generate`.
// Team settings: invite people (they join the list at once), change roles, remove people, and see the seats used.
// <us-settings-team>: set `heading`, `subheading`, `members`, `seats`, `domain` as properties, listen for "invite", "remove" (the event's detail).
import { createSettingsTeam, type Member } from '@uispace/core/blocks/settings-team'
import { attr, text, toggle } from '@uispace/web/render'
import { defineAvatarStack } from './avatar-stack'
import { defineInviteForm } from './invite-form'
import { defineMemberList } from './member-list'

export class SettingsTeamElement extends HTMLElement {

  #controller = createSettingsTeam({
    heading: undefined,
    subheading: undefined,
    members: [] as Member[],
    seats: undefined,
    domain: undefined,
    onInvite: (detail) => this.dispatchEvent(new CustomEvent('invite', { detail })),
    onRemove: (detail) => this.dispatchEvent(new CustomEvent('remove', { detail })),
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

  #members: Member[] = [] as Member[]
  get members(): Member[] { return this.#members }
  set members(value: Member[]) {
    this.#members = value
    this.#controller.setMembers(value)
  }

  #seats?: number
  get seats(): number | undefined { return this.#seats }
  set seats(value: number | undefined) {
    this.#seats = value
    this.#controller.setSeats(value)
  }

  #domain?: string
  get domain(): string | undefined { return this.#domain }
  set domain(value: string | undefined) {
    this.#domain = value
    this.#controller.setDomain(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineAvatarStack()
    defineInviteForm()
    defineMemberList()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "settings-team")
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
    n7.setAttribute('data-slot', "settings-team-seats")
    const n8 = document.createElement('us-avatar-stack') as any
    n7.append(n8)
    const n9 = document.createElement('div')
    const n10 = document.createElement('b')
    const n11 = document.createTextNode('')
    n10.append(n11)
    n9.append(n10)
    const n12 = document.createElement('span')
    n12.setAttribute('data-slot', "block-meter")
    n12.setAttribute('aria-hidden', "true")
    const n13 = document.createElement('i')
    n12.append(n13)
    n9.append(n12)
    n7.append(n9)
    n0.append(n7)
    const n14 = document.createElement('div')
    n14.setAttribute('data-slot', "settings-team-grid")
    const n15 = document.createElement('us-invite-form') as any
    n15.addEventListener('invite', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.invite($event.emails, $event.role) })
    n14.append(n15)
    const n16 = document.createElement('us-member-list') as any
    n16.addEventListener('remove', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.remove($event.id) })
    n16.addEventListener('rolechange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.role($event.id, $event.role) })
    n14.append(n16)
    n0.append(n14)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n8.items !== (state.avatars)) n8.items = state.avatars
      if (n8.max !== (5)) n8.max = 5
      n11.data = text(state.seatsText)
      attr(n12, 'data-full', state.full ? '' : undefined)
      n12.style.setProperty('--used', text(state.used))
      if (n15.domain !== (state.domain)) n15.domain = state.domain
      if (n16.members !== (state.members)) n16.members = state.members
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-team', controller: controller, agent: {'actions':{'invite':'Invite people to the team: pass a list of email addresses and a role (\'admin\', \'member\' or \'viewer\').','remove':'Remove a person from the team: pass their id.','role':'Change a person’s role: pass their id and \'admin\', \'member\' or \'viewer\'.'},'confirm':{'invite':'Invite people to the team.','remove':'Remove a person from the team.','role':'Change a person’s role.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSettingsTeam(tag = 'us-settings-team') {
  if (!customElements.get(tag)) customElements.define(tag, SettingsTeamElement)
}
