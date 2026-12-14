// An emoji picker: search, category tabs whose marker slides to the section in view, a grid you
// can move through with the arrow keys, a preview of the emoji under the pointer, and the ones
// you picked kept at the top as "Recent".
import { define } from '../define'

export interface EmojiItem { e: string; n: string }
export interface EmojiCategory { id: string; label: string; icon: string; items: EmojiItem[] }
type Options = {
  categories?: EmojiCategory[]
  recent?: string[]
  columns?: number
  placeholder?: string
  onPick?: (e: { emoji: string; name: string }) => void
}

const pack = (s: string): EmojiItem[] => s.split('|').map((x) => { const [e, n] = x.split(':'); return { e, n } })

/** A compact set of common emoji, so the picker works with no data of its own. */
export const EMOJI: EmojiCategory[] = [
  { id: 'smileys', label: 'Smileys', icon: '😀', items: pack('😀:grinning|😃:smiley|😄:smile|😁:grin|😆:laughing|😅:sweat smile|🤣:rolling on the floor laughing|😂:tears of joy|🙂:slightly smiling|🙃:upside down|😉:wink|😊:blush|😇:innocent|🥰:smiling with hearts|😍:heart eyes|🤩:star struck|😘:kiss|😋:yum|😛:tongue out|😜:winking tongue|🤪:zany|🤗:hug|🤭:hand over mouth|🤫:shush|🤔:thinking|🤨:raised eyebrow|😐:neutral|😑:expressionless|😶:no mouth|😏:smirk|😒:unamused|🙄:eye roll|😬:grimace|😌:relieved|😔:pensive|😪:sleepy|😴:sleeping|😷:mask|🤒:thermometer|🤯:mind blown|🥳:party face|😎:sunglasses|🤓:nerd|🧐:monocle|😕:confused|😟:worried|😮:open mouth|😲:astonished|🥺:pleading|😢:cry|😭:sob|😱:scream|😤:huff|😡:angry|🤬:cursing|💀:skull|💩:poop|🤡:clown|👻:ghost|👽:alien|🤖:robot') },
  { id: 'people', label: 'People', icon: '👋', items: pack('👋:wave|🤚:raised back of hand|✋:raised hand|🖖:vulcan salute|👌:ok|🤌:pinched fingers|✌️:victory|🤞:fingers crossed|🤟:love you|🤘:rock on|🤙:call me|👈:point left|👉:point right|👆:point up|👇:point down|👍:thumbs up|👎:thumbs down|✊:raised fist|👊:fist bump|👏:clap|🙌:raised hands|👐:open hands|🤝:handshake|🙏:pray|✍️:writing|💪:muscle|🧠:brain|👀:eyes|👶:baby|🧒:child|🧑:person|👩:woman|👨:man|🧓:older person|👩‍💻:woman technologist|👨‍💻:man technologist|🧑‍🎨:artist|🧑‍🚀:astronaut|🦸:superhero|🧙:mage|💃:dancer|🕺:man dancing|🏃:running|🧘:yoga') },
  { id: 'nature', label: 'Animals & nature', icon: '🐶', items: pack('🐶:dog|🐱:cat|🐭:mouse|🐹:hamster|🐰:rabbit|🦊:fox|🐻:bear|🐼:panda|🐨:koala|🐯:tiger|🦁:lion|🐮:cow|🐷:pig|🐸:frog|🐵:monkey|🐔:chicken|🐧:penguin|🐦:bird|🦆:duck|🦉:owl|🦋:butterfly|🐝:bee|🐞:ladybug|🐢:turtle|🐍:snake|🐙:octopus|🐠:fish|🐬:dolphin|🐳:whale|🦈:shark|🌵:cactus|🌲:evergreen|🌴:palm tree|🌱:seedling|🍀:four leaf clover|🍁:maple leaf|🌸:cherry blossom|🌻:sunflower|🌹:rose|🌷:tulip|🌙:moon|⭐:star|🌈:rainbow|☀️:sun|⛅:sun behind cloud|🌧️:rain|❄️:snowflake|🔥:fire|💧:droplet|🌊:wave') },
  { id: 'food', label: 'Food & drink', icon: '🍔', items: pack('🍏:green apple|🍎:apple|🍐:pear|🍊:orange|🍋:lemon|🍌:banana|🍉:watermelon|🍇:grapes|🍓:strawberry|🫐:blueberries|🍒:cherries|🍑:peach|🥭:mango|🍍:pineapple|🥥:coconut|🥑:avocado|🍆:eggplant|🥕:carrot|🌽:corn|🌶️:hot pepper|🥐:croissant|🍞:bread|🧀:cheese|🥚:egg|🥞:pancakes|🥓:bacon|🍔:burger|🍟:fries|🍕:pizza|🌮:taco|🌯:burrito|🥗:salad|🍜:noodles|🍣:sushi|🍱:bento|🍛:curry|🍚:rice|🍦:ice cream|🍩:doughnut|🍪:cookie|🎂:birthday cake|🍫:chocolate|☕:coffee|🍵:tea|🧋:bubble tea|🥤:soft drink|🍺:beer|🍷:wine|🥂:cheers') },
  { id: 'activity', label: 'Activities', icon: '⚽', items: pack('⚽:soccer|🏀:basketball|🏈:football|⚾:baseball|🎾:tennis|🏐:volleyball|🏓:ping pong|🏸:badminton|🥊:boxing|⛳:golf|🏹:archery|🎣:fishing|🛹:skateboard|⛷️:skier|🏂:snowboarder|🏄:surfer|🚴:cyclist|🏆:trophy|🥇:gold medal|🎯:bullseye|🎮:video game|🎲:dice|🧩:puzzle|♟️:chess|🎨:palette|🎬:clapper|🎤:microphone|🎧:headphones|🎸:guitar|🎹:piano|🥁:drum|🎉:party|🎊:confetti|🎈:balloon|🎁:gift') },
  { id: 'travel', label: 'Travel & places', icon: '✈️', items: pack('🚗:car|🚕:taxi|🚌:bus|🏎️:race car|🚓:police car|🚑:ambulance|🚒:fire engine|🚲:bicycle|🛵:scooter|🏍️:motorcycle|🚂:train|🚇:metro|✈️:airplane|🚀:rocket|🛸:ufo|🚁:helicopter|⛵:sailboat|🚢:ship|⚓:anchor|🗺️:map|🧭:compass|🏔️:mountain|🏕️:camping|🏖️:beach|🏝️:island|🏙️:city|🌉:bridge at night|🗼:tower|🗽:statue of liberty|🏠:house|🏢:office|🏰:castle|⛺:tent|🎡:ferris wheel|🎢:roller coaster') },
  { id: 'objects', label: 'Objects', icon: '💡', items: pack('⌚:watch|📱:phone|💻:laptop|⌨️:keyboard|🖥️:desktop|🖨️:printer|🖱️:mouse|💾:floppy disk|📷:camera|🎥:movie camera|📺:tv|🔦:flashlight|💡:light bulb|🔋:battery|🔌:plug|💸:money with wings|💰:money bag|💳:credit card|💎:gem|🔧:wrench|🔨:hammer|⚙️:gear|🧲:magnet|🔬:microscope|🔭:telescope|📡:satellite dish|💊:pill|🧪:test tube|🔑:key|🔒:locked|📦:package|✉️:envelope|📮:postbox|📝:memo|📅:calendar|📌:pushpin|📎:paperclip|✂️:scissors|📚:books|🔖:bookmark') },
  { id: 'symbols', label: 'Symbols', icon: '❤️', items: pack('❤️:red heart|🧡:orange heart|💛:yellow heart|💚:green heart|💙:blue heart|💜:purple heart|🖤:black heart|🤍:white heart|💔:broken heart|💯:hundred|✅:check mark|☑️:ballot box|✔️:check|❌:cross mark|⚠️:warning|🚫:prohibited|❓:question|❗:exclamation|💤:zzz|💬:speech bubble|💭:thought bubble|🔔:bell|🎵:music note|➕:plus|➖:minus|➗:divide|✖️:multiply|♾️:infinity|🔁:repeat|▶️:play|⏸️:pause|⏹️:stop|🔴:red circle|🟢:green circle|🔵:blue circle|⭕:circle|✨:sparkles|⚡:zap|🆕:new|🆗:ok button|🆒:cool') },
]

