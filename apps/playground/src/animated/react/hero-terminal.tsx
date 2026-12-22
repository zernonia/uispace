/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HeroTerminal } from '@registry/react/hero-terminal'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <HeroTerminal badge={'v1.0 is out'} title={'Motion-first components for every framework'} subtitle={'One install, six frameworks. Springs, gestures and physics that feel the same everywhere.'} command={'npx uispace add pricing-toggle'} output={'Ready. Import the component and press save.'} onCopy={(e) => log(`Copied ${e.command}`)} onStart={(e) => log('Get started')} />
  )
}
