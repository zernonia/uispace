/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HeroGame } from '@registry/react/hero-game'
import { useLog } from '../../components/react/log'
import { gameRounds, gameCheers } from '../items'

export function Example() {
  const log = useLog()
  return (
    <HeroGame heading={'Maths that feels like playing'} subheading={'Ten-minute games about numbers, shapes and patterns, for ages 4 to 11. Try this one.'} primary={'Play free'} secondary={'For schools'} note={'No ads. No streaks. No shouting.'} rounds={gameRounds} cheers={gameCheers} onAction={(e) => log(`Clicked ${e.action}`)} onWin={(e) => log(`${e.numbers.join(" + ")} makes ten`)} />
  )
}
