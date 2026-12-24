// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Clipboard } from '@registry/solid/clipboard'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-field">
      <small class="scene-eyebrow">Share</small><b>Send this page to a friend</b>
      <Clipboard value={'https://uispace.dev'} onCopied={(e) => log(`Copied “${e.value}”`)} />
      <p class="scene-hint">Anyone with the link can open it.</p>
    </div>
  )
}
