// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Prose } from '@registry/angular/prose'

@Component({
  selector: 'demo-prose',
  imports: [Prose],
  template: `
    <uv-prose><article><h3>Write once, ship six</h3><p>Every uiverse component is <strong>one spec</strong> and a core controller. The rest is <a href="https://uiverse.zernonia.workers.dev/registry/">generated</a>.</p><ul><li>React, Vue, Svelte</li><li>Solid, Angular, Web</li></ul><blockquote>Motion is not decoration.</blockquote><p>Install with <code>pnpm add @uiverse/react</code>.</p></article></uv-prose>
  `,
})
export class Example {

}
