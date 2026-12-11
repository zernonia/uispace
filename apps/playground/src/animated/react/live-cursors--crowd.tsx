/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { LiveCursors } from '@registry/react/live-cursors'
import { peers, peersCrowd } from '../items'

export function Example() {
  return (
    <LiveCursors peers={peersCrowd}><div className="scene-board"><b>Launch plan</b><span>Q3 · 4 people editing</span><i></i><i></i><i></i></div></LiveCursors>
  )
}
