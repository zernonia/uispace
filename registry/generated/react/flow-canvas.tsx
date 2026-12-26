'use client'
// Generated from registry/flow-canvas/flow-canvas.spec.mjs: edit the spec, then run `pnpm generate`.
// A node editor like React Flow: pan and zoom an infinite canvas, drag and box-select nodes, drag from a handle to connect them, with bezier, step and straight edges, a minimap and controls.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createFlowCanvas, type FlowNode, type FlowEdge } from '@uispace/core/flow-canvas'

export interface FlowCanvasProps {
  nodes: FlowNode[]
  edges: FlowEdge[]
  fitView?: boolean
  background?: 'dots' | 'lines' | 'none'
  gap?: number
  snapToGrid?: boolean
  minimap?: boolean
  controls?: boolean
  connectionType?: 'bezier' | 'smoothstep' | 'step' | 'straight'
  panOnScroll?: boolean
  minZoom?: number
  maxZoom?: number
  onNodesChange?: (event: { nodes: FlowNode[] }) => void
  onEdgesChange?: (event: { edges: FlowEdge[] }) => void
  onConnect?: (event: { source: string; target: string; edge: FlowEdge }) => void
  onSelectionChange?: (event: { nodes: string[]; edges: string[] }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function FlowCanvas(props: FlowCanvasProps) {
  const [controller] = useState(() => createFlowCanvas({ nodes: props.nodes, edges: props.edges, fitView: props.fitView, background: props.background, gap: props.gap, snapToGrid: props.snapToGrid, minimap: props.minimap, controls: props.controls, connectionType: props.connectionType, panOnScroll: props.panOnScroll, minZoom: props.minZoom, maxZoom: props.maxZoom }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onNodesChange: props.onNodesChange, onEdgesChange: props.onEdgesChange, onConnect: props.onConnect, onSelectionChange: props.onSelectionChange })
  })
  useEffect(() => controller.setNodes(props.nodes), [controller, props.nodes])
  useEffect(() => controller.setEdges(props.edges), [controller, props.edges])
  useEffect(() => controller.setFitView(props.fitView), [controller, props.fitView])
  useEffect(() => controller.setBackground(props.background), [controller, props.background])
  useEffect(() => controller.setGap(props.gap), [controller, props.gap])
  useEffect(() => controller.setSnapToGrid(props.snapToGrid), [controller, props.snapToGrid])
  useEffect(() => controller.setMinimap(props.minimap), [controller, props.minimap])
  useEffect(() => controller.setControls(props.controls), [controller, props.controls])
  useEffect(() => controller.setConnectionType(props.connectionType), [controller, props.connectionType])
  useEffect(() => controller.setPanOnScroll(props.panOnScroll), [controller, props.panOnScroll])
  useEffect(() => controller.setMinZoom(props.minZoom), [controller, props.minZoom])
  useEffect(() => controller.setMaxZoom(props.maxZoom), [controller, props.maxZoom])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'flow-canvas', controller: controller, agent: {'actions':{'zoomIn':'Zoom in.','zoomOut':'Zoom out.','fitView':'Fit every node in view.','toggleLock':'Lock the canvas against edits, or unlock it.','deleteSelected':'Delete the selected nodes and edges.','getViewport':'Read the pan and zoom.'},'confirm':{'deleteSelected':'Delete the selected nodes and edges.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="flow-canvas" tabIndex={0} role="application" aria-roledescription="flow editor" data-us="" ref={root} aria-label={state.summary} data-dragging={state.dragging || undefined} data-connecting={state.connecting ? '' : undefined} data-locked={state.locked ? '' : undefined} className={props.className}>
      {state.background !== 'none' ? (
        <div data-slot="flow-canvas-background" aria-hidden="true" data-variant={state.background} style={{ '--gap': state.bg.size, '--bx': state.bg.x, '--by': state.bg.y, '--dot': state.bg.dot } as CSSProperties}></div>
      ) : null}
      <div data-slot="flow-canvas-viewport" style={{ '--vx': state.viewport.x, '--vy': state.viewport.y, '--vz': state.viewport.zoom } as CSSProperties}>
        <svg data-slot="flow-canvas-edges" aria-hidden="true">
          <defs>
            <marker data-slot="flow-canvas-marker" viewBox="-10 -10 20 20" markerWidth="12.5" markerHeight="12.5" refX="0" refY="0" orient="auto-start-reverse" markerUnits="strokeWidth" id={state.uid + '-arrowclosed'}>
              <polyline points="-5,-4 0,0 -5,4 -5,-4" data-closed=""></polyline>
            </marker>
            <marker data-slot="flow-canvas-marker" viewBox="-10 -10 20 20" markerWidth="12.5" markerHeight="12.5" refX="0" refY="0" orient="auto-start-reverse" markerUnits="strokeWidth" id={state.uid + '-arrow'}><polyline points="-5,-4 0,0 -5,4"></polyline></marker>
          </defs>
          {state.edges.map((e) => (
            <g key={e.id} data-slot="flow-canvas-edge" data-id={e.id} data-selected={e.selected ? '' : undefined} data-animated={e.animated ? '' : undefined} data-fresh={e.fresh ? '' : undefined} style={{ '--c': e.color, '--marker': e.marker } as CSSProperties}>
              <path data-slot="flow-canvas-edge-hit" d={e.d}></path>
              <path data-slot="flow-canvas-edge-path" d={e.d}></path>
            </g>
          ))}
          {state.connection ? (
            <path data-slot="flow-canvas-connection" d={state.connection} data-valid={state.connectionValid ? '' : undefined}></path>
          ) : null}
        </svg>
        <div data-slot="flow-canvas-labels" aria-hidden="true">
          {state.labels.map((e) => (
            <span key={e.id} data-slot="flow-canvas-edge-label" data-selected={e.selected ? '' : undefined} style={{ '--lx': e.lx, '--ly': e.ly } as CSSProperties}>{e.label}</span>
          ))}
        </div>
        <div data-slot="flow-canvas-nodes">
          {state.nodes.map((n) => (
            <div key={n.id} data-slot="flow-canvas-node" tabIndex={0} role="button" data-id={n.id} data-type={n.type} aria-pressed={n.selected ? 'true' : 'false'} aria-label={n.aria} data-selected={n.selected ? '' : undefined} style={{ '--nx': n.x, '--ny': n.y, '--nw': n.width, '--c': n.color, '--i': n.index } as CSSProperties}>
              {n.icon ? (
                <span data-slot="flow-canvas-node-icon" aria-hidden="true">{n.icon}</span>
              ) : null}
              <span data-slot="flow-canvas-node-body">
                <b>{n.label}</b>
                {n.description ? (
                  <small>{n.description}</small>
                ) : null}
              </span>
              {n.handles.map((h) => (
                <span key={h.id} data-slot="flow-canvas-handle" aria-hidden="true" data-node={h.node} data-kind={h.kind} data-side={h.side} data-active={h.active ? '' : undefined} data-valid={h.valid ? '' : undefined}></span>
              ))}
            </div>
          ))}
        </div>
      </div>
      {state.box ? (
        <div data-slot="flow-canvas-selection" aria-hidden="true" style={{ '--sx': state.box?.x ?? '0px', '--sy': state.box?.y ?? '0px', '--sw': state.box?.w ?? '0px', '--sh': state.box?.h ?? '0px' } as CSSProperties}></div>
      ) : null}
      {state.controls ? (
        <div data-slot="flow-canvas-controls" role="toolbar" aria-label="Canvas">
          <button type="button" data-slot="flow-canvas-control" aria-label="Zoom in" disabled={!state.canZoomIn} onClick={() => controller.zoomIn()}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>
          </button>
          <button type="button" data-slot="flow-canvas-control" aria-label="Zoom out" disabled={!state.canZoomOut} onClick={() => controller.zoomOut()}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"></path></svg>
          </button>
          <button type="button" data-slot="flow-canvas-control" aria-label="Fit view" onClick={() => controller.fitView()}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"></path>
            </svg>
          </button>
          <button type="button" data-slot="flow-canvas-control" aria-label="Lock the canvas" aria-pressed={state.locked ? 'true' : 'false'} onClick={() => controller.toggleLock()}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="5" y="11" width="14" height="9" rx="2"></rect>
              <path data-slot="flow-canvas-shackle" d="M8 11V8a4 4 0 0 1 8 0v3"></path>
            </svg>
          </button>
          <span data-slot="flow-canvas-zoom" aria-live="polite">{state.zoomText}</span>
        </div>
      ) : null}
      {state.minimap ? (
        <div data-slot="flow-canvas-minimap" aria-hidden="true">
          <svg viewBox={state.mini.viewBox}>
            {state.mini.nodes.map((m) => (
              <rect key={m.id} data-slot="flow-canvas-minimap-node" rx="6" x={m.x} y={m.y} width={m.w} height={m.h} data-selected={m.selected ? '' : undefined} style={{ '--c': m.color } as CSSProperties}></rect>
            ))}
            <path data-slot="flow-canvas-minimap-mask" d={state.mini.mask}></path>
            <rect data-slot="flow-canvas-minimap-view" x={state.mini.view.x} y={state.mini.view.y} width={state.mini.view.w} height={state.mini.view.h} strokeWidth={state.mini.stroke}></rect>
          </svg>
        </div>
      ) : null}
    </div>
  )
}
