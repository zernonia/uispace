// Clip timeline: tracks of clips to drag, trim, split and play through, as a video or sound editor has.
// Clips snap to each other's ends and to the playhead, and never lie over one another.
import { bindDrag } from '@ui-sdk/core'
import { clamp } from '../physics'
import { store } from '../store'

export interface TimelineTrack { id: string; label: string; color?: string; icon?: string }
export interface TimelineClip {
  id: string
  track: string
  start: number
  length: number
  label: string
  /** A picture repeated along the clip, like a strip of film. */
  image?: string
  /** Draw a sound wave in it. */
  wave?: boolean
  /** How far into its source it begins, and how long the source is: it can't be pulled out past either. */
  offset?: number
  source?: number
}
type Options = {
  tracks: TimelineTrack[]
  clips: TimelineClip[]
  duration: number
  time?: number
  snap?: boolean
  label?: string
  onChange?: (e: { clips: TimelineClip[] }) => void
  onTimeChange?: (e: { time: number; playing: boolean }) => void
  onSelect?: (e: { clip: TimelineClip | null }) => void
}
const LEAST = 0.2
const near = (t: number) => Math.round(t * 100) / 100
const clock = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}.${Math.floor((t % 1) * 10)}`

/** Where a clip can go on its track, as near `start` as there is room: the others don't move. */
export function placeClip(clips: TimelineClip[], clip: TimelineClip, start: number): number {
  const others = clips.filter((c) => c.id !== clip.id && c.track === clip.track).sort((a, b) => a.start - b.start)
  let from = 0, best = NaN
  for (const to of [...others.map((c) => c.start), Infinity]) {
    if (to - from >= clip.length - 0.001) { const at = clamp(start, from, to - clip.length); if (Number.isNaN(best) || Math.abs(at - start) < Math.abs(best - start)) best = at }
    const next = others.shift()
    if (next) from = Math.max(from, next.start + next.length)
  }
  return near(best)
}

// The same wave for the same clip, wherever it is cut: drawn from its source time, not its place.
const waveOf = (c: TimelineClip) => {
  let seed = 0
  for (const ch of c.id.replace(/~\d+$/, '')) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0
  const from = c.offset ?? 0, n = Math.max(2, Math.round(c.length * 8)), out: string[] = []
  for (let i = 0; i < n; i++) {
    const t = Math.round((from + (i / n) * c.length) * 8) + seed % 97
    const loud = 0.28 + 0.72 * Math.abs(Math.sin(t * 0.37) * Math.sin(t * 0.113 + seed) * 0.6 + Math.sin(t * 1.7) * 0.4)
    out.push(`M${((i + 0.5) / n * 100).toFixed(2)} ${(50 - loud * 42).toFixed(1)}V${(50 + loud * 42).toFixed(1)}`)
  }
  return out.join('')
}

export function createClipTimeline(options: Options) {
  let opts = options
  let clips = (options.clips ?? []).map((c) => ({ ...c }))
  let time = options.time ?? 0
  let zoom = 1
  let wide = 0
  let playing = false
  let picked = ''
  let held: { id: string; how: 'move' | 'start' | 'end' } | null = null
  let guide: number | null = null
  let snapping = options.snap !== false
  let root: HTMLElement | undefined
  let frame = 0
  let made = 0
  let sizes: ResizeObserver | undefined
  let stopDrag: (() => void) | undefined
  const tracks = () => opts.tracks ?? []
  const long = () => Math.max(1, opts.duration ?? 10, ...clips.map((c) => c.start + c.length))
  // At rest the whole of it fits; zooming makes a second wider.
  const pace = () => ((wide || 640) / long()) * zoom
  const view = () => {
    const px = pace(), total = long()
    const gaps = [0.1, 0.25, 0.5, 1, 2, 5, 10, 15, 30, 60, 120, 300]
    const gap = gaps.find((g) => g * px >= 56) ?? 600
    return {
      label: opts.label ?? 'Timeline', wide: `${(total * px).toFixed(1)}px`, head: `${(time * px).toFixed(2)}px`, guide: guide === null ? '' : `${(guide * px).toFixed(2)}px`, playing, snapping, zoom: Math.round(zoom * 100), picked,
      clock: clock(time), total: clock(total), now: near(time), max: near(total), said: `${time.toFixed(1)} seconds`, canZoomOut: zoom > 1.01, canZoomIn: zoom < 15.9,
      canSplit: clips.some((c) => (picked ? c.id === picked : true) && time > c.start + LEAST && time < c.start + c.length - LEAST),
      marks: Array.from({ length: Math.floor(total / gap + 0.001) + 1 }, (_, i) => ({ id: i, x: `${(i * gap * px).toFixed(1)}px`, text: gap < 1 ? `${near(i * gap)}s` : `${Math.floor((i * gap) / 60)}:${String(Math.round((i * gap) % 60)).padStart(2, '0')}` })),
      tracks: tracks().map((t) => ({
        id: t.id, label: t.label, color: t.color ?? 'var(--ui-primary)', icon: t.icon ?? '',
        clips: clips.filter((c) => c.track === t.id).sort((a, b) => a.start - b.start).map((c) => ({ id: c.id, label: c.label, image: c.image ? `url("${c.image}")` : '', wave: c.wave ? waveOf(c) : '', x: `${(c.start * px).toFixed(2)}px`, w: `${(c.length * px).toFixed(2)}px`, picked: c.id === picked, held: held?.id === c.id ? held.how : '', aria: `${c.label}, ${t.label}, ${c.start.toFixed(1)} to ${(c.start + c.length).toFixed(1)} seconds` })),
      })),
    }
  }
  const s = store(view())
  const refresh = () => s.set(view())
  const find = (id: string) => clips.find((c) => c.id === id)
  const tell = () => opts.onChange?.({ clips: clips.map((c) => ({ ...c })) })
  const put = (id: string, next: Partial<TimelineClip>) => { clips = clips.map((c) => (c.id === id ? { ...c, ...next } : c)) }
  const pick = (id: string) => { if (id === picked) return; picked = id; refresh(); opts.onSelect?.({ clip: find(id) ?? null }) }
  const seek = (t: number, told = true) => { time = clamp(t, 0, long()); refresh(); if (told) opts.onTimeChange?.({ time, playing }) }
  const stop = () => { cancelAnimationFrame(frame); if (!playing) return; playing = false; refresh(); opts.onTimeChange?.({ time, playing }) }
  const play = () => {
    if (time >= long() - 0.01) time = 0
    playing = true
    let last = performance.now()
    const tick = (now: number) => {
      time += (now - last) / 1000
      last = now
      if (time >= long()) { time = long(); stop(); return }
      refresh()
      follow()
      opts.onTimeChange?.({ time, playing })
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    refresh()
  }
  const lanes = () => root?.querySelector<HTMLElement>('[data-slot="clip-timeline-scroll"]') ?? null
  const body = () => root?.querySelector<HTMLElement>('[data-slot="clip-timeline-body"]') ?? null
  /** Keeps the playhead in view, a page at a time, as it runs on. */
  const follow = () => { const l = lanes(); if (!l) return; const x = time * pace(), room = l.clientWidth - side(); if (x > l.scrollLeft + room - 12 || x < l.scrollLeft) l.scrollLeft = Math.max(0, x - room * 0.1) }
  const side = () => root?.querySelector<HTMLElement>('[data-slot="clip-timeline-name"]')?.offsetWidth ?? 0
  const zoomTo = (next: number, at?: number) => {
    const l = lanes(), was = pace(), x = at ?? time * was - (l?.scrollLeft ?? 0)
    const t = ((l?.scrollLeft ?? 0) + x) / was
    zoom = clamp(next, 1, 16)
    refresh()
    if (l) { const b = body(); if (b) b.style.setProperty('--wide', s.getState().wide); l.scrollLeft = t * pace() - x }
  }
  /** Pulls a time onto a nearby edge. Gives the shift, and the edge for the guide. */
  const pull = (id: string, times: number[]) => {
    guide = null
    if (!snapping) return 0
    let by = 0, least = 7 / pace()
    for (const edge of [0, time, ...clips.filter((c) => c.id !== id).flatMap((c) => [c.start, c.start + c.length])]) for (const t of times) if (Math.abs(edge - t) < least) { least = Math.abs(edge - t); by = edge - t; guide = edge }
    return by
  }
  const trim = (id: string, end: 'start' | 'end', to: number) => {
    const c = find(id)!, others = clips.filter((x) => x.id !== id && x.track === c.track), stopAt = c.start + c.length
    if (end === 'start') {
      const before = Math.max(0, ...others.filter((x) => x.start + x.length <= c.start + 0.001).map((x) => x.start + x.length))
      const t = near(clamp(to, Math.max(before, c.source === undefined ? 0 : c.start - (c.offset ?? 0)), stopAt - LEAST))
      put(id, { start: t, length: near(stopAt - t), offset: near((c.offset ?? 0) + t - c.start) })
    } else {
      const after = Math.min(Infinity, ...others.filter((x) => x.start >= stopAt - 0.001).map((x) => x.start))
      put(id, { length: near(clamp(to, c.start + LEAST, Math.min(after, c.source === undefined ? Infinity : c.start + c.source - (c.offset ?? 0))) - c.start) })
    }
  }
  const onDown = (e: PointerEvent) => {
    if (e.button) return
    const on = e.target as Element, b = body()
    if (!b) return
    const left = () => b.getBoundingClientRect().left + side()
    if (on.closest('[data-slot="clip-timeline-ruler"], [data-slot="clip-timeline-head"]')) {
      stop()
      const at = (x: number) => { let t = (x - left()) / pace(); t += pull('', [t]) * (Math.abs(guide ?? t) === time ? 0 : 1); guide = null; seek(t) }
      at(e.clientX)
      root?.querySelector<HTMLElement>('[data-slot="clip-timeline-head"]')?.focus({ preventScroll: true })
      stopDrag = bindDrag(root!, e, { onMove: (m) => at(m.x), onEnd() {} })
      e.preventDefault()
      return
    }
    const el = on.closest<HTMLElement>('[data-slot="clip-timeline-clip"]')
    if (!el) { if (on.closest('[data-slot="clip-timeline-lane"]')) pick(''); return }
    const id = el.dataset.id!, was = { ...find(id)! }, edge = on.closest<HTMLElement>('[data-edge]')?.dataset.edge as 'start' | 'end' | undefined
    pick(id)
    el.focus({ preventScroll: true })
    const before = clips
    stopDrag = bindDrag(root!, e, {
      threshold: 3,
      onStart: () => { held = { id, how: edge ?? 'move' }; refresh() },
      onMove: (m) => {
        const by = (m.x - e.clientX) / pace()
        if (edge) { const t = (edge === 'start' ? was.start : was.start + was.length) + by; trim(id, edge, t + pull(id, [t])); const c = find(id)!; if (guide !== null && Math.abs((edge === 'start' ? c.start : c.start + c.length) - guide) > 0.02) guide = null }
        else {
          const lane = document.elementsFromPoint(m.x, m.y).find((x) => (x as HTMLElement).dataset?.slot === 'clip-timeline-lane') as HTMLElement | undefined
          const track = lane?.dataset.id ?? find(id)!.track
          let t = Math.max(0, was.start + by)
          t += pull(id, [t, t + was.length])
          const at = placeClip(clips, { ...was, track }, t)
          put(id, { track, start: at })
          if (guide !== null && Math.abs(at - guide) > 0.02 && Math.abs(at + was.length - guide) > 0.02) guide = null
        }
        refresh()
      },
      onEnd: (_, canceled) => { if (canceled) clips = before; const moved = held; held = null; guide = null; refresh(); if (moved && !canceled) tell() },
    })
  }
  const onKey = (e: KeyboardEvent) => {
    const on = e.target as HTMLElement
    if (on.dataset.slot === 'clip-timeline-head') {
      const by = e.shiftKey ? 1 : 0.1
      const to = e.key === 'ArrowLeft' ? time - by : e.key === 'ArrowRight' ? time + by : e.key === 'Home' ? 0 : e.key === 'End' ? long() : NaN
      if (e.key === ' ') { e.preventDefault(); api.toggle(); return }
      if (Number.isNaN(to)) return
      e.preventDefault(); stop(); seek(to); follow()
      return
    }
    const c = on.dataset.slot === 'clip-timeline-clip' ? find(on.dataset.id!) : undefined
    if (!c || e.ctrlKey || e.metaKey) return
    const by = e.shiftKey ? 1 : 0.1
    let done = true
    if (e.key === 'ArrowLeft') put(c.id, { start: placeClip(clips, c, c.start - by) })
    else if (e.key === 'ArrowRight') put(c.id, { start: placeClip(clips, c, c.start + by) })
    else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      const i = tracks().findIndex((t) => t.id === c.track) + (e.key === 'ArrowUp' ? -1 : 1), track = tracks()[i]?.id
      if (track) put(c.id, { track, start: placeClip(clips, { ...c, track }, c.start) })
    } else if (e.key === '[') trim(c.id, 'start', time > c.start && time < c.start + c.length ? time : c.start + by)
    else if (e.key === ']') trim(c.id, 'end', time > c.start && time < c.start + c.length ? time : c.start + c.length - by)
    else if (e.key === 's' || e.key === 'S') { pick(c.id); api.split(); return }
    else if (e.key === 'Delete' || e.key === 'Backspace') { pick(c.id); api.remove(); return }
    else if (e.key === ' ') api.toggle()
    else done = false
    if (!done) return
    e.preventDefault()
    if (e.key === ' ') return
    refresh()
    tell()
    // Another track is another place in the page: the focus goes along.
    const { id } = c
    requestAnimationFrame(() => { if (!root?.contains(document.activeElement)) root?.querySelector<HTMLElement>(`[data-slot="clip-timeline-clip"][data-id="${CSS.escape(id)}"]`)?.focus({ preventScroll: true }) })
  }
  const onWheel = (e: WheelEvent) => {
    if (!e.ctrlKey && !e.metaKey) return
    e.preventDefault()
    zoomTo(zoom * Math.exp(-e.deltaY * 0.006), e.clientX - lanes()!.getBoundingClientRect().left - side())
  }
  const onFocus = (e: FocusEvent) => { const el = e.target as HTMLElement; if (el.dataset.slot === 'clip-timeline-clip') pick(el.dataset.id!) }

  const api = {
    ...s,
    toggle() { if (playing) stop(); else play() },
    /** Cuts the chosen clip in two at the playhead, or every clip under it when none is chosen. */
    split() {
      const cut = clips.filter((c) => (picked ? c.id === picked : true) && time > c.start + LEAST && time < c.start + c.length - LEAST)
      if (!cut.length) return
      clips = clips.flatMap((c) => {
        if (!cut.includes(c)) return [c]
        const a = near(time - c.start)
        return [{ ...c, length: a }, { ...c, id: `${c.id.replace(/~\d+$/, '')}~${++made}`, start: near(time), length: near(c.length - a), offset: near((c.offset ?? 0) + a) }]
      })
      refresh()
      tell()
    },
    remove() {
      if (!find(picked)) return
      clips = clips.filter((c) => c.id !== picked)
      picked = ''
      refresh()
      tell()
      opts.onSelect?.({ clip: null })
      root?.querySelector<HTMLElement>('[data-slot="clip-timeline-head"]')?.focus({ preventScroll: true })
    },
    toggleSnap() { snapping = !snapping; refresh() },
    /** Twice as close, or half. */
    zoomBy(k: number) { zoomTo(zoom * k) },
    /** Moves the playhead: pass the seconds. */
    seek(t: number) { stop(); seek(t) },
    mount(node?: HTMLElement) {
      root = node
      if (!root) return
      const fit = () => { const l = lanes(); if (!l) return; const w = Math.max(200, l.clientWidth - side() - 1); if (w !== wide) { wide = w; refresh() } }
      sizes = new ResizeObserver(fit)
      sizes.observe(root)
      fit()
      root.addEventListener('pointerdown', onDown)
      root.addEventListener('keydown', onKey)
      root.addEventListener('focusin', onFocus)
      root.addEventListener('wheel', onWheel, { passive: false })
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onChange: next.onChange ?? opts.onChange, onTimeChange: next.onTimeChange ?? opts.onTimeChange, onSelect: next.onSelect ?? opts.onSelect } },
    setTracks(next: TimelineTrack[]) { if (next === opts.tracks) return; opts = { ...opts, tracks: next }; refresh() },
    setClips(next: TimelineClip[]) { if (next === opts.clips) return; opts = { ...opts, clips: next }; clips = (next ?? []).map((c) => ({ ...c })); refresh() },
    setDuration(duration: number) { opts = { ...opts, duration }; refresh() },
    setTime(t?: number) { if (t === undefined || Math.abs(t - time) < 0.001) return; seek(t, false) },
    setSnap(v?: boolean) { if (v !== undefined) { snapping = v; refresh() } },
    setLabel(label?: string) { opts = { ...opts, label }; refresh() },
    destroy() {
      cancelAnimationFrame(frame)
      playing = false
      stopDrag?.()
      sizes?.disconnect()
      root?.removeEventListener('pointerdown', onDown)
      root?.removeEventListener('keydown', onKey)
      root?.removeEventListener('focusin', onFocus)
      root?.removeEventListener('wheel', onWheel)
      root = undefined
    },
  }
  return api
}
