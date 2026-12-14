// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// The context TourRoot shares with its parts.
import { getContext, setContext } from 'svelte'
import type { createTour } from '@uispace/core/tour'

type Controller = ReturnType<typeof createTour>
type State = ReturnType<Controller['getState']>

export interface TourContextValue {
  controller: Controller
  readonly state: State
}

const key = Symbol('Tour')

export const setTourContext = (value: TourContextValue) => setContext(key, value)

export function getTourContext(part: string): TourContextValue {
  const value = getContext<TourContextValue | undefined>(key)
  if (!value) throw new Error(`<Tour${part}> must be inside <TourRoot>`)
  return value
}
