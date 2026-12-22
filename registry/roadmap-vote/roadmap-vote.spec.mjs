import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import SortableList from '../sortable-list/sortable-list.spec.mjs'
import Steps from '../steps/steps.spec.mjs'

export default defineComponent({
  name: 'RoadmapVote',
  slug: 'roadmap-vote',
  block: 'Product',
  description: 'A roadmap you rank: drag features into your order, see where each stands, and save your vote.',
  controller: { create: 'createRoadmapVote', from: '@uispace/core/blocks/roadmap-vote', types: ['SortableItem', 'Step'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'items', type: 'SortableItem[]', sync: 'setItems' },
    { name: 'stages', type: 'Step[]', sync: 'setStages' },
    { name: 'stage', type: 'number', sync: 'setStage', optional: true },
  ],
  events: [
    { name: 'reorder', type: '{ ids: string[] }', option: 'onReorder' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      save: 'Save the vote in its current order.',
    },
  },
  mount: 'root',
  template: section('roadmap-vote', [
    head(),
    el('div', { 'data-slot': 'roadmap-vote-grid' }, [
      panel('rank', 'Drag to rank', [
        use(SortableList, { ':items': 'state.items', '@reorder': 'controller.reorder($event.items)' }),
        el('div', { 'data-slot': 'block-actions' }, [el('small', { 'aria-live': 'polite' }, [text('state.top')]), el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', ':disabled': '!state.changed || state.saved', '@click': 'controller.save()' }, [text('state.saveLabel')])]),
      ]),
      panel('stage', 'Where we are', [use(Steps, { ':items': 'state.stages', ':current': 'state.stage' })]),
    ]),
  ]),
  demo: { imports: ['roadmapItems', 'stepsList'], props: { heading: "'What should we build next?'", subheading: "'Put it in your order.'", items: 'roadmapItems', stages: 'stepsList', stage: '1' }, events: { reorder: '`Order: ${e.ids.join(", ")}`' } },
})
