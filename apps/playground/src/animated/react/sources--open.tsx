/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Sources } from '@registry/react/sources'
import { sourceLinks } from '../items'

export function Example() {
  return (
    <div className="demo-scene scene-answer">
      <p className="scene-text"><b>UI SDK</b> gives every framework the same accessible parts; uispace adds a theme and motion on top, generated for six frameworks from one spec.</p>
      <Sources items={sourceLinks} open={true} />
    </div>
  )
}
