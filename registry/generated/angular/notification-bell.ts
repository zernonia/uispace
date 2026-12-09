// Generated from registry/notification-bell/notification-bell.spec.mjs: edit the spec, then run `pnpm generate`.
// A notification bell that swings and bumps its badge when something new arrives; it opens to the latest, and the count clears once they are seen.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createNotificationBell, type Notice } from '@uiverse/core/notification-bell'

@Component({
  selector: 'uv-notification-bell',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="notification-bell" [attr.data-open]="state().open ? '' : undefined">
      <button type="button" data-slot="notification-bell-button" [attr.aria-label]="state().label" [attr.aria-expanded]="state().open ? 'true' : 'false'" [attr.data-ringing]="state().ringing ? '' : undefined" (click)="controller.toggle()">
        <span data-slot="notification-bell-icon" aria-hidden="true"></span>
        @if (state().any) {
          <span data-slot="notification-bell-badge" aria-hidden="true" [attr.data-bump]="state().bump">{{ state().count }}</span>
        }
      </button>
      @if (state().open) {
        <div data-slot="notification-bell-panel" role="dialog" aria-label="Notifications">
          <p data-slot="notification-bell-title">Notifications</p>
          <ul>
            @for (n of state().items; track n.id) {
              <li [attr.data-unread]="n.unread ? '' : undefined" [style.--i]="n.i">
                <button type="button" (click)="controller.choose(n.id)"><b>{{ n.title }}</b><small>{{ n.time }}</small></button>
              </li>
            }
          </ul>
        </div>
      }
    </div>
  `,
})
export class NotificationBell {
  readonly items = input.required<Notice[]>()
  readonly open = output<{ id: string }>()

  protected readonly controller = createNotificationBell({
    items: [] as Notice[],
    onOpen: (event) => this.open.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="notification-bell"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
