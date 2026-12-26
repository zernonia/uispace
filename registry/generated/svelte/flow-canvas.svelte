<script lang="ts">
  // Generated from registry/flow-canvas/flow-canvas.spec.mjs: edit the spec, then run `pnpm generate`.
  // A node editor like React Flow: pan and zoom an infinite canvas, drag and box-select nodes, drag from a handle to connect them, with bezier, step and straight edges, a minimap and controls.
  import { onMount, untrack } from 'svelte'
  import { createFlowCanvas, type FlowNode, type FlowEdge } from '@uispace/core/flow-canvas'

  let { nodes, edges, fitView, background, gap, snapToGrid, minimap, controls, connectionType, panOnScroll, minZoom, maxZoom, onnodeschange, onedgeschange, onconnect, onselectionchange, class: className }: {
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
    onnodeschange?: (event: { nodes: FlowNode[] }) => void
    onedgeschange?: (event: { edges: FlowEdge[] }) => void
    onconnect?: (event: { source: string; target: string; edge: FlowEdge }) => void
    onselectionchange?: (event: { nodes: string[]; edges: string[] }) => void
    class?: string
  } = $props()

  const controller = createFlowCanvas({
    nodes: untrack(() => nodes),
    edges: untrack(() => edges),
    fitView: untrack(() => fitView),
    background: untrack(() => background),
    gap: untrack(() => gap),
    snapToGrid: untrack(() => snapToGrid),
    minimap: untrack(() => minimap),
    controls: untrack(() => controls),
    connectionType: untrack(() => connectionType),
    panOnScroll: untrack(() => panOnScroll),
    minZoom: untrack(() => minZoom),
    maxZoom: untrack(() => maxZoom),
    onNodesChange: (event) => onnodeschange?.(event),
    onEdgesChange: (event) => onedgeschange?.(event),
    onConnect: (event) => onconnect?.(event),
    onSelectionChange: (event) => onselectionchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setNodes(nodes))
  $effect(() => controller.setEdges(edges))
  $effect(() => controller.setFitView(fitView))
  $effect(() => controller.setBackground(background))
  $effect(() => controller.setGap(gap))
  $effect(() => controller.setSnapToGrid(snapToGrid))
  $effect(() => controller.setMinimap(minimap))
  $effect(() => controller.setControls(controls))
  $effect(() => controller.setConnectionType(connectionType))
  $effect(() => controller.setPanOnScroll(panOnScroll))
  $effect(() => controller.setMinZoom(minZoom))
  $effect(() => controller.setMaxZoom(maxZoom))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'flow-canvas', controller: controller, agent: {'actions':{'zoomIn':'Zoom in.','zoomOut':'Zoom out.','fitView':'Fit every node in view.','toggleLock':'Lock the canvas against edits, or unlock it.','deleteSelected':'Delete the selected nodes and edges.','getViewport':'Read the pan and zoom.'},'confirm':{'deleteSelected':'Delete the selected nodes and edges.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div data-slot="flow-canvas" tabindex="0" role="application" aria-roledescription="flow editor" data-us="" bind:this={root} aria-label={view.summary} data-dragging={view.dragging || undefined} data-connecting={view.connecting ? '' : undefined} data-locked={view.locked ? '' : undefined} class={className}>
  {#if view.background !== 'none'}
    <div data-slot="flow-canvas-background" aria-hidden="true" data-variant={view.background} style:--gap={view.bg.size} style:--bx={view.bg.x} style:--by={view.bg.y} style:--dot={view.bg.dot}></div>
  {/if}
  <div data-slot="flow-canvas-viewport" style:--vx={view.viewport.x} style:--vy={view.viewport.y} style:--vz={view.viewport.zoom}>
    <svg data-slot="flow-canvas-edges" aria-hidden="true">
      <defs>
        <marker data-slot="flow-canvas-marker" viewBox="-10 -10 20 20" markerWidth="12.5" markerHeight="12.5" refX="0" refY="0" orient="auto-start-reverse" markerUnits="strokeWidth" id={view.uid + '-arrowclosed'}>
          <polyline points="-5,-4 0,0 -5,4 -5,-4" data-closed=""></polyline>
        </marker>
        <marker data-slot="flow-canvas-marker" viewBox="-10 -10 20 20" markerWidth="12.5" markerHeight="12.5" refX="0" refY="0" orient="auto-start-reverse" markerUnits="strokeWidth" id={view.uid + '-arrow'}><polyline points="-5,-4 0,0 -5,4"></polyline></marker>
      </defs>
      {#each view.edges as e (e.id)}
        <g data-slot="flow-canvas-edge" data-id={e.id} data-selected={e.selected ? '' : undefined} data-animated={e.animated ? '' : undefined} data-fresh={e.fresh ? '' : undefined} style:--c={e.color} style:--marker={e.marker}>
          <path data-slot="flow-canvas-edge-hit" d={e.d}></path>
          <path data-slot="flow-canvas-edge-path" d={e.d}></path>
        </g>
      {/each}
      {#if view.connection}
        <path data-slot="flow-canvas-connection" d={view.connection} data-valid={view.connectionValid ? '' : undefined}></path>
      {/if}
    </svg>
    <div data-slot="flow-canvas-labels" aria-hidden="true">
      {#each view.labels as e (e.id)}
        <span data-slot="flow-canvas-edge-label" data-selected={e.selected ? '' : undefined} style:--lx={e.lx} style:--ly={e.ly}>{e.label}</span>
      {/each}
    </div>
    <div data-slot="flow-canvas-nodes">
      {#each view.nodes as n (n.id)}
        <div data-slot="flow-canvas-node" tabindex="0" role="button" data-id={n.id} data-type={n.type} aria-pressed={n.selected ? 'true' : 'false'} aria-label={n.aria} data-selected={n.selected ? '' : undefined} style:--nx={n.x} style:--ny={n.y} style:--nw={n.width} style:--c={n.color} style:--i={n.index}>
          {#if n.icon}
            <span data-slot="flow-canvas-node-icon" aria-hidden="true">{n.icon}</span>
          {/if}
          <span data-slot="flow-canvas-node-body">
            <b>{n.label}</b>
            {#if n.description}
              <small>{n.description}</small>
            {/if}
          </span>
          {#each n.handles as h (h.id)}
            <span data-slot="flow-canvas-handle" aria-hidden="true" data-node={h.node} data-kind={h.kind} data-side={h.side} data-active={h.active ? '' : undefined} data-valid={h.valid ? '' : undefined}></span>
          {/each}
        </div>
      {/each}
    </div>
  </div>
  {#if view.box}
    <div data-slot="flow-canvas-selection" aria-hidden="true" style:--sx={view.box?.x ?? '0px'} style:--sy={view.box?.y ?? '0px'} style:--sw={view.box?.w ?? '0px'} style:--sh={view.box?.h ?? '0px'}></div>
  {/if}
  {#if view.controls}
    <div data-slot="flow-canvas-controls" role="toolbar" aria-label="Canvas">
      <button type="button" data-slot="flow-canvas-control" aria-label="Zoom in" disabled={!view.canZoomIn} onclick={() => controller.zoomIn()}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>
      </button>
      <button type="button" data-slot="flow-canvas-control" aria-label="Zoom out" disabled={!view.canZoomOut} onclick={() => controller.zoomOut()}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"></path></svg>
      </button>
      <button type="button" data-slot="flow-canvas-control" aria-label="Fit view" onclick={() => controller.fitView()}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"></path>
        </svg>
      </button>
      <button type="button" data-slot="flow-canvas-control" aria-label="Lock the canvas" aria-pressed={view.locked ? 'true' : 'false'} onclick={() => controller.toggleLock()}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="5" y="11" width="14" height="9" rx="2"></rect>
          <path data-slot="flow-canvas-shackle" d="M8 11V8a4 4 0 0 1 8 0v3"></path>
        </svg>
      </button>
      <span data-slot="flow-canvas-zoom" aria-live="polite">{view.zoomText}</span>
    </div>
  {/if}
  {#if view.minimap}
    <div data-slot="flow-canvas-minimap" aria-hidden="true">
      <svg viewBox={view.mini.viewBox}>
        {#each view.mini.nodes as m (m.id)}
          <rect data-slot="flow-canvas-minimap-node" rx="6" x={m.x} y={m.y} width={m.w} height={m.h} data-selected={m.selected ? '' : undefined} style:--c={m.color}></rect>
        {/each}
        <path data-slot="flow-canvas-minimap-mask" d={view.mini.mask}></path>
        <rect data-slot="flow-canvas-minimap-view" x={view.mini.view.x} y={view.mini.view.y} width={view.mini.view.w} height={view.mini.view.h} stroke-width={view.mini.stroke}></rect>
      </svg>
    </div>
  {/if}
</div>
