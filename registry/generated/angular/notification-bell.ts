// Generated from registry/notification-bell/notification-bell.spec.mjs: edit the spec, then run `pnpm generate`.
// A notification bell that swings and bumps its badge when something new arrives; it opens to the latest, and the count clears once they are seen.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createNotificationBell, type Notice } from '@uispace/core/notification-bell'

import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/angular/popover'

@Component({
  selector: 'us-notification-bell',
  imports: [Popover, PopoverContent, PopoverTrigger],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="notification-bell" data-us [attr.data-open]="state().open ? '' : undefined" [attr.class]="hostClass()">
      <ng-container uiPopover [open]="state().open" (openChange)="controller.setOpen($any($event))">
        <button uiPopoverTrigger data-part="notification-bell-button" [attr.aria-label]="state().label" [attr.data-ringing]="state().ringing ? '' : undefined">
          <span data-slot="notification-bell-icon" aria-hidden="true"></span>
          @if (state().any) {
            <span data-slot="notification-bell-badge" aria-hidden="true" [attr.data-bump]="state().bump">{{ state().count }}</span>
          }
        </button>
        <div *uiPopoverContent="{ align: 'end' }" data-part="notification-bell-panel" aria-label="Notifications" data-us>
          <p data-slot="notification-bell-title">Notifications</p>
          <ul>
            @for (n of state().items; track n.id) {
              <li [attr.data-unread]="n.unread ? '' : undefined" [style.--i]="n.i">
                <button type="button" (click)="controller.choose(n.id)"><b>{{ n.title }}</b><small>{{ n.time }}</small></button>
              </li>
            }
          </ul>
        </div>
      </ng-container>
    </div>
  `,
})
export class NotificationBell {
  readonly items = input.required<Notice[]>()
  readonly open = output<{ id: string }>()
  /** The class on <us-notification-bell>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createNotificationBell({
    items: [] as Notice[],
    onOpen: (event) => this.open.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="notification-bell"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'notification-bell', controller: this.controller, agent: {'actions':{'toggle':'Open the notifications, or close them.','close':'Close the notifications.','choose':'Open a notification: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
