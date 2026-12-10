/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HeroCentered } from '@registry/react/hero-centered'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <HeroCentered badge={'Page templates are here'} title={'Motion that feels native, in every framework'} subtitle={'One behaviour core and generated adapters for React, Vue, Svelte, Solid, Angular and Web Components.'} primary={'Browse components'} secondary={'Read the docs'} onAction={(e) => log(`Clicked ${e.action}`)} />
  )
}
