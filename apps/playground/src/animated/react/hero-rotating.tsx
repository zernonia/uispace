/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HeroRotating } from '@registry/react/hero-rotating'
import { useLog } from '../../components/react/log'
import { heroWords } from '../items'

export function Example() {
  const log = useLog()
  return (
    <HeroRotating title={'Build interfaces that'} words={heroWords} subtitle={'Components with real springs and gestures, for React, Vue, Svelte, Solid, Angular and the web.'} secondary={'Read the docs'} onAction={(e) => log(`Clicked ${e.action}`)} />
  )
}
