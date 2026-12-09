import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'WeatherCard',
  slug: 'weather-card',
  description: 'A weather card with an animated sky (turning sun, falling rain, drifting snow), the temperature in °C or °F, and the next hours with a bar for how warm each is.',
  controller: { create: 'createWeatherCard', from: '@uiverse/core/weather-card', types: ['Sky', 'WeatherHour'] },
  props: [
    { name: 'city', type: 'string', sync: 'setCity' },
    // Temperatures are in °C; the card converts them for °F.
    { name: 'temp', type: 'number', sync: 'setTemp' },
    { name: 'sky', type: 'Sky', sync: 'setSky' },
    { name: 'high', type: 'number', sync: 'setHigh' },
    { name: 'low', type: 'number', sync: 'setLow' },
    { name: 'hours', type: 'WeatherHour[]', sync: 'setHours', optional: true },
    { name: 'unit', type: "'c' | 'f'", sync: 'setUnit', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('article', { 'data-slot': 'weather-card', ref: 'root', ':data-sky': 'state.sky' }, [
    el('div', { 'data-slot': 'weather-card-sky', 'aria-hidden': 'true' }, [
      el('span', { 'data-slot': 'weather-card-sun' }),
      el('span', { 'data-slot': 'weather-card-cloud' }),
      each('d', 'state.drops', 'd.id', el('i', { 'data-slot': 'weather-card-drop', '--i': 'd.i' })),
    ]),
    el('header', { 'data-slot': 'weather-card-head' }, [
      el('div', {}, [el('h3', {}, [text('state.city')]), el('p', {}, [text('state.condition')])]),
      el('div', { 'data-slot': 'weather-card-unit', role: 'group', 'aria-label': 'Unit' }, [
        el('button', { type: 'button', ':aria-pressed': "state.c ? 'true' : 'false'", '@click': "controller.setUnitTo('c')" }, ['°C']),
        el('button', { type: 'button', ':aria-pressed': "state.f ? 'true' : 'false'", '@click': "controller.setUnitTo('f')" }, ['°F']),
      ]),
    ]),
    el('p', { 'data-slot': 'weather-card-temp' }, [text('state.temp')]),
    el('p', { 'data-slot': 'weather-card-range' }, [text('state.range')]),
    el('ol', { 'data-slot': 'weather-card-hours' }, [
      each('h', 'state.hours', 'h.id', el('li', { ':data-sky': 'h.sky', '--warmth': 'h.warmth', '--i': 'h.i' }, [
        el('small', {}, [text('h.time')]),
        el('span', { 'data-slot': 'weather-card-glyph', 'aria-hidden': 'true' }),
        el('span', { 'data-slot': 'weather-card-bar', 'aria-hidden': 'true' }),
        el('b', {}, [text('h.temp')]),
      ])),
    ]),
  ]),
  demo: { imports: ['forecast'], state: { sky: "'rain'" }, props: { city: "'Lisbon'", temp: '17', sky: 'sky', high: '19', low: '12', hours: 'forecast' }, controls: [{ label: 'Change the sky', set: ['sky', "({ rain: 'sun', sun: 'snow', snow: 'storm', storm: 'cloud', cloud: 'rain' })[sky]"] }] },
})
