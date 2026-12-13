// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Kbd } from '@registry/angular/kbd'

@Component({
  selector: 'demo-kbd--three',
  imports: [Kbd],
  template: `
    <div class="demo-scene scene-keys">
      <p><span>New file</span><span class="scene-kbd">⌘ N</span></p><p><span>Save all</span><span class="scene-kbd">⌘ ⌥ S</span></p><span class="scene-label">Search everything</span>
      <us-kbd [keys]="['ctrl', 'alt', 'delete']"></us-kbd>
    </div>
  `,
})
export class Example {

}
