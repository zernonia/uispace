import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import GlobeMap from '../globe-map/globe-map.spec.mjs'

export default defineComponent({
  name: 'CommunityGlobe',
  slug: 'community-globe',
  block: 'Maps',
  description: 'Where the members of a community are, on a turning globe, beside a list with each one’s local time; “Awake now” keeps only those in daytime, and choosing a member turns the globe to them.',
  controller: { create: 'createCommunityGlobe', from: '@uispace/core/blocks/community-globe', types: ['GeoInput', 'CommunityMember'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'geo', type: 'GeoInput', sync: 'setGeo' },
    // Members: id, name, city, lng, lat, utcOffset (hours) and optional role and photo.
    { name: 'members', type: 'CommunityMember[]', sync: 'setMembers' },
    // Start with only the members for whom it is daytime.
    { name: 'awakeOnly', type: 'boolean', sync: 'setAwakeOnly', optional: true },
  ],
  events: [{ name: 'select', type: '{ id: string }', option: 'onSelect' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      select: 'Turn the globe to a member: pass their id.',
      toggleAwake: 'Keep only members in daytime, or show everyone again.',
    },
  },
  mount: 'root',
  template: section('community-globe', [
    head(),
    el('div', { 'data-slot': 'community-globe-grid' }, [
      el('div', { 'data-slot': 'community-globe-stage' }, [use(GlobeMap, { ':geo': 'state.geo', ':markers': 'state.markers', ':selected': 'state.selected', ':still': 'state.still', ':list': 'false', '@select': 'controller.select($event.id)' })]),
      panel('members', 'Members', [
        el('ul', { 'data-slot': 'community-globe-list' }, [
          each('m', 'state.members', 'm.id', el('li', {}, [el('button', { type: 'button', ':aria-pressed': "m.on ? 'true' : 'false'", '@click': 'controller.select(m.id)' }, [
            el('span', { 'data-slot': 'community-globe-avatar', 'aria-hidden': 'true' }, [when('m.photo', el('img', { ':src': 'm.photo', alt: '', decoding: 'async' })), text('m.initials')]),
            el('span', { 'aria-hidden': 'true' }, [el('b', {}, [text('m.name')]), el('small', {}, [text('m.city'), ' · ', text('m.role')])]),
            el('span', { 'data-slot': 'community-globe-time', 'aria-hidden': 'true', ':data-awake': "m.awake ? '' : undefined" }, [el('b', {}, [text('m.time')]), el('small', {}, [text('m.state')])]),
            el('span', { 'data-slot': 'sr-only' }, [text('m.label')]),
          ])])),
        ]),
      ], { aside: el('button', { type: 'button', 'data-slot': 'community-globe-awake', ':aria-pressed': "state.awakeOnly ? 'true' : 'false'", '@click': 'controller.toggleAwake()' }, ['Awake now']) }),
    ]),
    el('p', { 'data-slot': 'block-note', 'data-bar': '' }, [text('state.count'), ' · ', text('state.awakeCount')]),
  ]),
  demo: { imports: ['worldAtlas', 'communityMembers'], props: { heading: "'Our community'", subheading: "'Members everywhere, and who is up right now.'", geo: 'worldAtlas', members: 'communityMembers' }, events: { select: '`Facing ${e.id}`' } },
})
