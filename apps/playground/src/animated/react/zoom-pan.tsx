/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ZoomPan } from '@registry/react/zoom-pan'

export function Example() {
  return (
    <div className="demo-scene scene-canvas">
      <ZoomPan controls={true} maxScale={6}><img className="zoom-pan-demo" src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=2000&q=75" alt="Yasaka pagoda above the rooftops of Kyoto" width="2000" height="1333" decoding="async" draggable="false" /></ZoomPan>
    </div>
  )
}
