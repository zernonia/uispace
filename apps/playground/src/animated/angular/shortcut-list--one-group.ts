// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ShortcutList } from '@registry/angular/shortcut-list'
import { shortcuts } from '../items'

@Component({
  selector: 'demo-shortcut-list--one-group',
  imports: [ShortcutList],
  template: `
    <uv-shortcut-list [groups]="shortcuts.slice(1, 2)" [placeholder]="'Find an editing shortcut…'"></uv-shortcut-list>
  `,
})
export class Example {
  protected readonly shortcuts = shortcuts
}
