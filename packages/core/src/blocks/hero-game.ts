// Hero with a game in it: tap numbers until they make ten. The ten-frame fills with each number's
// colour; just right cheers and deals the next round, too much wobbles and gives the last one back.
import { animate } from 'animejs'
import { define } from '../define'
import { timing } from '../motion'

type Options = {
  heading: string; subheading?: string; primary?: string; secondary?: string; note?: string
  /** What the numbers must make. */
  goal?: number
  /** The numbers of each round. */
  rounds: number[][]
  /** Said when a round is right, in turn; `{sum}` is filled in, e.g. "6 + 4". */
  cheers?: string[]
  prompt?: string; over?: string
  onAction?: (e: { action: 'primary' | 'secondary' }) => void
  onWin?: (e: { round: number; numbers: number[] }) => void
}
const still = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export function createHeroGame(options: Options) {
  let root: HTMLElement | undefined
  let timer: ReturnType<typeof setTimeout> | undefined
  return define(options, {
    props: ['heading', 'subheading', 'primary', 'secondary', 'note', 'goal', 'rounds', 'cheers', 'prompt', 'over'],
    defaults: { primary: 'Play free', goal: 10, prompt: 'Make {goal}', over: 'Too many! Try another one.', cheers: ['{sum} makes {goal}. Nice!'] },
    local: { round: 0, picks: [] as number[], stars: 0, won: false, over: false },
    reveal: 0.15,
    view: (p, l) => {
      const goal = p.goal ?? 10
      const rounds = p.rounds ?? []
      const numbers = rounds[l.round % Math.max(1, rounds.length)] ?? []
      const chosen = l.picks.map((i) => numbers[i])
      const sum = chosen.reduce((a, b) => a + b, 0)
      const fill = l.picks.flatMap((i) => Array.from({ length: numbers[i] }, () => i % 5))
      const cheers = p.cheers ?? []
      const say = (t: string) => t.replaceAll('{goal}', `${goal}`).replaceAll('{sum}', chosen.join(' + '))
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '', primary: p.primary ?? '', secondary: p.secondary ?? '', note: p.note ?? '',
        prompt: say(p.prompt ?? ''), stars: l.stars, starsLabel: `${l.stars} ${l.stars === 1 ? 'star' : 'stars'}`, won: l.won, sum,
        cells: Array.from({ length: goal }, (_, i) => ({ id: `${i}`, c: `${fill[i] ?? 0}`, on: i < fill.length })),
        numbers: numbers.map((n, i) => ({ id: `${l.round}-${i}`, i, n, c: `${i % 5}`, on: l.picks.includes(i) })),
        message: l.won ? say(cheers[l.round % Math.max(1, cheers.length)] ?? '') : l.over ? say(p.over ?? '') : chosen.length > 1 ? `${chosen.join(' + ')} = ${sum}` : chosen.length ? `${sum}` : '',
      }
    },
    actions: (ctx) => ({
      /** Put a number in, or take it back out. */
      tap(i: number) {
        const l = ctx.local()
        if (l.won) return
        const p = ctx.props()
        const goal = p.goal ?? 10
        const numbers = p.rounds[l.round % p.rounds.length]
        clearTimeout(timer)
        const picks = l.picks.includes(i) ? l.picks.filter((x) => x !== i) : [...l.picks, i]
        const sum = picks.reduce((a, x) => a + numbers[x], 0)
        if (sum > goal) {
          ctx.update({ over: true })
          const frame = root?.querySelector<HTMLElement>('[data-slot="hero-game-frame"]')
          if (frame && !still()) animate(frame, { rotate: [0, -2.5, 2.5, -1.5, 1.5, 0], ...timing({ duration: 460, ease: 'outQuad' }, frame) })
          return
        }
        const won = sum === goal
        ctx.update({ picks, over: false, won, stars: l.stars + (won ? 1 : 0) })
        if (!won) return
        ctx.emit('win', { round: l.round, numbers: picks.map((x) => numbers[x]) })
        timer = setTimeout(() => ctx.update({ round: ctx.local().round + 1, picks: [], won: false }), 1900)
      },
      act(action: 'primary' | 'secondary') { ctx.emit('action', { action }) },
    }),
    mount: (el) => { root = el; return () => clearTimeout(timer) },
  })
}