const MAX_RECENT = 16

export function createEmojiPicker(options: Options) {
  // The picker's root, for scrolling a section into view and moving focus (set in mount).
  let root: HTMLElement | undefined
  const grid = () => root?.querySelector<HTMLElement>('[data-slot=emoji-picker-grid]') ?? undefined

  type Local = { q: string; active: string; tab: string; recent: string[] | null; picked: string }
  const view = (p: Options, l: Local) => {
      const cats = p.categories?.length ? p.categories : EMOJI
      const names = new Map(cats.flatMap((c) => c.items.map((x) => [x.e, x.n] as const)))
      const recent = (l.recent ?? p.recent ?? []).filter((e) => names.has(e))
      const q = l.q.trim().toLowerCase()
      const all = cats.flatMap((c) => c.items)
      const sections = q
        ? [{ id: 'results', label: 'Results', items: all.filter((x) => x.n.includes(q) || x.e === q) }]
        : [...(recent.length ? [{ id: 'recent', label: 'Recent', items: recent.map((e) => ({ e, n: names.get(e)! })) }] : []), ...cats.map((c) => ({ id: c.id, label: c.label, items: c.items }))]
      // One running index across sections, for arrow keys and the roving tab stop.
      let i = 0
      const shown = sections.filter((s) => s.items.length).map((s) => ({
        id: s.id,
        label: s.label,
        items: s.items.map((x) => {
          const id = `${s.id}:${x.e}`
          return { id, e: x.e, n: x.n, i: i++, on: false, picked: l.picked === id }
        }),
      }))
      const flat = shown.flatMap((s) => s.items)
      const active = flat.find((x) => x.id === l.active) ?? flat[0]
      if (active) active.on = true
      const tabIds = [...(recent.length && !q ? ['recent'] : []), ...cats.map((c) => c.id)]
      const current = q ? '' : l.tab || tabIds[0]
      const tabs = [
        ...(recent.length && !q ? [{ id: 'recent', label: 'Recent', icon: '🕘' }] : []),
        ...cats.map((c) => ({ id: c.id, label: c.label, icon: c.icon })),
      ].map((t, i) => ({ ...t, i, on: t.id === current }))
      const at = Math.max(0, tabs.findIndex((t) => t.on))
      return {
        placeholder: p.placeholder ?? 'Search emoji',
        columns: p.columns ?? 8,
        q: l.q,
        searching: !!q,
        tabs,
        tab: at,
        sections: shown,
        none: !flat.length,
        preview: active ? active.e : '',
        previewName: active ? active.n : '',
        count: flat.length,
      }
  }

  return define(options, {
    props: ['categories', 'recent', 'columns', 'placeholder'],
    defaults: { columns: 8, placeholder: 'Search emoji' },
    local: { q: '', active: '', tab: '', recent: null, picked: '' } as Local,
    view,
    actions: (ctx) => {
      const now = () => view(ctx.props(), ctx.local())
      const flat = () => now().sections.flatMap((s) => s.items)
      const focusActive = () => requestAnimationFrame(() => root?.querySelector<HTMLElement>('[data-slot=emoji-picker-emoji][data-active]')?.focus({ preventScroll: false }))
      return {
        search(q: string) {
          ctx.update({ q, active: '' })
          grid()?.scrollTo({ top: 0 })
        },
        /** Scroll to a category; its tab marker slides there. */
        go(id: string) {
          ctx.update({ tab: id })
          const g = grid()
          const sec = g?.querySelector<HTMLElement>(`[data-section="${id}"]`)
          if (g && sec) g.scrollTo({ top: sec.offsetTop - g.offsetTop, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
        },
        hover(id: string) {
          if (ctx.local().active !== id) ctx.update({ active: id })
        },
        pick(id: string) {
          const x = flat().find((x) => x.id === id)
          if (!x) return
          const l = ctx.local()
          const was = l.recent ?? ctx.props().recent ?? []
          ctx.update({ active: id, picked: id, recent: [x.e, ...was.filter((e) => e !== x.e)].slice(0, MAX_RECENT) })
          ctx.emit('pick', { emoji: x.e, name: x.n })
          setTimeout(() => { if (ctx.local().picked === id) ctx.update({ picked: '' }) }, 450)
        },
        /** Move the highlight by a step (arrow keys), staying in the grid. */
        move(step: number, focus = true) {
          const list = flat()
          if (!list.length) return
          const now = list.findIndex((x) => x.id === ctx.local().active)
          const next = list[Math.min(list.length - 1, Math.max(0, (now < 0 ? 0 : now) + step))]
          ctx.update({ active: next.id })
          if (focus) focusActive()
        },
        /** The section at the top of the grid becomes the current tab (while scrolling). */
        spy(id: string) {
          if (ctx.local().tab !== id) ctx.update({ tab: id })
        },
      }
    },
    mount(el, ctx, actions) {
      root = el
      // Listeners sit on the root and find the part an event came from, so parts can be
      // arranged freely, and can appear later (in a popover) or not at all.
      const search = () => el?.querySelector<HTMLInputElement>('[data-slot=emoji-picker-search]') ?? undefined
      const isSearch = (t: EventTarget | null) => (t as Element | null)?.matches?.('[data-slot=emoji-picker-search]') ?? false
      const inGrid = (t: EventTarget | null) => !!(t as Element | null)?.closest?.('[data-slot=emoji-picker-grid]')
      const cols = () => ctx.props().columns ?? 8
      const onInput = (e: Event) => {
        if (isSearch(e.target)) actions.search((e.target as HTMLInputElement).value)
      }
      const onKey = (e: KeyboardEvent) => {
        if (isSearch(e.target)) {
          if (e.key === 'ArrowDown') { e.preventDefault(); actions.move(0) }
          if (e.key === 'Enter') {
            e.preventDefault()
            const first = view(ctx.props(), ctx.local()).sections[0]?.items[0]
            if (first) actions.pick(first.id)
          }
          return
        }
        if (!inGrid(e.target)) return
        const steps: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols(), ArrowUp: -cols(), Home: -1e6, End: 1e6 }
        if (e.key in steps) { e.preventDefault(); actions.move(steps[e.key]) }
        if (e.key === 'ArrowUp' && view(ctx.props(), ctx.local()).sections[0]?.items.slice(0, cols()).some((x) => x.on)) search()?.focus()
      }
      let frame = 0
      // Scroll doesn't bubble, so this listens in the capture phase.
      const onScroll = (e: Event) => {
        const g = grid()
        if (e.target !== g || frame || ctx.local().q.trim()) return
        frame = requestAnimationFrame(() => {
          frame = 0
          const secs = [...g.querySelectorAll<HTMLElement>('[data-section]')]
          const top = g.scrollTop + 24
          const at = secs.filter((s) => s.offsetTop - g.offsetTop <= top).pop() ?? secs[0]
          if (at) actions.spy(at.dataset.section!)
        })
      }
      el?.addEventListener('input', onInput)
      el?.addEventListener('keydown', onKey)
      el?.addEventListener('scroll', onScroll, { capture: true, passive: true })
      return () => {
        el?.removeEventListener('input', onInput)
        el?.removeEventListener('keydown', onKey)
        el?.removeEventListener('scroll', onScroll, { capture: true })
        cancelAnimationFrame(frame)
        root = undefined
      }
    },
  })
}
