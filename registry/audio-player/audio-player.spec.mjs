import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'AudioPlayer',
  slug: 'audio-player',
  description: 'Play and pause, a waveform you click or drag to seek that fills as it plays, and the time.',
  controller: { create: 'createAudioPlayer', from: '@uispace/core/audio-player', types: [] },
  props: [
    // The audio file's URL.
    { name: 'src', type: 'string', sync: 'setSrc' },
    // Shown above the waveform and used to label the seek bar.
    { name: 'track', type: 'string', sync: 'setTrack', optional: true },
  ],
  events: [{ name: 'playChange', type: '{ playing: boolean }', option: 'onPlayChange' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Play or pause.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'audio-player', ref: 'root', ':data-playing': "state.playing ? '' : undefined" }, [
    el('button', { type: 'button', 'data-slot': 'audio-player-toggle', ':aria-label': "state.playing ? 'Pause' : 'Play'", '@click': 'controller.toggle()' }, [
      el('span', { 'data-slot': 'audio-player-icon', 'aria-hidden': 'true' }),
    ]),
    el('div', { 'data-slot': 'audio-player-body' }, [
      el('div', { 'data-slot': 'audio-player-wave', role: 'slider', tabindex: '0', ':aria-label': 'state.label', 'aria-valuemin': '0', 'aria-valuemax': '100', ':aria-valuenow': 'state.valueNow', ':aria-valuetext': 'state.valueText', '--n': 'state.bars.length' }, [
        each('bar', 'state.bars', 'bar.id', el('i', { 'data-slot': 'audio-player-bar', '--h': "bar.h + '%'", '--i': 'bar.id' })),
      ]),
      el('div', { 'data-slot': 'audio-player-time' }, [
        el('span', {}, [text('state.time')]),
        el('span', {}, [text('state.duration')]),
      ]),
    ]),
  ]),
  demo: { scene: { class: 'scene-track', before: '<img class="scene-cover" alt="" src="https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&amp;fit=crop&amp;w=120&amp;h=120&amp;q=75" /><span class="scene-who"><b>Low Tide</b><small>Ines Moreau · Shoreline EP</small></span>' }, imports: ['demoTone'], props: { src: 'demoTone', track: "'Lofi tone'" }, events: { playChange: "e.playing ? 'Playing' : 'Paused'" } },
})
