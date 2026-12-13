// A video player with its own controls: a big play button that shrinks away, a scrubber you
// click or drag, time, mute and full screen. Without a source it plays a stand-in clock, so the
// controls can be tried.
import { define } from '../define'

type Options = { src?: string; poster?: string; caption?: string; captions?: string; captionsLang?: string; duration?: number; onPlayChange?: (e: { playing: boolean }) => void }
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

export function createVideoPlayer(options: Options) {
  let video: HTMLVideoElement | null = null
  let fake: ReturnType<typeof setInterval> | undefined
  return define(options, {
    props: ['src', 'poster', 'caption', 'captions', 'captionsLang', 'duration'],
    defaults: { duration: 94, caption: '' },
    local: { playing: false, time: 0, length: 0, muted: false, started: false },
    view: (p, l) => {
      const length = l.length || p.duration || 0
      return {
        src: p.src ?? '', poster: p.poster ?? '', caption: p.caption ?? '', hasSrc: !!p.src, captions: p.captions ?? '', captionsLang: p.captionsLang ?? 'en',
        playing: l.playing, started: l.started, muted: l.muted,
        label: l.playing ? 'Pause' : 'Play', muteLabel: l.muted ? 'Unmute' : 'Mute',
        progress: `${length ? Math.min(100, (l.time / length) * 100) : 0}%`,
        now: clock(l.time), total: clock(length), valueText: `${clock(l.time)} of ${clock(length)}`,
        max: Math.round(length), value: Math.round(l.time),
      }
    },
    actions: (ctx) => {
      const setPlaying = (playing: boolean) => {
        ctx.update({ playing, started: ctx.local().started || playing })
        ctx.emit('playChange', { playing })
      }
      const seek = (t: number) => {
        const length = ctx.local().length || ctx.props().duration || 0
        const time = Math.max(0, Math.min(length, t))
        if (video && ctx.props().src) video.currentTime = time
        ctx.update({ time })
      }
      return {
        toggle() {
          const on = !ctx.local().playing
          if (video && ctx.props().src) {
            if (on) void video.play().catch(() => setPlaying(false))
            else video.pause()
          } else {
            clearInterval(fake)
            if (on) {
              if (ctx.local().time >= (ctx.props().duration ?? 94)) ctx.update({ time: 0 })
              fake = setInterval(() => {
                const t = ctx.local().time + 0.25
                if (t >= (ctx.props().duration ?? 94)) { clearInterval(fake); ctx.update({ time: ctx.props().duration ?? 94 }); setPlaying(false) }
                else ctx.update({ time: t })
              }, 250)
            }
            setPlaying(on)
          }
        },
        mute() {
          const muted = !ctx.local().muted
          if (video) video.muted = muted
          ctx.update({ muted })
        },
        fullscreen() {
          const root = video?.closest('[data-slot=video-player]') as HTMLElement | null
          if (document.fullscreenElement) void document.exitFullscreen()
          else void root?.requestFullscreen?.()
        },
        seek,
        skip(by: number) {
          seek(ctx.local().time + by)
        },
      }
    },
    mount(el, ctx, actions) {
      if (!el) return
      video = el.querySelector('video')
      if (video) video.playsInline = true
      const bar = el.querySelector<HTMLElement>('[data-slot=video-player-scrubber]')
      const on = (n: string, f: () => void) => { video?.addEventListener(n, f); return () => video?.removeEventListener(n, f) }
      const offs = [
        on('timeupdate', () => ctx.update({ time: video!.currentTime })),
        on('loadedmetadata', () => ctx.update({ length: video!.duration })),
        on('play', () => { ctx.update({ playing: true, started: true }); ctx.emit('playChange', { playing: true }) }),
        on('pause', () => { ctx.update({ playing: false }); ctx.emit('playChange', { playing: false }) }),
      ]
      const at = (e: PointerEvent) => {
        const r = bar!.getBoundingClientRect()
        actions.seek(((e.clientX - r.left) / r.width) * (ctx.local().length || ctx.props().duration || 0))
      }
      const down = (e: PointerEvent) => { bar!.setPointerCapture(e.pointerId); at(e) }
      const move = (e: PointerEvent) => { if (bar!.hasPointerCapture(e.pointerId)) at(e) }
      const key = (e: KeyboardEvent) => {
        const by = e.key === 'ArrowRight' ? 5 : e.key === 'ArrowLeft' ? -5 : 0
        if (by) { e.preventDefault(); actions.skip(by) }
        if (e.key === 'Home') { e.preventDefault(); actions.seek(0) }
        if (e.key === 'End') { e.preventDefault(); actions.seek(Infinity) }
      }
      bar?.addEventListener('pointerdown', down)
      bar?.addEventListener('pointermove', move)
      bar?.addEventListener('keydown', key)
      return () => {
        offs.forEach((f) => f())
        bar?.removeEventListener('pointerdown', down)
        bar?.removeEventListener('pointermove', move)
        bar?.removeEventListener('keydown', key)
        clearInterval(fake)
      }
    },
  })
}
