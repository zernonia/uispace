<script setup lang="ts">
// Generated from registry/flow-canvas/flow-canvas.spec.mjs: edit the spec, then run `pnpm generate`.
// A node editor like React Flow: pan and zoom an infinite canvas, drag and box-select nodes, drag from a handle to connect them, with bezier, step and straight edges, a minimap and controls.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFlowCanvas, type FlowNode, type FlowEdge } from '@uispace/core/flow-canvas'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ nodes: FlowNode[]; edges: FlowEdge[]; fitView?: boolean; background?: 'dots' | 'lines' | 'none'; gap?: number; snapToGrid?: boolean; minimap?: boolean; controls?: boolean; connectionType?: 'bezier' | 'smoothstep' | 'step' | 'straight'; panOnScroll?: boolean; minZoom?: number; maxZoom?: number }>(), { fitView: undefined, snapToGrid: undefined, minimap: undefined, controls: undefined, panOnScroll: undefined })
const emit = defineEmits<{ nodesChange: [event: { nodes: FlowNode[] }]; edgesChange: [event: { edges: FlowEdge[] }]; connect: [event: { source: string; target: string; edge: FlowEdge }]; selectionChange: [event: { nodes: string[]; edges: string[] }] }>()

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
  onNodesChange: (event) => emit('nodesChange', event),
  onEdgesChange: (event) => emit('edgesChange', event),
  onConnect: (event) => emit('connect', event),
  onSelectionChange: (event) => emit('selectionChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.nodes, (value) => controller.setNodes(value))
watch(() => props.edges, (value) => controller.setEdges(value))
watch(() => props.fitView, (value) => controller.setFitView(value))
watch(() => props.background, (value) => controller.setBackground(value))
watch(() => props.gap, (value) => controller.setGap(value))
watch(() => props.snapToGrid, (value) => controller.setSnapToGrid(value))
watch(() => props.minimap, (value) => controller.setMinimap(value))
watch(() => props.controls, (value) => controller.setControls(value))
watch(() => props.connectionType, (value) => controller.setConnectionType(value))
watch(() => props.panOnScroll, (value) => controller.setPanOnScroll(value))
watch(() => props.minZoom, (value) => controller.setMinZoom(value))
watch(() => props.maxZoom, (value) => controller.setMaxZoom(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'flow-canvas', controller: controller, agent: {'actions':{'zoomIn':'Zoom in.','zoomOut':'Zoom out.','fitView':'Fit every node in view.','toggleLock':'Lock the canvas against edits, or unlock it.','deleteSelected':'Delete the selected nodes and edges.','getViewport':'Read the pan and zoom.'},'confirm':{'deleteSelected':'Delete the selected nodes and edges.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="flow-canvas" tabindex="0" role="application" aria-roledescription="flow editor" data-us="" ref="root" :aria-label="state.summary" :data-dragging="state.dragging || undefined" :data-connecting="state.connecting ? '' : undefined" :data-locked="state.locked ? '' : undefined">
    <div v-if="state.background !== 'none'" data-slot="flow-canvas-background" aria-hidden="true" :data-variant="state.background" :style="{ '--gap': state.bg.size, '--bx': state.bg.x, '--by': state.bg.y, '--dot': state.bg.dot }"></div>
    <div data-slot="flow-canvas-viewport" :style="{ '--vx': state.viewport.x, '--vy': state.viewport.y, '--vz': state.viewport.zoom }">
      <svg data-slot="flow-canvas-edges" aria-hidden="true">
        <defs>
          <marker data-slot="flow-canvas-marker" viewBox="-10 -10 20 20" markerWidth="12.5" markerHeight="12.5" refX="0" refY="0" orient="auto-start-reverse" markerUnits="strokeWidth" :id="state.uid + '-arrowclosed'">
            <polyline points="-5,-4 0,0 -5,4 -5,-4" data-closed=""></polyline>
          </marker>
          <marker data-slot="flow-canvas-marker" viewBox="-10 -10 20 20" markerWidth="12.5" markerHeight="12.5" refX="0" refY="0" orient="auto-start-reverse" markerUnits="strokeWidth" :id="state.uid + '-arrow'"><polyline points="-5,-4 0,0 -5,4"></polyline></marker>
        </defs>
        <g v-for="e in state.edges" :key="e.id" data-slot="flow-canvas-edge" :data-id="e.id" :data-selected="e.selected ? '' : undefined" :data-animated="e.animated ? '' : undefined" :data-fresh="e.fresh ? '' : undefined" :style="{ '--c': e.color, '--marker': e.marker }">
          <path data-slot="flow-canvas-edge-hit" :d="e.d"></path>
          <path data-slot="flow-canvas-edge-path" :d="e.d"></path>
        </g>
        <path v-if="state.connection" data-slot="flow-canvas-connection" :d="state.connection" :data-valid="state.connectionValid ? '' : undefined"></path>
      </svg>
      <div data-slot="flow-canvas-labels" aria-hidden="true">
        <span v-for="e in state.labels" :key="e.id" data-slot="flow-canvas-edge-label" :data-selected="e.selected ? '' : undefined" :style="{ '--lx': e.lx, '--ly': e.ly }">{{ e.label }}</span>
      </div>
      <div data-slot="flow-canvas-nodes">
        <div v-for="n in state.nodes" :key="n.id" data-slot="flow-canvas-node" tabindex="0" role="button" :data-id="n.id" :data-type="n.type" :aria-pressed="n.selected ? 'true' : 'false'" :aria-label="n.aria" :data-selected="n.selected ? '' : undefined" :style="{ '--nx': n.x, '--ny': n.y, '--nw': n.width, '--c': n.color, '--i': n.index }">
          <span v-if="n.icon" data-slot="flow-canvas-node-icon" aria-hidden="true">{{ n.icon }}</span>
          <span data-slot="flow-canvas-node-body">
            <b>{{ n.label }}</b>
            <small v-if="n.description">{{ n.description }}</small>
          </span>
          <span v-for="h in n.handles" :key="h.id" data-slot="flow-canvas-handle" aria-hidden="true" :data-node="h.node" :data-kind="h.kind" :data-side="h.side" :data-active="h.active ? '' : undefined" :data-valid="h.valid ? '' : undefined"></span>
        </div>
      </div>
    </div>
    <div v-if="state.box" data-slot="flow-canvas-selection" aria-hidden="true" :style="{ '--sx': state.box?.x ?? '0px', '--sy': state.box?.y ?? '0px', '--sw': state.box?.w ?? '0px', '--sh': state.box?.h ?? '0px' }"></div>
    <div v-if="state.controls" data-slot="flow-canvas-controls" role="toolbar" aria-label="Canvas">
      <button type="button" data-slot="flow-canvas-control" aria-label="Zoom in" :disabled="!state.canZoomIn" @click="controller.zoomIn()">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>
      </button>
      <button type="button" data-slot="flow-canvas-control" aria-label="Zoom out" :disabled="!state.canZoomOut" @click="controller.zoomOut()">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"></path></svg>
      </button>
      <button type="button" data-slot="flow-canvas-control" aria-label="Fit view" @click="controller.fitView()">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"></path>
        </svg>
      </button>
      <button type="button" data-slot="flow-canvas-control" aria-label="Lock the canvas" :aria-pressed="state.locked ? 'true' : 'false'" @click="controller.toggleLock()">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="5" y="11" width="14" height="9" rx="2"></rect>
          <path data-slot="flow-canvas-shackle" d="M8 11V8a4 4 0 0 1 8 0v3"></path>
        </svg>
      </button>
      <span data-slot="flow-canvas-zoom" aria-live="polite">{{ state.zoomText }}</span>
    </div>
    <div v-if="state.minimap" data-slot="flow-canvas-minimap" aria-hidden="true">
      <svg :viewBox="state.mini.viewBox">
        <rect v-for="m in state.mini.nodes" :key="m.id" data-slot="flow-canvas-minimap-node" rx="6" :x="m.x" :y="m.y" :width="m.w" :height="m.h" :data-selected="m.selected ? '' : undefined" :style="{ '--c': m.color }"></rect>
        <path data-slot="flow-canvas-minimap-mask" :d="state.mini.mask"></path>
        <rect data-slot="flow-canvas-minimap-view" :x="state.mini.view.x" :y="state.mini.view.y" :width="state.mini.view.w" :height="state.mini.view.h" :stroke-width="state.mini.stroke"></rect>
      </svg>
    </div>
  </div>
</template>
