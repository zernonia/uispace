// A project and its people: hover the work for a preview, the faces for who they are.
import { define } from '../define'
import type { PreviewItem } from '../components/hover-preview'
import type { TooltipPerson } from '../components/animated-tooltip'
export type { PreviewItem, TooltipPerson }

type Options = { heading?: string; subheading?: string; projects: PreviewItem[]; people: TooltipPerson[]; note?: string }

export function createProjectTeam(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'projects', 'people', 'note'],
    reveal: 0.15,
    view: (p) => ({ heading: p.heading ?? '', subheading: p.subheading ?? '', projects: p.projects ?? [], people: p.people ?? [], note: p.note ?? '', count: `${(p.people ?? []).length} people · ${(p.projects ?? []).length} projects` }),
  })
}
