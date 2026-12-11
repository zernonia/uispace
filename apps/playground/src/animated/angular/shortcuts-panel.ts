// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ShortcutsPanel } from '@registry/angular/shortcuts-panel'
import { useLog } from '../../components/angular/log'
import { shortcuts } from '../items'

@Component({
  selector: 'demo-shortcuts-panel',
  imports: [ShortcutsPanel],
  template: `
    <uv-shortcuts-panel [heading]="'Keyboard shortcuts'" [subheading]="'Everything without the mouse.'" [groups]="shortcuts" (platformChange)="onPlatformChange($event)"></uv-shortcuts-panel>
  `,
})
export class Example {
  protected readonly shortcuts = shortcuts
  protected readonly log = useLog()
  protected onPlatformChange(e: any) {
    this.log(`Platform: ${e.platform}`)
  }
}
