// A weather card: an animated sky for the condition (sun rays turn, rain falls, snow drifts), the
// temperature in °C or °F, and the next hours with bars for how warm each is.
import { define } from '../define'

export type Sky = 'sun' | 'cloud' | 'rain' | 'snow' | 'storm'
export interface WeatherHour { time: string; temp: number; sky: Sky }
type Options = { city: string; temp: number; sky: Sky; high: number; low: number; hours?: WeatherHour[]; unit?: 'c' | 'f' }

const NAMES: Record<Sky, string> = { sun: 'Sunny', cloud: 'Cloudy', rain: 'Rain', snow: 'Snow', storm: 'Thunderstorms' }

export function createWeatherCard(options: Options) {
  return define(options, {
    props: ['city', 'temp', 'sky', 'high', 'low', 'hours', 'unit'],
    defaults: { unit: 'c' },
    local: { unit: '' as '' | 'c' | 'f' },
    view: (p, l) => {
      const unit = l.unit || p.unit || 'c'
      const t = (c: number) => Math.round(unit === 'f' ? c * 1.8 + 32 : c)
      const hours = p.hours ?? []
      const lo = Math.min(...hours.map((h) => h.temp), p.low), hi = Math.max(...hours.map((h) => h.temp), p.high)
      return {
        city: p.city ?? '', sky: p.sky ?? 'sun', condition: NAMES[p.sky ?? 'sun'],
        temp: `${t(p.temp)}°`, range: `H ${t(p.high)}°  L ${t(p.low)}°`,
        c: unit === 'c', f: unit === 'f',
        drops: Array.from({ length: 8 }, (_, i) => ({ id: `d${i}`, i })),
        hours: hours.map((h, i) => ({ id: `${i}`, i, time: h.time, sky: h.sky, temp: `${t(h.temp)}°`, warmth: `${Math.round(((h.temp - lo) / (hi - lo || 1)) * 100)}%` })),
      }
    },
    actions: ({ update }) => ({
      setUnitTo(u: 'c' | 'f') {
        update({ unit: u })
      },
    }),
  })
}
