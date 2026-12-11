// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Sources } from '@registry/solid/sources'
import { sourceLinks } from '../items'

export function Example() {
  return (
    <div class="demo-scene scene-answer">
      <p class="scene-text"><b>UI SDK</b> gives every framework the same accessible parts; uiverse adds a theme and motion on top, generated for six frameworks from one spec.</p>
      <Sources items={sourceLinks.slice(0, 2)} />
    </div>
  )
}
