// Generated from registry/notification-center/notification-center.spec.mjs: edit the spec, then run `pnpm generate`.
// A notification centre: All and Unread tabs with counts, the list (open marks read, dismiss removes), Mark all read, and preferences.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createNotificationCenter, type Notice, type SettingsGroup } from '@uispace/core/blocks/notification-center'
import { PillTabs } from './pill-tabs'
import { NotificationList } from './notification-list'
import { SettingsList } from './settings-list'

@Component({
  selector: 'us-notification-center',
  imports: [PillTabs, NotificationList, SettingsList],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="notification-center" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="notification-center-grid">
        <div data-slot="notification-center-inbox">
          <us-pill-tabs [items]="state().tabs" [value]="state().tab" (change)="controller.tab($event.item.id)"></us-pill-tabs>
          <us-notification-list [items]="state().shown" (open)="controller.open($event.id)" (dismiss)="controller.dismiss($event.id)"></us-notification-list>
          @if (state().empty) {
            <p data-slot="block-note">You are all caught up.</p>
          }
        </div>
        <us-settings-list [groups]="state().groups"></us-settings-list>
      </div>
    </section>
  `,
})
export class NotificationCenter {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly items = input.required<Notice[]>()
  readonly groups = input.required<SettingsGroup[]>()
  readonly open = output<{ id: string }>()
  /** The class on <us-notification-center>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createNotificationCenter({
    heading: undefined,
    subheading: undefined,
    items: [] as Notice[],
    groups: [] as SettingsGroup[],
    onOpen: (event) => this.open.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setGroups(this.groups()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="notification-center"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'notification-center', controller: this.controller, agent: {'actions':{'tab':'Switch between all and unread: pass the tab id.','open':'Open a notification, which marks it read: pass its id.','dismiss':'Remove a notification: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
