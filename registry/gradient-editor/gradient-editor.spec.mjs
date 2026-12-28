import { defineComponent, el, text, each, when, prim, use } from '../spec.mjs'
import NumberScrubber from '../number-scrubber/number-scrubber.spec.mjs'

export default defineComponent({
  name: 'GradientEditor',
  slug: 'gradient-editor',
  description: 'Build a gradient by hand: press the strip for a new colour, slide the stops, turn the line on the picture itself, and copy the CSS.',
  controller: { create: 'createGradientEditor', from: '@uispace/core/gradient-editor', types: ['GradientValue'] },
  props: [
    { name: 'value', type: 'GradientValue', sync: 'setValue', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [{ name: 'change', type: 'GradientValue & { css: string }', option: 'onChange' }],
  slots: [],
  agent: { actions: { kind: 'Pass "linear", "radial" or "conic".', turn: 'Set the angle in degrees.', flip: 'Put the colours in the other order.', toggleSmooth: 'Mix the colours in oklab, or plainly.', copy: 'Copy the CSS.' } },
  mount: 'root',
  template: el('section', { 'data-slot': 'gradient-editor', ref: 'root', ':aria-label': 'state.label', ':data-kind': 'state.kind' }, [
    el('div', { 'data-slot': 'gradient-editor-view', '--paint': 'state.css' }, [
      when('state.turns', el('button', { type: 'button', 'data-slot': 'gradient-editor-knob', role: 'slider', 'aria-label': 'Angle', 'aria-valuemin': '0', 'aria-valuemax': '359', ':aria-valuenow': 'state.angle', ':aria-valuetext': "state.angle + ' degrees'", '--x': 'state.kx', '--y': 'state.ky' })),
    ]),
    el('div', { 'data-slot': 'gradient-editor-strip', role: 'group', 'aria-label': 'Colours. Press between two to add one', '--paint': 'state.strip' }, [
      each('x', 'state.stops', 'x.id', el('button', { type: 'button', 'data-slot': 'gradient-editor-stop', role: 'slider', ':data-stop': 'x.id', 'aria-label': 'Colour stop', 'aria-valuemin': '0', 'aria-valuemax': '100', ':aria-valuenow': 'x.now', ':aria-valuetext': 'x.said', ':data-picked': "x.picked ? '' : undefined", ':data-away': "x.away ? '' : undefined", '--x': 'x.x', '--c': 'x.color' })),
    ]),
    el('div', { 'data-slot': 'gradient-editor-row' }, [
      el('span', { 'data-slot': 'gradient-editor-swatch' }, [el('input', { 'data-slot': 'gradient-editor-color', type: 'color', 'aria-label': 'Colour of this stop' }), el('input', { 'data-slot': 'gradient-editor-hex', type: 'text', 'aria-label': 'Hex', autocomplete: 'off', maxlength: '7' })]),
      use(NumberScrubber, { label: 'At', unit: '%', ':value': 'state.at', ':min': '0', ':max': '100', '@valueChange': 'controller.place($event.value)' }),
      el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', 'data-size': 'sm', ':disabled': '!state.canRemove', '@click': 'controller.remove()' }, ['Remove']),
    ]),
    el('div', { 'data-slot': 'gradient-editor-row' }, [
      prim('SegmentedControl', { 'data-part': 'gradient-editor-kinds', ':value': 'state.kind', '@valueChange': 'controller.kind($value)', 'aria-label': 'Kind of gradient' }, [
        prim('SegmentedControlIndicator'), prim('SegmentedControlItem', { value: 'linear' }, ['Linear']), prim('SegmentedControlItem', { value: 'radial' }, ['Radial']), prim('SegmentedControlItem', { value: 'conic' }, ['Conic']),
      ]),
      when('state.turns', use(NumberScrubber, { label: 'Angle', unit: '°', ':value': 'state.angle', ':min': '0', ':max': '360', '@valueChange': 'controller.turn($event.value)' })),
    ]),
    el('footer', { 'data-slot': 'gradient-editor-foot' }, [
      el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', 'data-size': 'sm', '@click': 'controller.flip()' }, ['Flip']),
      el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', 'data-size': 'sm', ':aria-pressed': "state.smooth ? 'true' : 'false'", '@click': 'controller.toggleSmooth()' }, ['Smooth']),
      el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'sm', '@click': 'controller.copy()' }, [text('state.copyLabel')]),
    ]),
  ]),
  demo: { imports: ['duskGradient'], props: { value: 'duskGradient', label: "'Dusk'" }, events: { change: 'e.css' } },
})
