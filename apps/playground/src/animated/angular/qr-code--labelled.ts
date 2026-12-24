// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { QrCode } from '@registry/angular/qr-code'

@Component({
  selector: 'demo-qr-code--labelled',
  imports: [QrCode],
  template: `
    <div class="demo-scene scene-ring">
      <span class="scene-who"><b>☕ Café Lua</b><small>Scan to see the menu</small></span>
      <div data-slot="stack">
        <us-qr-code [value]="value()" [label]="'Scan to open the docs'"></us-qr-code>
        <div data-slot="controls"><button type="button" (click)="value.set(value().endsWith('/components/') ? 'https://uispace.dev' : 'https://uispace.dev/components/')">Change link</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly value = signal('https://uispace.dev')
}
