// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Clipboard } from '@registry/solid/clipboard'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <Clipboard value={'pnpm add @uiverse/react'} onCopied={(e) => log(`Copied “${e.value}”`)} />
  )
}
