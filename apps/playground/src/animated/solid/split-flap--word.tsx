// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { SplitFlap } from '@registry/solid/split-flap'
import { boards, boardHello } from '../items'

export function Example() {
  const [at, setAt] = createSignal(0)
  return (
    <SplitFlap lines={boardHello} label={'Greeting'} />
  )
}
