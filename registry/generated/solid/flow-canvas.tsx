// Generated from registry/flow-canvas/flow-canvas.spec.mjs: edit the spec, then run `pnpm generate`.
// A node editor like React Flow: pan and zoom an infinite canvas, drag and box-select nodes, drag from a handle to connect them, with bezier, step and straight edges, a minimap and controls.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function FlowCanvas(props: FlowCanvasProps) {
  const controller = createFlowCanvas({
    nodes: props.nodes,
    edges: props.edges,
    fitView: props.fitView,
    background: props.background,
    gap: props.gap,
    snapToGrid: props.snapToGrid,
    minimap: props.minimap,
    controls: props.controls,
    connectionType: props.connectionType,
    panOnScroll: props.panOnScroll,
    minZoom: props.minZoom,
    maxZoom: props.maxZoom,
    onNodesChange: (event) => props.onNodesChange?.(event),
    onEdgesChange: (event) => props.onEdgesChange?.(event),
    onConnect: (event) => props.onConnect?.(event),
    onSelectionChange: (event) => props.onSelectionChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.nodes, (value) => controller.setNodes(value))
  createEffect(() => props.edges, (value) => controller.setEdges(value))
  createEffect(() => props.fitView, (value) => controller.setFitView(value))
  createEffect(() => props.background, (value) => controller.setBackground(value))
  createEffect(() => props.gap, (value) => controller.setGap(value))
  createEffect(() => props.snapToGrid, (value) => controller.setSnapToGrid(value))
  createEffect(() => props.minimap, (value) => controller.setMinimap(value))
  createEffect(() => props.controls, (value) => controller.setControls(value))
  createEffect(() => props.connectionType, (value) => controller.setConnectionType(value))
  createEffect(() => props.panOnScroll, (value) => controller.setPanOnScroll(value))
  createEffect(() => props.minZoom, (value) => controller.setMinZoom(value))
  createEffect(() => props.maxZoom, (value) => controller.setMaxZoom(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'flow-canvas', controller: controller, agent: {'actions':{'zoomIn':'Zoom in.','zoomOut':'Zoom out.','fitView':'Fit every node in view.','toggleLock':'Lock the canvas against edits, or unlock it.','deleteSelected':'Delete the selected nodes and edges.','getViewport':'Read the pan and zoom.'},'confirm':{'deleteSelected':'Delete the selected nodes and edges.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="flow-canvas" tabindex="0" role="application" aria-roledescription="flow editor" data-us="" ref={root} aria-label={state().summary} data-dragging={state().dragging || undefined} data-connecting={state().connecting ? '' : undefined} data-locked={state().locked ? '' : undefined} class={props.class}>
      <Show when={state().background !== 'none'}>
        <div data-slot="flow-canvas-background" aria-hidden="true" data-variant={state().background} style={{ '--gap': state().bg.size, '--bx': state().bg.x, '--by': state().bg.y, '--dot': state().bg.dot }}></div>
      </Show>
      <div data-slot="flow-canvas-viewport" style={{ '--vx': state().viewport.x, '--vy': state().viewport.y, '--vz': state().viewport.zoom }}>
        <svg data-slot="flow-canvas-edges" aria-hidden="true">
          <defs>
            <marker data-slot="flow-canvas-marker" viewBox="-10 -10 20 20" markerWidth="12.5" markerHeight="12.5" refX="0" refY="0" orient="auto-start-reverse" markerUnits="strokeWidth" id={state().uid + '-arrowclosed'}>
              <polyline points="-5,-4 0,0 -5,4 -5,-4" data-closed=""></polyline>
            </marker>
            <marker data-slot="flow-canvas-marker" viewBox="-10 -10 20 20" markerWidth="12.5" markerHeight="12.5" refX="0" refY="0" orient="auto-start-reverse" markerUnits="strokeWidth" id={state().uid + '-arrow'}><polyline points="-5,-4 0,0 -5,4"></polyline></marker>
          </defs>
          <For each={state().edges} keyed={(e: any) => e.id}>
            {(e$: () => any) => (
              <g data-slot="flow-canvas-edge" data-id={e$().id} data-selected={e$().selected ? '' : undefined} data-animated={e$().animated ? '' : undefined} data-fresh={e$().fresh ? '' : undefined} style={{ '--c': e$().color, '--marker': e$().marker }}>
                <path data-slot="flow-canvas-edge-hit" d={e$().d}></path>
                <path data-slot="flow-canvas-edge-path" d={e$().d}></path>
              </g>
            )}
          </For>
          <Show when={state().connection}>
            <path data-slot="flow-canvas-connection" d={state().connection} data-valid={state().connectionValid ? '' : undefined}></path>
          </Show>
        </svg>
        <div data-slot="flow-canvas-labels" aria-hidden="true">
          <For each={state().labels} keyed={(e: any) => e.id}>
            {(e$: () => any) => (
              <span data-slot="flow-canvas-edge-label" data-selected={e$().selected ? '' : undefined} style={{ '--lx': e$().lx, '--ly': e$().ly }}>{e$().label}</span>
            )}
          </For>
        </div>
        <div data-slot="flow-canvas-nodes">
          <For each={state().nodes} keyed={(n: any) => n.id}>
            {(n$: () => any) => (
              <div data-slot="flow-canvas-node" tabindex="0" role="button" data-id={n$().id} data-type={n$().type} aria-pressed={n$().selected ? 'true' : 'false'} aria-label={n$().aria} data-selected={n$().selected ? '' : undefined} style={{ '--nx': n$().x, '--ny': n$().y, '--nw': n$().width, '--c': n$().color, '--i': n$().index }}>
                <Show when={n$().icon}>
                  <span data-slot="flow-canvas-node-icon" aria-hidden="true">{n$().icon}</span>
                </Show>
                <span data-slot="flow-canvas-node-body">
                  <b>{n$().label}</b>
                  <Show when={n$().description}>
                    <small>{n$().description}</small>
                  </Show>
                </span>
                <For each={n$().handles} keyed={(h: any) => h.id}>
                  {(h$: () => any) => (
                    <span data-slot="flow-canvas-handle" aria-hidden="true" data-node={h$().node} data-kind={h$().kind} data-side={h$().side} data-active={h$().active ? '' : undefined} data-valid={h$().valid ? '' : undefined}></span>
                  )}
                </For>
              </div>
            )}
          </For>
        </div>
      </div>
      <Show when={state().box}>
        <div data-slot="flow-canvas-selection" aria-hidden="true" style={{ '--sx': state().box?.x ?? '0px', '--sy': state().box?.y ?? '0px', '--sw': state().box?.w ?? '0px', '--sh': state().box?.h ?? '0px' }}></div>
      </Show>
      <Show when={state().controls}>
        <div data-slot="flow-canvas-controls" role="toolbar" aria-label="Canvas">
          <button type="button" data-slot="flow-canvas-control" aria-label="Zoom in" disabled={!state().canZoomIn} onClick={() => controller.zoomIn()}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>
          </button>
          <button type="button" data-slot="flow-canvas-control" aria-label="Zoom out" disabled={!state().canZoomOut} onClick={() => controller.zoomOut()}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"></path></svg>
          </button>
          <button type="button" data-slot="flow-canvas-control" aria-label="Fit view" onClick={() => controller.fitView()}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"></path>
            </svg>
          </button>
          <button type="button" data-slot="flow-canvas-control" aria-label="Lock the canvas" aria-pressed={state().locked ? 'true' : 'false'} onClick={() => controller.toggleLock()}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="5" y="11" width="14" height="9" rx="2"></rect>
              <path data-slot="flow-canvas-shackle" d="M8 11V8a4 4 0 0 1 8 0v3"></path>
            </svg>
          </button>
          <span data-slot="flow-canvas-zoom" aria-live="polite">{state().zoomText}</span>
        </div>
      </Show>
      <Show when={state().minimap}>
        <div data-slot="flow-canvas-minimap" aria-hidden="true">
          <svg viewBox={state().mini.viewBox}>
            <For each={state().mini.nodes} keyed={(m: any) => m.id}>
              {(m$: () => any) => (
                <rect data-slot="flow-canvas-minimap-node" rx="6" x={m$().x} y={m$().y} width={m$().w} height={m$().h} data-selected={m$().selected ? '' : undefined} style={{ '--c': m$().color }}></rect>
              )}
            </For>
            <path data-slot="flow-canvas-minimap-mask" d={state().mini.mask}></path>
            <rect data-slot="flow-canvas-minimap-view" x={state().mini.view.x} y={state().mini.view.y} width={state().mini.view.w} height={state().mini.view.h} stroke-width={state().mini.stroke}></rect>
          </svg>
        </div>
      </Show>
    </div>
  )
}
