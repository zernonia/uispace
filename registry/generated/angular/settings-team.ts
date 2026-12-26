// Generated from registry/settings-team/settings-team.spec.mjs: edit the spec, then run `pnpm generate`.
// Team settings: invite people (they join the list at once), change roles, remove people, and see the seats used.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSettingsTeam, type Member } from '@uispace/core/blocks/settings-team'
import { AvatarStack } from './avatar-stack'
import { InviteForm } from './invite-form'
import { MemberList } from './member-list'

@Component({
  selector: 'us-settings-team',
  imports: [AvatarStack, InviteForm, MemberList],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="settings-team" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="settings-team-seats">
        <us-avatar-stack [items]="state().avatars" [max]="5"></us-avatar-stack>
        <div>
          <b>{{ state().seatsText }}</b>
          <span data-slot="block-meter" aria-hidden="true" [attr.data-full]="state().full ? '' : undefined" [style.--used]="state().used"><i></i></span>
        </div>
      </div>
      <div data-slot="settings-team-grid">
        <us-invite-form [domain]="state().domain" (invite)="controller.invite($event.emails, $event.role)"></us-invite-form>
        <us-member-list [members]="state().members" (remove)="controller.remove($event.id)" (roleChange)="controller.role($event.id, $event.role)"></us-member-list>
      </div>
    </section>
  `,
})
export class SettingsTeam {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly members = input.required<Member[]>()
  readonly seats = input<number>()
  readonly domain = input<string>()
  readonly invite = output<{ emails: string[]; role: 'admin' | 'member' | 'viewer' }>()
  readonly remove = output<{ id: string }>()
  /** The class on <us-settings-team>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSettingsTeam({
    heading: undefined,
    subheading: undefined,
    members: [] as Member[],
    seats: undefined,
    domain: undefined,
    onInvite: (event) => this.invite.emit(event),
    onRemove: (event) => this.remove.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setMembers(this.members()))
    effect(() => this.controller.setSeats(this.seats()))
    effect(() => this.controller.setDomain(this.domain()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="settings-team"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'settings-team', controller: this.controller, agent: {'actions':{'invite':'Invite people to the team: pass a list of email addresses and a role (\'admin\', \'member\' or \'viewer\').','remove':'Remove a person from the team: pass their id.','role':'Change a person’s role: pass their id and \'admin\', \'member\' or \'viewer\'.'},'confirm':{'invite':'Invite people to the team.','remove':'Remove a person from the team.','role':'Change a person’s role.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
