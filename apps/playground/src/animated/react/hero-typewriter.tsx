/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HeroTypewriter } from '@registry/react/hero-typewriter'
import { useLog } from '../../components/react/log'
import { heroWords, logoNames } from '../items'

export function Example() {
  const log = useLog()
  return (
    <HeroTypewriter subheading={'Motion-first components for React, Vue, Svelte, Solid, Angular and the web.'} lead={'Interfaces that'} words={heroWords} logos={logoNames} onAction={(e) => log(`Pressed ${e.action}`)} />
  )
}
