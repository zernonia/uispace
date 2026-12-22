// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHeroGame, type HeroGameElement } from '@registry/web/hero-game'
import { log } from '../../components/web/log'
import { gameRounds, gameCheers } from '../items'

export function mount(root: HTMLElement) {
  defineHeroGame()

  const el = document.createElement('us-hero-game') as HeroGameElement
  const apply = () => {
    el.heading = 'Maths that feels like playing'
    el.subheading = 'Ten-minute games about numbers, shapes and patterns, for ages 4 to 11. Try this one.'
    el.primary = 'Play free'
    el.secondary = 'For schools'
    el.note = 'No ads. No streaks. No shouting.'
    el.rounds = gameRounds
    el.cheers = gameCheers
  }
  apply()

  el.addEventListener('action', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Clicked ${e.action}`)
  })
  el.addEventListener('win', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.numbers.join(" + ")} makes ten`)
  })
  root.append(el)
}
