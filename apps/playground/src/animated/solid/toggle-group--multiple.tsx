// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ToggleGroup } from '@registry/solid/toggle-group'
import { useLog } from '../../components/solid/log'
import { alignOptions, styleOptions } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-editor">
      <p class="scene-text">The quick brown fox jumps over the lazy dog, then files a bug about the dog.</p>
      <ToggleGroup items={styleOptions} value={['bold', 'italic']} multiple={true} onValueChange={(e) => log(`Style: ${e.value.join(", ")}`)} />
    </div>
  )
}
