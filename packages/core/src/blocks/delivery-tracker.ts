// Delivery tracker: an order on its way. The route map plays the courier's trip; the panel
// beside it shows the order's steps, the courier and what is in the bag, and marks it delivered
// when the courier arrives.
import { define } from '../define'
import type { MapRoute } from '../components/route-map'
import type { MapMarker } from '../components/tile-map'
import type { DataEntry } from '../components/data-list'
import { keep } from './map-memo'
export type { MapRoute, MapMarker, DataEntry }

export interface DeliveryOrder { id: string; place: string; address: string; courier: string; vehicle: string; photo?: string; items: DataEntry[]; total: string }
type Options = { heading?: string; subheading?: string; route: MapRoute; stops?: MapMarker[]; order: DeliveryOrder; onDelivered?: (e: { id: string }) => void }

const STEPS = [{ id: 'placed', label: 'Ordered' }, { id: 'ready', label: 'Picked up' }, { id: 'way', label: 'On the way' }, { id: 'done', label: 'Delivered' }]

export function createDeliveryTracker(options: Options) {
  const routes = keep<MapRoute[]>()
  return define(options, {
    props: ['heading', 'subheading', 'route', 'stops', 'order'],
    local: { delivered: false },
    reveal: 0.15,
    view: (p, l) => {
      const o = p.order
      const mins = p.route?.duration ? Math.round(p.route.duration / 60) : 0
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        routes: routes([p.route], () => (p.route ? [p.route] : [])),
        stops: p.stops ?? [],
        steps: STEPS,
        current: l.delivered ? 3 : 2,
        status: l.delivered ? 'Delivered' : 'On the way',
        eta: l.delivered ? 'Enjoy your order' : mins ? `Arrives in about ${mins} min` : 'Arriving soon',
        orderId: o ? `Order #${o.id}` : '',
        place: o?.place ?? '', address: o?.address ?? '',
        courier: o?.courier ?? '', vehicle: o?.vehicle ?? '', photo: o?.photo ?? '',
        initials: (o?.courier ?? '').split(' ').map((w) => w[0]).join('').slice(0, 2),
        items: o?.items ?? [], total: o?.total ?? '',
        delivered: l.delivered,
      }
    },
    actions: (ctx) => ({
      arrive() {
        ctx.update({ delivered: true })
        ctx.emit('delivered', { id: ctx.props().order?.id ?? '' })
      },
      /** Picks the trip up again from the start: on the way, not yet delivered. */
      reset() {
        ctx.update({ delivered: false })
      },
    }),
  })
}
