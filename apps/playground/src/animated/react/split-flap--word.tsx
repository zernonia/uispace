/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { SplitFlap } from '@registry/react/split-flap'
import { boards, boardHello } from '../items'

export function Example() {
  const [at, setAt] = useState(0)
  return (
    <SplitFlap lines={boardHello} label={'Greeting'} />
  )
}
