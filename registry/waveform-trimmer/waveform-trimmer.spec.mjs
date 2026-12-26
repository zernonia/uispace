import { defineComponent, el, text, when, prim } from '../spec.mjs'

const icon = (...d) => el('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true' }, d.map((x) => el('path', { d: x })))
const handle = (h, label) => el('div', { 'data-slot': 'waveform-trimmer-handle', 'data-handle': h, role: 'slider', tabindex: '0', 'aria-label': label, 'aria-orientation': 'horizontal', ':aria-valuenow': `state.${h}Now`, ':aria-valuemin': h === 'start' ? '0' : 'state.endMin', ':aria-valuemax': h === 'start' ? 'state.startMax' : 'state.max', ':aria-valuetext': `state.${h}Text`, ':data-held': `state.holding === '${h}' ? '' : undefined` }, [el('i', { 'aria-hidden': 'true' }), el('span', { 'aria-hidden': 'true' }, [text(`state.${h}`)])])

export default defineComponent({
  name: 'WaveformTrimmer',
  slug: 'waveform-trimmer',
  description: 'Trim a sound on its own waveform: pull two handles, keep the piece or cut it out, hear exactly that on a loop, and take it as a file.',
  controller: { create: 'createWaveformTrimmer', from: '@uispace/core/waveform-trimmer', types: ['TrimChange'] },
  props: [
    // An address, or a file somebody picked or recorded.
    { name: 'src', type: 'string | Blob', sync: 'setSrc' },
    { name: 'name', type: 'string', sync: 'setName', optional: true },
    { name: 'start', type: 'number', sync: 'setStart', optional: true },
    { name: 'end', type: 'number', sync: 'setEnd', optional: true },
    { name: 'cut', type: 'boolean', sync: 'setCut', optional: true },
    { name: 'loop', type: 'boolean', sync: 'setLoop', optional: true },
    { name: 'minLength', type: 'number', sync: 'setMinLength', optional: true },
  ],
  events: [
    { name: 'change', type: 'TrimChange', option: 'onChange' },
    { name: 'save', type: 'TrimChange & { file: Blob; name: string }', option: 'onSave' },
  ],
  slots: [],
  agent: { actions: { trim: 'Set both ends in seconds: pass the start and the end.', mode: 'Pass "keep" to keep what is between the handles, or "cut" to take it out.', toggle: 'Play or stop the result.', toggleLoop: 'Loop the result, or play it once.', save: 'Make the file: it arrives in the save event.' } },
  mount: 'root',
  template: el('section', { 'data-slot': 'waveform-trimmer', ref: 'root', role: 'group', ':aria-label': 'state.summary', ':data-status': 'state.status', ':data-cut': "state.cut ? '' : undefined", ':data-playing': "state.playing ? '' : undefined", ':data-holding': "state.holding !== '' ? '' : undefined", '--a': 'state.a', '--b': 'state.b' }, [
    el('header', { 'data-slot': 'waveform-trimmer-head' }, [
      el('span', {}, [el('b', {}, [text('state.name')]), el('small', {}, [text('state.full')])]),
      prim('SegmentedControl', { 'data-part': 'waveform-trimmer-modes', ':value': 'state.mode', '@valueChange': 'controller.mode($value)', 'aria-label': 'What to do with the piece' }, [
        prim('SegmentedControlIndicator'), prim('SegmentedControlItem', { value: 'keep' }, ['Keep']), prim('SegmentedControlItem', { value: 'cut' }, ['Cut out']),
      ]),
    ]),
    el('div', { 'data-slot': 'waveform-trimmer-track' }, [
      el('svg', { 'data-slot': 'waveform-trimmer-wave', viewBox: '0 0 96 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, [el('path', { ':d': 'state.path' })]),
      el('svg', { 'data-slot': 'waveform-trimmer-wave', 'data-in': '', viewBox: '0 0 96 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, [el('path', { ':d': 'state.path' })]),
      el('div', { 'data-slot': 'waveform-trimmer-piece', 'aria-hidden': 'true' }, []),
      handle('start', 'Start'),
      handle('end', 'End'),
      el('div', { 'data-slot': 'waveform-trimmer-playhead', 'aria-hidden': 'true' }, []),
      when('!state.ready', el('p', { 'data-slot': 'waveform-trimmer-wait', role: 'status' }, [text('state.message')])),
    ]),
    el('footer', { 'data-slot': 'waveform-trimmer-foot' }, [
      el('button', { type: 'button', 'data-slot': 'waveform-trimmer-play', ':aria-label': "state.playing ? 'Stop' : 'Play the result'", ':disabled': '!state.ready', '@click': 'controller.toggle()' }, [when('state.playing', icon('M4.500 4.500h7v7h-7z'), icon('M5 3.200v9.600L12.800 8Z'))]),
      el('button', { type: 'button', 'data-slot': 'waveform-trimmer-loop', 'aria-label': 'Loop', ':aria-pressed': "state.loop ? 'true' : 'false'", '@click': 'controller.toggleLoop()' }, [icon('M3 8.500V7a3 3 0 0 1 3-3h6.500', 'm10.500 2 2 2-2 2', 'M13 7.500V9a3 3 0 0 1-3 3H3.500', 'm5.500 14-2-2 2-2')]),
      el('span', { 'data-slot': 'waveform-trimmer-length' }, [el('small', {}, ['Result']), el('b', {}, [text('state.length')])]),
      el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', ':disabled': '!state.ready', '@click': 'controller.save()' }, ['Save clip']),
    ]),
  ]),
  demo: {
    imports: ['harbourTune'],
    props: { src: 'harbourTune', name: "'Harbour, take 3'", start: '1.6', end: '4.8' },
    events: { change: '`${e.cut ? "Cut" : "Keep"} ${e.start.toFixed(1)} to ${e.end.toFixed(1)}`', save: '`${e.name}, ${Math.round(e.file.size / 1024)} KB`' },
  },
})
