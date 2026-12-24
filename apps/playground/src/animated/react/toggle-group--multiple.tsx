/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ToggleGroup } from '@registry/react/toggle-group'
import { useLog } from '../../components/react/log'
import { alignOptions, styleOptions } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-editor">
      <p className="scene-text">The quick brown fox jumps over the lazy dog, then files a bug about the dog.</p>
      <ToggleGroup items={styleOptions} value={['bold', 'italic']} multiple={true} onValueChange={(e) => log(`Style: ${e.value.join(", ")}`)} />
    </div>
  )
}
