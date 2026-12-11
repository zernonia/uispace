// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Clipboard } from '@registry/solid/clipboard'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-field">
      <small class="scene-eyebrow">Install</small><b>Add uiverse to a React app</b>
      <Clipboard value={'https://uiverse.zernonia.workers.dev'} onCopied={(e) => log(`Copied “${e.value}”`)} />
      <p class="scene-hint">Then import the theme once in your entry file.</p>
    </div>
  )
}
