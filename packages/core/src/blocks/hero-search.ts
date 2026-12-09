// A search-first hero: the placeholder types out example searches one after another until you
// focus the field, and popular searches below fill it in.
import { define } from '../define'

type Options = { heading: string; subheading?: string; examples?: string[]; popular?: string[]; button?: string; onSearch?: (e: { query: string }) => void }

export function createHeroSearch(options: Options) {
  let root: HTMLElement | undefined
  let timer: ReturnType<typeof setTimeout> | undefined
  return define(options, {
    props: ['heading', 'subheading', 'examples', 'popular', 'button'],
    defaults: { subheading: '', examples: [], popular: [], button: 'Search' },
    local: { hint: '', searched: '' },
    reveal: 0.2,
    view: (p, l) => ({
      heading: p.heading ?? '', subheading: p.subheading ?? '', button: p.button ?? '',
      hint: l.hint || 'Search…', searched: l.searched,
      popular: (p.popular ?? []).map((q, i) => ({ id: q, q, i })),
    }),
    actions: (ctx) => ({
      pick(query: string) {
        const input = root?.querySelector<HTMLInputElement>('input[type="search"]')
        if (input) input.value = query
        ctx.update({ searched: query })
        ctx.emit('search', { query })
      },
    }),
    mount(el, ctx) {
      root = el
      if (!el) return
      const input = el.querySelector<HTMLInputElement>('input[type="search"]')
      let ex = 0
      let ch = 0
      let back = false
      const still = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
      // Types an example, waits, deletes it, moves to the next.
      const step = () => {
        const list = ctx.props().examples ?? []
        if (!list.length) return
        const word = list[ex % list.length]
        if (still) {
          ctx.update({ hint: word })
          ex++
          timer = setTimeout(step, 2600)
          return
        }
        if (document.activeElement === input || input?.value) {
          timer = setTimeout(step, 600)
          return
        }
        ch += back ? -1 : 1
        ctx.update({ hint: word.slice(0, ch) })
        let wait = back ? 28 : 55
        if (!back && ch >= word.length) { back = true; wait = 1600 }
        else if (back && ch <= 0) { back = false; ex++; wait = 300 }
        timer = setTimeout(step, wait)
      }
      timer = setTimeout(step, 500)
      const submit = (e: Event) => {
        e.preventDefault()
        const query = (input?.value ?? '').trim()
        if (!query) { input?.focus(); return }
        ctx.update({ searched: query })
        ctx.emit('search', { query })
      }
      el.addEventListener('submit', submit)
      return () => {
        clearTimeout(timer)
        el.removeEventListener('submit', submit)
      }
    },
  })
}
