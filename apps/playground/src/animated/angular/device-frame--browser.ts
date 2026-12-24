// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { DeviceFrame } from '@registry/angular/device-frame'

@Component({
  selector: 'demo-device-frame--browser',
  imports: [DeviceFrame],
  template: `
    <div data-slot="stack">
      <us-device-frame [device]="device()" [url]="'acme.app/dashboard'"><div class="device-demo"><small>9:41</small><strong>Good morning</strong><span>Kyoto is 14° and clear</span><i class="device-demo-photo"></i><b>Today</b><em>🍵 Tea house, 10:00</em><em>⛩️ Fushimi Inari, 13:30</em><em>🍜 Ramen with Maya</em></div></us-device-frame>
      <div data-slot="controls"><button type="button" (click)="device.set('iphone')">iPhone</button><button type="button" (click)="device.set('android')">Android</button><button type="button" (click)="device.set('browser')">Browser</button></div>
    </div>
  `,
})
export class Example {
  protected readonly device = signal('browser')
}
