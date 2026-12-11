/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Kbd } from '@registry/react/kbd'

export function Example() {
  return (
    <div className="demo-scene scene-keys">
      <p><span>New file</span><span className="scene-kbd">⌘ N</span></p><p><span>Save all</span><span className="scene-kbd">⌘ ⌥ S</span></p><span className="scene-label">Search everything</span>
      <Kbd keys={['ctrl', 'alt', 'delete']} />
    </div>
  )
}
