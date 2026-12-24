/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Spinner } from '@registry/react/spinner'

export function Example() {
  const [size, setSize] = useState('md')
  return (
    <div className="demo-scene scene-deploy scene-upload">
      <img className="scene-cover" alt="" src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&amp;fit=crop&amp;w=120&amp;h=120&amp;q=75" /><span className="scene-who"><b>Uploading 24 photos</b><small>Kyoto album · 9 left</small></span>
      <div data-slot="stack">
        <Spinner size={size} />
        <div data-slot="controls"><button type="button" onClick={() => setSize(size === 'sm' ? 'md' : size === 'md' ? 'lg' : 'sm')}>Size</button></div>
      </div>
    </div>
  )
}
