'use client'
// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// The context TourRoot shares with its parts.
import { createContext, useContext } from 'react'
import type { createTour } from '@uispace/core/tour'

type Controller = ReturnType<typeof createTour>
type State = ReturnType<Controller['getState']>

export interface TourContextValue {
  controller: Controller
  state: State
}

export const TourContext = /* @__PURE__ */ createContext<TourContextValue | null>(null)

export function useTourContext(part: string): TourContextValue {
  const value = useContext(TourContext)
  if (!value) throw new Error(`<Tour${part}> must be inside <TourRoot>`)
  return value
}
