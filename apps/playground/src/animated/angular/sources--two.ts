// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Sources } from '@registry/angular/sources'
import { sourceLinks } from '../items'

@Component({
  selector: 'demo-sources--two',
  imports: [Sources],
  template: `
    <div class="demo-scene scene-answer">
      <p class="scene-text"><b>UI SDK</b> gives every framework the same accessible parts; uispace adds a theme and motion on top, generated for six frameworks from one spec.</p>
      <us-sources [items]="sourceLinks.slice(0, 2)"></us-sources>
    </div>
  `,
})
export class Example {
  protected readonly sourceLinks = sourceLinks
}
