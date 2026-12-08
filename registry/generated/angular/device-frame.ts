// Generated from registry/device-frame/device-frame.spec.mjs: edit the spec, then run `pnpm generate`.
// An iPhone, an Android phone or a browser window around whatever you put inside, for screenshots and live demos.
// Content: children of <uv-device-frame>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createDeviceFrame, type Device } from '@uiverse/core/device-frame'

@Component({
  selector: 'uv-device-frame',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="device-frame" [attr.data-device]="state().device">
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="device-frame"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
