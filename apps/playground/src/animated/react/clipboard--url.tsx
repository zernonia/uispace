/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Clipboard } from '@registry/react/clipboard'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-field">
      <small className="scene-eyebrow">Install</small><b>Add uiverse to a React app</b>
      <Clipboard value={'https://uiverse.zernonia.workers.dev'} onCopied={(e) => log(`Copied “${e.value}”`)} />
      <p className="scene-hint">Then import the theme once in your entry file.</p>
    </div>
  )
}
