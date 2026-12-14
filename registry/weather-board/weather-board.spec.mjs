import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import PillTabs from '../pill-tabs/pill-tabs.spec.mjs'
import WeatherCard from '../weather-card/weather-card.spec.mjs'
import LineChart from '../line-chart/line-chart.spec.mjs'

export default defineComponent({
  name: 'WeatherBoard',
  slug: 'weather-board',
  block: 'Application',
  description: 'Weather for a few cities: pick one for its weather card and a chart of the hours ahead.',
  controller: { create: 'createWeatherBoard', from: '@uispace/core/blocks/weather-board', types: ['CityWeather', 'Sky', 'WeatherHour'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'cities', type: 'CityWeather[]', sync: 'setCities' },
    { name: 'unit', type: "'c' | 'f'", sync: 'setUnit', optional: true },
    { name: 'city', type: 'string', sync: 'setCity', optional: true },
  ],
  events: [
    { name: 'cityChange', type: '{ id: string }', option: 'onCityChange' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      city: 'Show a city’s weather: pass its id.',
    },
  },
  mount: 'root',
  template: section('weather-board', [
    head(),
    use(PillTabs, { ':items': 'state.tabs', ':value': 'state.cityId', '@change': 'controller.city($event.item.id)' }),
    el('div', { 'data-slot': 'weather-board-grid' }, [
      use(WeatherCard, { ':city': 'state.city', ':temp': 'state.temp', ':sky': 'state.sky', ':high': 'state.high', ':low': 'state.low', ':hours': 'state.hours', ':unit': 'state.unit' }),
      panel('hours', 'Next hours', [use(LineChart, { ':data': 'state.temps' }), el('p', { 'data-slot': 'block-note' }, [text('state.summary')])]),
    ]),
  ]),
  demo: { imports: ['weatherCities'], props: { heading: "'Weather'", subheading: "'Where the team is today.'", cities: 'weatherCities' }, events: { cityChange: '`City: ${e.id}`' } },
})
