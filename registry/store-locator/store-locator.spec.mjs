import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head } from '../_block-parts.mjs'
import TileMap from '../tile-map/tile-map.spec.mjs'
import InputGroup from '../input-group/input-group.spec.mjs'

export default defineComponent({
  name: 'StoreLocator',
  slug: 'store-locator',
  block: 'Maps',
  description: 'Find a store: search the list, pick one in the list or on the map and both follow, and see which are open now.',
  controller: { create: 'createStoreLocator', from: '@uispace/maps/blocks/store-locator', types: ['StoreLocation'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    // Stores: id, name, address, lng, lat, opens and closes (hours, 7.5 = 7:30) and optional tags.
    { name: 'stores', type: 'StoreLocation[]', sync: 'setStores' },
    { name: 'query', type: 'string', sync: 'setQuery', optional: true },
    { name: 'selected', type: 'string', sync: 'setSelected', optional: true },
  ],
  events: [{ name: 'select', type: '{ id: string }', option: 'onSelect' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      search: 'Filter the stores: pass the search text.',
      select: 'Choose a store, in the list and on the map: pass its id.',
    },
  },
  mount: 'root',
  template: section('store-locator', [
    head(),
    el('div', { 'data-slot': 'store-locator-grid' }, [
      el('div', { 'data-slot': 'store-locator-side' }, [
        use(InputGroup, { ':value': 'state.query', placeholder: 'Search by name or street', type: 'search', '@valueChange': 'controller.search($event.value)' }),
        el('p', { 'data-slot': 'block-note', role: 'status' }, [text('state.count')]),
        el('ul', { 'data-slot': 'store-locator-list' }, [
          each('s', 'state.rows', 's.id', el('li', {}, [el('button', { type: 'button', ':aria-pressed': "s.on ? 'true' : 'false'", '@click': 'controller.select(s.id)' }, [
            el('span', {}, [el('b', {}, [text('s.name')]), el('small', {}, [text('s.address')]), when('s.tags', el('small', {}, [text('s.tags')]))]),
            el('span', { 'data-slot': 'store-locator-hours', ':data-open': "s.open ? '' : undefined" }, [el('b', {}, [text('s.openText')]), el('small', {}, [text('s.hours')])]),
          ])])),
        ]),
        when('state.empty', el('p', { 'data-slot': 'store-locator-empty' }, ['No store matches. Try a street or a neighbourhood.'])),
      ]),
      use(TileMap, { ':markers': 'state.markers', ':selected': 'state.selected', '@select': 'controller.select($event.id)' }),
    ]),
  ]),
  demo: { imports: ['coffeeStores'], props: { heading: "'Find a café'", subheading: "'Seven roasters across the city: search, or pick one on the map.'", stores: 'coffeeStores' }, events: { select: '`Store: ${e.id}`' } },
})
