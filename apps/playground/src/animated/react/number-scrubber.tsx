/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { NumberScrubber } from '@registry/react/number-scrubber'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  const [turn, setTurn] = useState(-6)
  return (
    <NumberScrubber value={turn} min={-45} max={45} label={'Straighten'} unit={'°'} ruler={true} onCommit={(e) => log(`${e.value}°`)}><div className="straighten" role="img" aria-label="A lighthouse coast, being straightened"><i></i></div></NumberScrubber>
  )
}
