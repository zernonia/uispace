// Generated from registry/device-frame/device-frame.spec.mjs: edit the spec, then run `pnpm generate`.
// An iPhone, an Android phone or a browser window around whatever you put inside, for screenshots and live demos.
// Content: children of <us-device-frame>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createDeviceFrame, type Device } from '@uispace/core/device-frame'

@Component({
  selector: 'us-device-frame',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="device-frame" data-us [attr.data-device]="state().device" [attr.class]="hostClass()">
      @if (state().device === 'browser') {
        <div data-slot="device-frame-bar">
          <span data-slot="device-frame-dots" aria-hidden="true"></span>
          <span data-slot="device-frame-url">{{ state().url }}</span>
        </div>
      } @else {
        <span data-slot="device-frame-notch" aria-hidden="true"></span>
      }
      <div data-slot="device-frame-screen">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class DeviceFrame {
  readonly device = input<Device>()
  readonly url = input<string>()

  /** The class on <us-device-frame>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDeviceFrame({
    device: undefined,
    url: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setDevice(this.device()))
    effect(() => this.controller.setUrl(this.url()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="device-frame"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'device-frame', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
