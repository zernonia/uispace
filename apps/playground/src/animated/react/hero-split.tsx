/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HeroSplit } from '@registry/react/hero-split'
import { useLog } from '../../components/react/log'
import { heroPoints, splitPhoto } from '../items'

export function Example() {
  const log = useLog()
  return (
    <HeroSplit title={'Ship the interface your product deserves'} subtitle={'Copy a block, keep the motion. Every piece works in six frameworks.'} points={heroPoints} cta={'Start building'} image={splitPhoto} alt={'A bright studio with desks behind glass'} onAction={(e) => log('Started')} />
  )
}
