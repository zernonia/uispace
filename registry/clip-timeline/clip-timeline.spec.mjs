import { defineComponent, el, text, each, when } from '../spec.mjs'

const icon = (...d) => el('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true' }, d.map((x) => el('path', { d: x })))
const tool = (label, action, d, more = {}) => el('button', { type: 'button', 'data-slot': 'clip-timeline-tool', 'aria-label': label, '@click': action, ...more }, [icon(...d)])

export default defineComponent({
  name: 'ClipTimeline',
  slug: 'clip-timeline',
  description: 'The timeline of a video or sound editor: tracks of clips to drag, trim from either end, split at the playhead and play through, snapping to each other as they go.',
  controller: { create: 'createClipTimeline', from: '@uispace/core/clip-timeline', types: ['TimelineClip', 'TimelineTrack'] },
  props: [
    { name: 'tracks', type: 'TimelineTrack[]', sync: 'setTracks' },
    { name: 'clips', type: 'TimelineClip[]', sync: 'setClips' },
    // The least it shows, in seconds. It grows with the clips.
    { name: 'duration', type: 'number', sync: 'setDuration' },
    { name: 'time', type: 'number', sync: 'setTime', optional: true },
    { name: 'snap', type: 'boolean', sync: 'setSnap', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [
    { name: 'change', type: '{ clips: TimelineClip[] }', option: 'onChange' },
    { name: 'timeChange', type: '{ time: number; playing: boolean }', option: 'onTimeChange' },
    { name: 'select', type: '{ clip: TimelineClip | null }', option: 'onSelect' },
  ],
  slots: [],
  agent: { actions: { toggle: 'Play or pause.', seek: 'Move the playhead: pass the seconds.', split: 'Cut the chosen clip at the playhead.', remove: 'Delete the chosen clip.', toggleSnap: 'Snap to other clips, or move freely.', zoomBy: 'Zoom: pass 2 for twice as close, 0.5 for half.' }, confirm: { remove: 'Delete this clip?' }, live: ['clock', 'now', 'said', 'head', 'canSplit', 'playing', 'marks'] },
  mount: 'root',
  template: el('section', { 'data-slot': 'clip-timeline', ref: 'root', ':aria-label': 'state.label', ':data-playing': "state.playing ? '' : undefined" }, [
    el('header', { 'data-slot': 'clip-timeline-bar' }, [
      el('button', { type: 'button', 'data-slot': 'clip-timeline-play', ':aria-label': "state.playing ? 'Pause' : 'Play'", '@click': 'controller.toggle()' }, [when('state.playing', icon('M5 3.500h2v9H5zM9 3.500h2v9H9z'), icon('M5 3.200v9.600L12.800 8Z'))]),
      el('span', { 'data-slot': 'clip-timeline-clock' }, [el('b', {}, [text('state.clock')]), el('small', {}, [text("' / ' + state.total")])]),
      el('span', { 'data-slot': 'clip-timeline-tools' }, [
        tool('Split at the playhead', 'controller.split()', ['M8 2.500v11', 'M5.500 5 2.500 8l3 3M10.500 5l3 3-3 3'], { ':disabled': '!state.canSplit' }),
        tool('Delete clip', 'controller.remove()', ['M3 4.500h10M6.500 4.500V3h3v1.500M4.500 4.500l.6 8.500h5.800l.6-8.500'], { ':disabled': '!state.picked' }),
        tool('Snap', 'controller.toggleSnap()', ['M4 3v5a4 4 0 0 0 8 0V3M4 5.500h2.500M9.500 5.500H12M6.500 3v5a1.500 1.500 0 0 0 3 0V3M4 3h2.500M9.500 3H12'], { ':aria-pressed': "state.snapping ? 'true' : 'false'" }),
        tool('Zoom out', 'controller.zoomBy(0.625)', ['M4 8h8'], { ':disabled': '!state.canZoomOut' }),
        tool('Zoom in', 'controller.zoomBy(1.6)', ['M4 8h8M8 4v8'], { ':disabled': '!state.canZoomIn' }),
      ]),
    ]),
    el('div', { 'data-slot': 'clip-timeline-scroll' }, [
      el('div', { 'data-slot': 'clip-timeline-body', '--wide': 'state.wide', '--head': 'state.head' }, [
        el('div', { 'data-slot': 'clip-timeline-ruler', 'aria-hidden': 'true' }, [each('m', 'state.marks', 'm.id', el('span', { '--x': 'm.x' }, [text('m.text')]))]),
        each('t', 'state.tracks', 't.id', el('div', { 'data-slot': 'clip-timeline-track', '--c': 't.color' }, [
          el('div', { 'data-slot': 'clip-timeline-name' }, [when('t.icon', el('i', { 'aria-hidden': 'true' }, [text('t.icon')])), el('span', {}, [text('t.label')])]),
          el('div', { 'data-slot': 'clip-timeline-lane', ':data-id': 't.id' }, [
            each('c', 't.clips', 'c.id', el('div', { 'data-slot': 'clip-timeline-clip', role: 'button', tabindex: '0', ':data-id': 'c.id', ':aria-label': 'c.aria', ':aria-pressed': "c.picked ? 'true' : 'false'", ':data-held': 'c.held || undefined', '--x': 'c.x', '--w': 'c.w' }, [
              when('c.image', el('span', { 'data-slot': 'clip-timeline-film', 'aria-hidden': 'true', '--film': 'c.image' })),
              when('c.wave', el('svg', { 'data-slot': 'clip-timeline-wave', viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, [el('path', { ':d': 'c.wave' })])),
              el('span', { 'data-slot': 'clip-timeline-label', 'aria-hidden': 'true' }, [text('c.label')]),
              el('i', { 'data-edge': 'start', 'aria-hidden': 'true' }),
              el('i', { 'data-edge': 'end', 'aria-hidden': 'true' }),
            ])),
          ]),
        ])),
        when('state.guide', el('div', { 'data-slot': 'clip-timeline-guide', 'aria-hidden': 'true', '--x': 'state.guide' })),
        el('div', { 'data-slot': 'clip-timeline-head', role: 'slider', tabindex: '0', 'aria-label': 'Playhead', 'aria-valuemin': '0', ':aria-valuemax': 'state.max', ':aria-valuenow': 'state.now', ':aria-valuetext': 'state.said' }),
      ]),
    ]),
  ]),
  demo: {
    imports: ['filmTracks', 'filmClips'],
    props: { tracks: 'filmTracks', clips: 'filmClips', duration: '18', time: '4.2', label: "'Iceland, rough cut'" },
    events: { change: '`${e.clips.length} clips`', select: "e.clip ? e.clip.label : 'Nothing chosen'" },
  },
})
