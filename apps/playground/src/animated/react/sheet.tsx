/** @jsxImportSource react */
import { useState } from 'react'
import { Sheet } from '@registry/react/sheet'
import { useLog } from '../../components/react/log'
import { SNAPS, tracks, snapName } from '../items'

export function Example() {
  const log = useLog()
  const [snap, setSnap] = useState(0)
  return (
    <div className="sheet-demo">
      <div data-slot="controls">
        <button type="button" onClick={() => setSnap(1)}>Open</button>
        <button type="button" onClick={() => setSnap(2)}>Full</button>
      </div>
      <Sheet snaps={SNAPS} snap={snap} onSnapChange={(e) => { setSnap(e.snap); log(snapName(e.snap)) }}>
        <h3>Up next</h3>
        <ul className="sheet-rows">{tracks.map((t) => <li key={t.id}><img src={t.image} alt="" /><b>{t.title}</b><small>{t.artist}</small></li>)}</ul>
      </Sheet>
    </div>
  )
}
