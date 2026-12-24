/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Clipboard } from '@registry/react/clipboard'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-field">
      <small className="scene-eyebrow">Share</small><b>Send this page to a friend</b>
      <Clipboard value={'https://uispace.dev'} onCopied={(e) => log(`Copied “${e.value}”`)} />
      <p className="scene-hint">Anyone with the link can open it.</p>
    </div>
  )
}
