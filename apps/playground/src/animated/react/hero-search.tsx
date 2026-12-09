/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HeroSearch } from '@registry/react/hero-search'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <HeroSearch heading={'Find the component you’re picturing'} subheading={'Search 240 motion-first components, blocks and templates by what they do, not what they’re called.'} examples={['a card that flips on hover', 'pricing with a yearly toggle', 'a sheet you can fling away', 'confetti on success']} popular={['Pricing', 'Hero', 'Dashboard', 'Charts', 'Login']} onSearch={(e) => log(`Searched “${e.query}”`)} />
  )
}
