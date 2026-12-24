/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Card } from '@registry/react/card'

export function Example() {
  return (
    <Card title={<span>Cabin in Lofoten</span>} description={<span>Two nights, 11 to 13 March</span>} action={<span data-slot="badge" >★ 4.9</span>} footer={<button data-slot="button" data-variant="solid" type="button">Reserve for $240</button>}><div className="card-demo"><img className="card-demo-photo" alt="" src="https://images.unsplash.com/photo-1508592931388-95bc7b61033d?auto=format&amp;fit=crop&amp;w=720&amp;h=360&amp;q=75" /><span>On the edge of a quiet fjord, with a sauna and a rowing boat.</span></div></Card>
  )
}
