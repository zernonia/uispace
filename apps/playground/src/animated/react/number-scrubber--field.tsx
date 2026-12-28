/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { NumberScrubber } from '@registry/react/number-scrubber'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  const [turn, setTurn] = useState(18)
  return (
    <NumberScrubber value={turn} min={0} max={42} label={'Corners'} unit={'px'} onCommit={(e) => log(`${e.value}px`)}><div className="glow-box"><i></i></div></NumberScrubber>
  )
}
