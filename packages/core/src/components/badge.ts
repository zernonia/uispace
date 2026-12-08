// Badge: a small label for status, counts and tags.
import { createView } from './view'

export type BadgeVariant = 'default' | 'solid' | 'outline' | 'success' | 'warning' | 'destructive'

export function createBadge(options: { variant?: BadgeVariant }) {
  return createView({ variant: options.variant })
}
