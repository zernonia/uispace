// Announcement: a pill linking to news ("New · Page templates are here →"), with a shine.
import { createView } from './view'

export function createAnnouncement(options: { href?: string }) {
  return createView({ href: options.href }, ['announcement-tag'])
}
