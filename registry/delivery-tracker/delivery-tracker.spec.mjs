import { defineComponent, el, text, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import RouteMap from '../route-map/route-map.spec.mjs'
import Steps from '../steps/steps.spec.mjs'
import DataList from '../data-list/data-list.spec.mjs'

export default defineComponent({
  name: 'DeliveryTracker',
  slug: 'delivery-tracker',
  block: 'Maps',
  description: 'An order on its way: play the courier’s trip on the route map while the panel shows the order’s steps, the courier and what is in the bag, and marks it delivered when they arrive.',
  controller: { create: 'createDeliveryTracker', from: '@uispace/core/blocks/delivery-tracker', types: ['MapRoute', 'MapMarker', 'DataEntry', 'DeliveryOrder'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    // The courier's route: coords, distance (m) and duration (s).
    { name: 'route', type: 'MapRoute', sync: 'setRoute' },
    // Pickup and drop-off pins.
    { name: 'stops', type: 'MapMarker[]', sync: 'setStops', optional: true },
    // id, place, address, courier, vehicle, photo, items and total.
    { name: 'order', type: 'DeliveryOrder', sync: 'setOrder' },
  ],
  events: [{ name: 'delivered', type: '{ id: string }', option: 'onDelivered' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      arrive: 'Mark the order delivered.',
      reset: 'Start the trip again from the beginning.',
    },
  },
  mount: 'root',
  template: section('delivery-tracker', [
    head(),
    el('div', { 'data-slot': 'delivery-tracker-grid' }, [
      el('div', { 'data-slot': 'delivery-tracker-map' }, [use(RouteMap, { ':routes': 'state.routes', ':stops': 'state.stops', '@arrive': 'controller.arrive()' })]),
      panel('order', text('state.orderId'), [
        el('div', { 'data-slot': 'delivery-tracker-status', role: 'status', ':data-done': "state.delivered ? '' : undefined" }, [el('b', {}, [text('state.status')]), el('small', {}, [text('state.eta')])]),
        use(Steps, { ':items': 'state.steps', ':current': 'state.current' }),
        el('div', { 'data-slot': 'delivery-tracker-courier' }, [
          el('span', { 'data-slot': 'delivery-tracker-avatar', 'aria-hidden': 'true' }, [when('state.photo', el('img', { ':src': 'state.photo', alt: '', decoding: 'async' })), text('state.initials')]),
          el('span', {}, [el('b', {}, [text('state.courier')]), el('small', {}, [text('state.vehicle')])]),
        ]),
        el('div', { 'data-slot': 'delivery-tracker-where' }, [el('small', {}, ['From ', text('state.place')]), el('b', {}, [text('state.address')])]),
        use(DataList, { ':items': 'state.items' }),
        el('p', { 'data-slot': 'delivery-tracker-total' }, [el('span', {}, ['Total']), el('b', {}, [text('state.total')])]),
      ]),
    ]),
  ]),
  demo: { imports: ['courierRoute', 'deliveryStops', 'deliveryOrder'], props: { heading: "'Your order is on its way'", subheading: "'Press play to follow the courier.'", route: 'courierRoute', stops: 'deliveryStops', order: 'deliveryOrder' }, events: { delivered: '`Delivered ${e.id}`' } },
})
