// Item: a row with media, a title and description, and actions (lists, settings, results).
import { createView } from './view'

export function createItem(options: { variant?: 'default' | 'outline' | 'muted' }) {
  return createView({ variant: options.variant }, ['item-media', 'item-description', 'item-actions'])
}
