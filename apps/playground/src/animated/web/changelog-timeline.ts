// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineChangelogTimeline, type ChangelogTimelineElement } from '@registry/web/changelog-timeline'
import { releases } from '../items'

export function mount(root: HTMLElement) {
  defineChangelogTimeline()

  const el = document.createElement('us-changelog-timeline') as ChangelogTimelineElement
  const apply = () => {
    el.title = 'Changelog'
    el.subtitle = 'New components, fixes and improvements, every week.'
    el.items = releases
  }
  apply()


  root.append(el)
}
