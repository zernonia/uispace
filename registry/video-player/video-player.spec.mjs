import { defineComponent, el, text, when } from '../spec.mjs'

export default defineComponent({
  name: 'VideoPlayer',
  slug: 'video-player',
  description: 'A video player with its own controls: a big play button that shrinks away, a scrubber to click or drag, time, mute and full screen.',
  controller: { create: 'createVideoPlayer', from: '@uispace/core/video-player', types: [] },
  props: [
    { name: 'src', type: 'string', sync: 'setSrc', optional: true },
    { name: 'poster', type: 'string', sync: 'setPoster', optional: true },
    { name: 'caption', type: 'string', sync: 'setCaption', optional: true },
    // A WebVTT file of captions for the video, and its language (default en).
    { name: 'captions', type: 'string', sync: 'setCaptions', optional: true },
    { name: 'captionsLang', type: 'string', sync: 'setCaptionsLang', optional: true },
    // Seconds, for the stand-in clock when there is no source.
    { name: 'duration', type: 'number', sync: 'setDuration', optional: true },
  ],
  events: [{ name: 'playChange', type: '{ playing: boolean }', option: 'onPlayChange' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Play or pause.',
      mute: 'Mute, or unmute.',
      fullscreen: 'Go full screen, or leave it.',
      seek: 'Jump to a time: pass seconds from the start.',
      skip: 'Skip forward or back: pass seconds, negative to go back.',
    },
  },
  mount: 'root',
  template: el('figure', { 'data-slot': 'video-player', ref: 'root', ':data-playing': "state.playing ? '' : undefined", ':data-started': "state.started ? '' : undefined" }, [
    when('state.hasSrc', el('video', { 'data-slot': 'video-player-video', ':src': 'state.src', ':poster': 'state.poster', preload: 'metadata' }, [when('state.captions', el('track', { kind: 'captions', ':src': 'state.captions', ':srclang': 'state.captionsLang', label: 'Captions', ':default': 'true' }))]), el('div', { 'data-slot': 'video-player-stand-in', 'aria-hidden': 'true' }, [el('i'), el('i'), el('i')])),
    when('state.caption', el('figcaption', { 'data-slot': 'video-player-caption' }, [text('state.caption')])),
    el('button', { type: 'button', 'data-slot': 'video-player-big', ':aria-label': 'state.label', '@click': 'controller.toggle()' }),
    el('div', { 'data-slot': 'video-player-controls' }, [
      el('button', { type: 'button', 'data-slot': 'video-player-play', ':aria-label': 'state.label', '@click': 'controller.toggle()' }),
      el('div', { 'data-slot': 'video-player-scrubber', role: 'slider', tabindex: '0', 'aria-label': 'Seek', 'aria-valuemin': '0', ':aria-valuemax': 'state.max', ':aria-valuenow': 'state.value', ':aria-valuetext': 'state.valueText', '--progress': 'state.progress' }, [el('span', { 'data-slot': 'video-player-thumb' })]),
      el('span', { 'data-slot': 'video-player-time' }, [text('state.now'), ' / ', text('state.total')]),
      el('button', { type: 'button', 'data-slot': 'video-player-mute', ':aria-label': 'state.muteLabel', ':aria-pressed': "state.muted ? 'true' : 'false'", '@click': 'controller.mute()' }),
      el('button', { type: 'button', 'data-slot': 'video-player-full', 'aria-label': 'Full screen', '@click': 'controller.fullscreen()' }),
    ]),
  ]),
  demo: { props: { caption: "'Springs, explained in 90 seconds'" }, events: { playChange: "e.playing ? 'Playing' : 'Paused'" } },
})
