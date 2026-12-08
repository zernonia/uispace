// Alert: a callout with an optional icon, a title and a description.
import { createView } from './view'

export type AlertVariant = 'default' | 'info' | 'success' | 'warning' | 'destructive'

export function createAlert(options: { variant?: AlertVariant }) {
  return createView({ variant: options.variant }, ['alert-icon', 'alert-title'])
}
