// Weather: tabs for a few cities, the weather card for the one picked and a chart of the hours
// ahead.
import { define } from '../define'
import type { Sky, WeatherHour } from '../components/weather-card'
export type { Sky, WeatherHour }

export interface CityWeather { id: string; city: string; temp: number; sky: Sky; high: number; low: number; hours: WeatherHour[]; summary?: string }
type Options = { heading?: string; subheading?: string; cities: CityWeather[]; unit?: 'c' | 'f'; city?: string; onCityChange?: (e: { id: string }) => void }

export function createWeatherBoard(options: Options) {
  let memo = { key: null as unknown, temps: [] as { label: string; value: number }[] }
  return define(options, {
    props: ['heading', 'subheading', 'cities', 'unit', 'city'],
    defaults: { unit: 'c' },
    local: { city: '' },
    reveal: 0.15,
    view: (p, l) => {
      const cities = p.cities ?? []
      const c = cities.find((x) => x.id === (l.city || p.city)) ?? cities[0]
      if (memo.key !== c) memo = { key: c, temps: (c?.hours ?? []).map((h) => ({ label: h.time, value: h.temp })) }
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        tabs: cities.map((x) => ({ id: x.id, label: x.city })),
        cityId: c?.id ?? '',
        city: c?.city ?? '', temp: c?.temp ?? 0, sky: c?.sky ?? 'sun', high: c?.high ?? 0, low: c?.low ?? 0, hours: c?.hours ?? [],
        unit: p.unit ?? 'c',
        temps: memo.temps,
        summary: c?.summary ?? '',
      }
    },
    actions: (ctx) => ({
      city(id: string) {
        if (id === ctx.local().city) return
        ctx.update({ city: id })
        ctx.emit('cityChange', { id })
      },
    }),
  })
}
