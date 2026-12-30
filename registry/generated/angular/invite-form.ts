// Generated from registry/invite-form/invite-form.spec.mjs: edit the spec, then run `pnpm generate`.
// Invite teammates: addresses become chips as you type (bad ones turn red and shake), pick a role, send, and the invites slide into the pending list.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createInviteForm } from '@uispace/core/invite-form'

@Component({
  selector: 'us-invite-form',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="invite-form" data-us [attr.class]="hostClass()">
      <h3>Invite your team</h3>
      <div data-slot="invite-form-box" [attr.data-bad]="state().bad ? '' : undefined">
        @for (c of state().chips; track c.id) {
          <span data-slot="invite-form-chip" [attr.data-bad]="c.bad ? '' : undefined">
            {{ c.email }}
            <button type="button" [attr.aria-label]="'Remove ' + c.email" (click)="controller.remove(c.email)">×</button>
          </span>
        }
        <input type="email" data-slot="invite-form-input" aria-label="Email addresses" multiple [attr.placeholder]="state().placeholder" />
      </div>
      <div data-slot="invite-form-row">
        <div data-slot="invite-form-roles" role="group" aria-label="Role">
          @for (r of state().roles; track r.id) {
            <button type="button" [attr.aria-pressed]="r.on ? 'true' : 'false'" (click)="controller.setRoleTo(r.id)">{{ r.label }}</button>
          }
        </div>
        <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Send the invitations." [disabled]="!state().canSend" (click)="controller.send()">{{ state().sendLabel }}</button>
      </div>
      @if (state().anySent) {
        <ul data-slot="invite-form-sent">
          @for (s of state().sent; track s.id) {
            <li [style.--i]="s.i">
              <span>{{ s.email }}</span>
              <small>{{ s.role }} · pending</small>
            </li>
          }
        </ul>
      }
    </section>
  `,
})
export class InviteForm {
  readonly roles = input<('admin' | 'member' | 'viewer')[]>()
  readonly domain = input<string>()
  readonly invite = output<{ emails: string[]; role: 'admin' | 'member' | 'viewer' }>()
  /** The class on <us-invite-form>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createInviteForm({
    roles: undefined,
    domain: undefined,
    onInvite: (event) => this.invite.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setRoles(this.roles()))
    effect(() => this.controller.setDomain(this.domain()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="invite-form"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'invite-form', controller: this.controller, agent: {'actions':{'add':'Add an email address (or several, separated by commas) to the invitations.','remove':'Take an email address off the list.','setRoleTo':'The role the invited people get, by its name.','send':'Send the invitations.'},'confirm':{'send':'Send the invitations.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
