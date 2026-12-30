// Generated from registry/member-list/member-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Team members with roles: press a role to cycle it and the badge flips to the new one; remove someone and undo it for a few seconds.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createMemberList, type Member } from '@uispace/core/member-list'

@Component({
  selector: 'us-member-list',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="member-list" data-us [attr.class]="hostClass()">
      <header data-slot="member-list-head"><h3>Members</h3><small>{{ state().count }}</small></header>
      <ul>
        @for (m of state().members; track m.id) {
          <li data-slot="member-list-member" [attr.data-removing]="m.removing ? '' : undefined" [style.--i]="m.i">
            <span data-slot="member-list-avatar" aria-hidden="true" [style.--hue]="m.hue">
              @if (m.avatar) {
                <img data-slot="member-list-photo" alt draggable="false" decoding="async" [attr.src]="m.avatar" />
              }
              {{ m.initials }}
            </span>
            <span data-slot="member-list-who">
              <b>
                {{ m.name }}
                @if (m.you) {
                  <small> (you)</small>
                }
              </b>
              <small>{{ m.email }}</small>
            </span>
            @if (m.editable) {
              <button type="button" data-slot="member-list-role" data-agent-confirm="Change this person’s role." [attr.data-role]="m.role" [attr.aria-label]="'Role for ' + m.name + ': ' + m.roleLabel + '. Change'" (click)="controller.cycle(m.id)"><span>{{ m.roleLabel }}</span></button>
            } @else {
              <span data-slot="member-list-badge" [attr.data-role]="m.role">{{ m.role }}</span>
            }
            @if (m.editable) {
              <button type="button" data-slot="member-list-remove" data-agent-confirm="Remove this person from the team." [attr.aria-label]="'Remove ' + m.name" (click)="controller.remove(m.id)">Remove</button>
            } @else {
              <span></span>
            }
          </li>
        }
      </ul>
      @if (state().undo) {
        <div data-slot="member-list-undo" role="status">
          <span>{{ state().undoName }} removed</span>
          <button type="button" (click)="controller.undo()">Undo</button>
        </div>
      }
    </section>
  `,
})
export class MemberList {
  readonly members = input.required<Member[]>()
  readonly roleChange = output<{ id: string; role: string }>()
  readonly remove = output<{ id: string }>()
  /** The class on <us-member-list>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createMemberList({
    members: [] as Member[],
    onRoleChange: (event) => this.roleChange.emit(event),
    onRemove: (event) => this.remove.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setMembers(this.members()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="member-list"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'member-list', controller: this.controller, agent: {'actions':{'setRole':'Give a member (by id) a role, by its name.','remove':'Remove a member by id. It can be undone for a few seconds.','undo':'Bring back the member just removed.'},'confirm':{'setRole':'Change this person’s role.','remove':'Remove this person from the team.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
