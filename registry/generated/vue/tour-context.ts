// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// The context TourRoot shares with its parts.
import { inject, provide, type InjectionKey, type ShallowRef } from 'vue'
import type { createTour } from '@uispace/core/tour'

type Controller = ReturnType<typeof createTour>
type State = ReturnType<Controller['getState']>

export interface TourContextValue {
  controller: Controller
  state: Readonly<ShallowRef<State>>
}

const key: InjectionKey<TourContextValue> = Symbol('Tour')

export const provideTourContext = (value: TourContextValue) => provide(key, value)

export function useTourContext(part: string): TourContextValue {
  const value = inject(key, null)
  if (!value) throw new Error(`<Tour${part}> must be inside <TourRoot>`)
  return value
}
