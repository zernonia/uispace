import { defineComponent, el, text, each, when, prim, use } from '../spec.mjs'
import NumberScrubber from '../number-scrubber/number-scrubber.spec.mjs'

const handle = (h, label, x, y, said) => el('button', { type: 'button', 'data-slot': 'curve-editor-handle', 'data-handle': h, role: 'slider', 'aria-label': label, 'aria-valuenow': '0', ':aria-valuetext': said, '--x': x, '--y': y })

export default defineComponent({
  name: 'CurveEditor',
  slug: 'curve-editor',
  description: 'Draw an easing or shape a spring by hand, see it move the moment you let go, and copy the CSS.',
  controller: { create: 'createCurveEditor', from: '@uispace/core/curve-editor', types: ['Bezier', 'CurveMode', 'CurveValue'] },
  props: [
    { name: 'mode', type: 'CurveMode', sync: 'setMode', optional: true },
    { name: 'bezier', type: 'Bezier', sync: 'setBezier', optional: true },
    // A spring's own two: how bouncy, from 0 to 0.85, and how long in milliseconds.
    { name: 'bounce', type: 'number', sync: 'setBounce', optional: true },
    { name: 'duration', type: 'number', sync: 'setDuration', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [{ name: 'change', type: 'CurveValue', option: 'onChange' }],
  slots: [],
  agent: { actions: { mode: 'Pass "bezier" or "spring".', preset: 'Take a ready-made curve: "out", "in-out", "over", "wind-up" or "in" for a bezier; "smooth", "snappy", "bouncy" or "wobbly" for a spring.', time: 'Set how long it takes, in milliseconds.', bounciness: 'Set a spring’s bounce, 0 to 85.', play: 'Play it.', copy: 'Copy the CSS.' } },
  mount: 'root',
  template: el('section', { 'data-slot': 'curve-editor', ref: 'root', ':aria-label': 'state.label', ':data-mode': 'state.mode' }, [
    el('header', { 'data-slot': 'curve-editor-head' }, [
      el('b', {}, [text('state.label')]),
      prim('SegmentedControl', { 'data-part': 'curve-editor-modes', ':value': 'state.mode', '@valueChange': 'controller.mode($value)', 'aria-label': 'Kind of curve' }, [
        prim('SegmentedControlIndicator'), prim('SegmentedControlItem', { value: 'bezier' }, ['Bezier']), prim('SegmentedControlItem', { value: 'spring' }, ['Spring']),
      ]),
    ]),
    el('div', { 'data-slot': 'curve-editor-graph' }, [
      el('svg', { viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, [
        el('path', { 'data-line': 'edge', ':d': "'M0 ' + state.zero + 'H100M0 ' + state.one + 'H100'" }),
        when('!state.spring', el('path', { 'data-line': 'arm', ':d': 'state.arm1 + state.arm2' })),
        el('path', { 'data-line': 'curve', ':d': 'state.path' }),
      ]),
      el('i', { 'data-slot': 'curve-editor-dot', 'aria-hidden': 'true' }),
      when('!state.spring', handle('a', 'Start handle', 'state.ax', 'state.ay', 'state.aText')),
      when('!state.spring', handle('b', 'End handle', 'state.bx', 'state.by', 'state.bText')),
      when('state.spring', handle('s', 'Spring', 'state.sx', 'state.sy', 'state.sText')),
    ]),
    el('button', { type: 'button', 'data-slot': 'curve-editor-stage', 'aria-label': 'Play it again', '@click': 'controller.play()' }, [el('i', { 'data-slot': 'curve-editor-ball' }), el('i', { 'data-slot': 'curve-editor-tile' }), el('i', { 'data-slot': 'curve-editor-turn' })]),
    prim('RadioGroup', { 'data-part': 'curve-editor-presets', 'data-variant': 'tiles', ':value': 'state.preset', '@valueChange': 'controller.preset($value)', 'aria-label': 'Ready-made curves' }, [
      each('p', 'state.presets', 'p.id', prim('Radio', { ':value': 'p.id' }, [el('svg', { viewBox: '-1 -6 26 32', 'aria-hidden': 'true' }, [el('path', { ':d': 'p.path' })]), el('span', {}, [text('p.label')])])),
    ]),
    el('div', { 'data-slot': 'curve-editor-numbers' }, [
      use(NumberScrubber, { label: 'Duration', unit: 'ms', ':value': 'state.duration', ':min': '100', ':max': '3000', ':step': '10', '@valueChange': 'controller.time($event.value)' }),
      when('state.spring', use(NumberScrubber, { label: 'Bounce', unit: '%', ':value': 'state.bounce', ':min': '0', ':max': '85', '@valueChange': 'controller.bounciness($event.value)' })),
    ]),
    el('div', { 'data-slot': 'curve-editor-css' }, [
      el('code', {}, [text('state.css')]),
      el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'sm', '@click': 'controller.copy()' }, [text('state.copyLabel')]),
    ]),
  ]),
  demo: { props: { mode: "'spring'", bounce: '0.35', duration: '720', label: "'Card opens'" }, events: { change: "e.mode === 'spring' ? `${e.duration}ms, ${Math.round(e.bounce * 100)}% bounce` : e.css" } },
})
