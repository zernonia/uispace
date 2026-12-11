import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import HoverPreview from '../hover-preview/hover-preview.spec.mjs'
import AnimatedTooltip from '../animated-tooltip/animated-tooltip.spec.mjs'

export default defineComponent({
  name: 'ProjectTeam',
  slug: 'project-team',
  block: 'Team',
  description: 'A project and its people: hover the work for a preview and the faces for who they are.',
  controller: { create: 'createProjectTeam', from: '@uiverse/core/blocks/project-team', types: ['PreviewItem', 'TooltipPerson'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'projects', type: 'PreviewItem[]', sync: 'setProjects' },
    { name: 'people', type: 'TooltipPerson[]', sync: 'setPeople' },
    { name: 'note', type: 'string', sync: 'setNote', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: section('project-team', [
    head(),
    el('div', { 'data-slot': 'project-team-grid' }, [
      panel('work', 'Selected work', [use(HoverPreview, { ':items': 'state.projects' })]),
      el('div', { 'data-slot': 'project-team-people' }, [el('small', {}, [text('state.count')]), use(AnimatedTooltip, { ':items': 'state.people' }), el('p', {}, [text('state.note')])]),
    ]),
  ]),
  demo: { imports: ['projects', 'tooltipPeople'], props: { heading: "'Made by people'", subheading: "'Hover the work, hover the faces.'", projects: 'projects', people: 'tooltipPeople', note: "'A small studio. We design, build and ship the motion ourselves.'" } },
})
