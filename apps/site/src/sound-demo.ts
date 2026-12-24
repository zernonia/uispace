// The Sound page's console: packs, every cue, and the wave of whatever was heard last.
import { listenHere, packId, setPack, soundEngine, type PackId } from './site-sound'
import { small, waveOf } from './docs-sound'

const still = matchMedia('(prefers-reduced-motion: reduce)')

export function mountSoundDemo(view: HTMLElement) {
  const root = view.querySelector<HTMLElement>('[data-snd]')
  if (!root) return
  const stage = [...root.querySelector('[data-snd-stage]')!.children] as HTMLElement[]
  const cueName = root.querySelector('[data-snd-cue]')!, from = root.querySelector('[data-snd-from]')!
  const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

  const draw = (cue: string) => {
    const wave = waveOf(packId(), cue)
    stage.forEach((bar, i) => {
      bar.style.setProperty('--v', wave[i].toFixed(2))
      if (still.matches) return
      for (const a of bar.getAnimations()) a.cancel()
      // Each bar lights as the sound reaches it: the strip is as long as the sound, 0.72 s.
      bar.animate([{ transform: 'scaleY(.06)', opacity: 0.35 }, { transform: 'scaleY(1.12)', opacity: 1, offset: 0.35 }, { transform: 'none', opacity: 1 }], { duration: 260, delay: i * 10, easing: 'ease-out', fill: 'backwards' })
    })
  }
  const showPack = () => {
    for (const b of root.querySelectorAll<HTMLElement>('[data-snd-pack]')) b.setAttribute('aria-pressed', String(b.dataset.sndPack === packId()))
    for (const b of root.querySelectorAll<HTMLElement>('[data-snd-play]')) {
      const wave = small(waveOf(packId(), b.dataset.sndPlay!))
      ;[...b.querySelector('.snd-mini')!.children].forEach((bar, i) => (bar as HTMLElement).style.setProperty('--v', wave[i].toFixed(2)))
    }
  }
  showPack()

  let preview: ReturnType<typeof setTimeout>[] = []
  const stop = listenHere((cue, element) => {
    cueName.textContent = cap(cue)
    from.textContent = element?.closest('.snd-try article')?.querySelector('a')?.textContent ?? (element ? 'this page' : cap(packId()))
    draw(cue)
  })
  void soundEngine() // ready before the first press
  const click = async (e: Event) => {
    const b = (e.target as Element).closest<HTMLElement>('button')
    if (!b) return
    if (b.dataset.sndPlay) (await soundEngine()).play(b.dataset.sndPlay as 'tap')
    if (b.dataset.sndPack) {
      preview.forEach(clearTimeout)
      await setPack(b.dataset.sndPack as PackId)
      showPack()
      const sound = await soundEngine()
      // A taste of the pack: a press, a switch, something opening, and good news.
      preview = (['tap', 'on', 'open', 'success'] as const).map((c, i) => setTimeout(() => sound.play(c), [0, 340, 860, 1420][i]))
    }
  }
  root.addEventListener('click', click)
  return () => {
    preview.forEach(clearTimeout)
    root.removeEventListener('click', click)
    stop()
  }
}
