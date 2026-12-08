// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { QrCode } from '@registry/angular/qr-code'

@Component({
  selector: 'demo-qr-code--high',
  imports: [QrCode],
  template: `
    <div data-slot="stack">
      <uv-qr-code [value]="value()" [level]="'H'"></uv-qr-code>
      <div data-slot="controls"><button type="button" (click)="value.set(value().endsWith('/components/') ? 'https://uiverse.zernonia.workers.dev' : 'https://uiverse.zernonia.workers.dev/components/')">Change link</button></div>
    </div>
  `,
})
export class Example {
  protected readonly value = signal('https://uiverse.zernonia.workers.dev')
}
