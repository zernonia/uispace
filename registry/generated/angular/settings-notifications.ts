// Generated from registry/settings-notifications/settings-notifications.spec.mjs: edit the spec, then run `pnpm generate`.
// Notification preferences as a grid of events by channel: a channel’s heading toggles its column, and Pause all dims the grid without losing the choices.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSettingsNotifications, type NotifyEvent } from '@uispace/core/blocks/settings-notifications'

@Component({
  selector: 'us-settings-notifications',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="settings-notifications" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.data-paused]="state().paused ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="settings-notifications-card">
        <header>
          <div>
            <h2>Notifications</h2>
            <p>Choose what reaches you, and where.</p>
          </div>
          <label data-slot="settings-notifications-pause">
            Pause all
            <button type="button" role="switch" aria-label="Pause all" [attr.aria-checked]="state().paused ? 'true' : 'false'" (click)="controller.pause()"><i></i></button>
          </label>
        </header>
        <div data-slot="settings-notifications-grid" role="table" aria-label="Notification channels">
          <div data-slot="settings-notifications-row" data-head role="row">
            <span role="columnheader">Event</span>
            @for (c of state().channels; track c.id) {
              <span role="columnheader">
                <button type="button" [attr.aria-label]="c.label" [attr.aria-pressed]="c.all ? 'true' : 'false'" (click)="controller.column(c.c)">{{ c.c }}</button>
              </span>
            }
          </div>
          @for (r of state().rows; track r.id) {
            <div data-slot="settings-notifications-row" role="row" [style.--i]="r.i">
              <span role="rowheader"><b>{{ r.label }}</b><small>{{ r.text }}</small></span>
              @for (x of r.cells; track x.id) {
                <span role="cell">
                  <button type="button" role="checkbox" data-slot="settings-notifications-check" [attr.aria-checked]="x.on ? 'true' : 'false'" [attr.aria-label]="x.label" [disabled]="state().paused" (click)="controller.flip(x.e, x.c)"></button>
                </span>
              }
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class SettingsNotifications {
  readonly events = input.required<NotifyEvent[]>()
  readonly channels = input<string[]>()
  readonly value = input<Record<string, string[]>>()
  readonly change = output<{ value: Record<string, string[]>; paused: boolean }>()
  /** The class on <us-settings-notifications>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSettingsNotifications({
    events: [] as NotifyEvent[],
    channels: undefined,
    value: undefined,
    onChange: (event) => this.change.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setEvents(this.events()))
    effect(() => this.controller.setChannels(this.channels()))
    effect(() => this.controller.setValue(this.value()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="settings-notifications"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'settings-notifications', controller: this.controller, agent: {'actions':{'flip':'Switch one event on a channel on or off: pass the event id and the channel id.','column':'Switch a whole channel on or off: pass the channel id.','pause':'Pause every notification, or resume them. The choices are kept.'}} })
      el.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
