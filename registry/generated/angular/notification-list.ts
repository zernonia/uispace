// Generated from registry/notification-list/notification-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Notifications with unread dots that shrink away as they are read, one at a time or all at once, and items that fold out when dismissed.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createNotificationList, type Notice } from '@uispace/core/notification-list'

@Component({
  selector: 'us-notification-list',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="notification-list" aria-label="Notifications" data-us [attr.class]="hostClass()">
      <header data-slot="notification-list-head">
        <h3>{{ state().heading }}</h3>
        <span data-slot="notification-list-count" [attr.data-unread]="state().unread ? '' : undefined">{{ state().count }}</span>
        <button type="button" data-slot="notification-list-read-all" [disabled]="!state().unread" (click)="controller.readAll()">Mark all read</button>
      </header>
      <ul data-slot="notification-list-items">
        @for (n of state().items; track n.id) {
          <li data-slot="notification-list-item" [attr.data-unread]="n.unread ? '' : undefined" [attr.data-kind]="n.kind" [style.--i]="n.i">
            <span data-slot="notification-list-mark" aria-hidden="true">{{ n.mark }}</span>
            <button type="button" data-slot="notification-list-open" (click)="controller.open(n.id)">
              <b>{{ n.title }}</b>
              <span>{{ n.text }}</span>
              <time>{{ n.time }}</time>
            </button>
            <span data-slot="notification-list-dot" aria-hidden="true"></span>
            <button type="button" data-slot="notification-list-dismiss" aria-label="Dismiss" (click)="controller.dismiss(n.id)">×</button>
          </li>
        }
      </ul>
      @if (state().empty) {
        <p data-slot="notification-list-empty">Nothing new. Enjoy the quiet.</p>
      }
    </section>
  `,
})
export class NotificationList {
  readonly items = input.required<Notice[]>()
  readonly heading = input<string>()
  readonly open = output<{ id: string }>()
  readonly dismiss = output<{ id: string }>()
  /** The class on <us-notification-list>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createNotificationList({
    items: [] as Notice[],
    heading: undefined,
    onOpen: (event) => this.open.emit(event),
    onDismiss: (event) => this.dismiss.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setHeading(this.heading()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="notification-list"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'notification-list', controller: this.controller, agent: {'actions':{'open':'Open a notification by its id, which marks it read.','readAll':'Mark every notification read.','dismiss':'Dismiss a notification by its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
