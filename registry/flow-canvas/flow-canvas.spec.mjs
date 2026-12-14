import { defineComponent, el, text, each, when } from '../spec.mjs'

const ICON = {
  plus: el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, [el('path', { d: 'M12 5v14M5 12h14' })]),
  minus: el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, [el('path', { d: 'M5 12h14' })]),
  fit: el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, [el('path', { d: 'M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4' })]),
  lock: el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, [el('rect', { x: '5', y: '11', width: '14', height: '9', rx: '2' }), el('path', { 'data-slot': 'flow-canvas-shackle', d: 'M8 11V8a4 4 0 0 1 8 0v3' })]),
}

export default defineComponent({
  name: 'FlowCanvas',
  slug: 'flow-canvas',
  description: 'A node editor like React Flow: pan and zoom an infinite canvas, drag and box-select nodes, drag from a handle to connect them, with bezier, step and straight edges, a minimap and controls.',
  controller: { create: 'createFlowCanvas', from: '@uispace/core/flow-canvas', types: ['FlowNode', 'FlowEdge'] },
  props: [
    // Nodes: id, position { x, y }, label, and optional type ('default', 'input', 'output'), description, icon, color, sourcePosition, targetPosition, width, draggable.
    { name: 'nodes', type: 'FlowNode[]', sync: 'setNodes' },
    // Edges: id, source, target, and optional type ('bezier', 'smoothstep', 'step', 'straight'), label, animated, markerEnd ('arrow' or 'arrowclosed'), color.
    { name: 'edges', type: 'FlowEdge[]', sync: 'setEdges' },
    { name: 'fitView', type: 'boolean', sync: 'setFitView', optional: true },
    { name: 'background', type: "'dots' | 'lines' | 'none'", sync: 'setBackground', optional: true },
    { name: 'gap', type: 'number', sync: 'setGap', optional: true },
    { name: 'snapToGrid', type: 'boolean', sync: 'setSnapToGrid', optional: true },
    { name: 'minimap', type: 'boolean', sync: 'setMinimap', optional: true },
    { name: 'controls', type: 'boolean', sync: 'setControls', optional: true },
    { name: 'connectionType', type: "'bezier' | 'smoothstep' | 'step' | 'straight'", sync: 'setConnectionType', optional: true },
    { name: 'panOnScroll', type: 'boolean', sync: 'setPanOnScroll', optional: true },
    { name: 'minZoom', type: 'number', sync: 'setMinZoom', optional: true },
    { name: 'maxZoom', type: 'number', sync: 'setMaxZoom', optional: true },
  ],
  events: [
    { name: 'nodesChange', type: '{ nodes: FlowNode[] }', option: 'onNodesChange' },
    { name: 'edgesChange', type: '{ edges: FlowEdge[] }', option: 'onEdgesChange' },
    { name: 'connect', type: '{ source: string; target: string; edge: FlowEdge }', option: 'onConnect' },
    { name: 'selectionChange', type: '{ nodes: string[]; edges: string[] }', option: 'onSelectionChange' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      zoomIn: 'Zoom in.',
      zoomOut: 'Zoom out.',
      fitView: 'Fit every node in view.',
      toggleLock: 'Lock the canvas against edits, or unlock it.',
      deleteSelected: 'Delete the selected nodes and edges.',
      getViewport: 'Read the pan and zoom.',
    },
    // A person approves these first.
    confirm: { deleteSelected: 'Delete the selected nodes and edges.' },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'flow-canvas', ref: 'root', tabindex: '0', role: 'application', 'aria-roledescription': 'flow editor', ':aria-label': 'state.summary', ':data-dragging': 'state.dragging || undefined', ':data-connecting': "state.connecting ? '' : undefined", ':data-locked': "state.locked ? '' : undefined" }, [
    when("state.background !== 'none'", el('div', { 'data-slot': 'flow-canvas-background', 'aria-hidden': 'true', ':data-variant': 'state.background', '--gap': 'state.bg.size', '--bx': 'state.bg.x', '--by': 'state.bg.y', '--dot': 'state.bg.dot' })),
    el('div', { 'data-slot': 'flow-canvas-viewport', '--vx': 'state.viewport.x', '--vy': 'state.viewport.y', '--vz': 'state.viewport.zoom' }, [
      el('svg', { 'data-slot': 'flow-canvas-edges', 'aria-hidden': 'true' }, [
        el('defs', {}, [
          el('marker', { ':id': "state.uid + '-arrowclosed'", 'data-slot': 'flow-canvas-marker', viewBox: '-10 -10 20 20', markerWidth: '12.5', markerHeight: '12.5', refX: '0', refY: '0', orient: 'auto-start-reverse', markerUnits: 'strokeWidth' }, [
            el('polyline', { points: '-5,-4 0,0 -5,4 -5,-4', 'data-closed': '' }),
          ]),
          el('marker', { ':id': "state.uid + '-arrow'", 'data-slot': 'flow-canvas-marker', viewBox: '-10 -10 20 20', markerWidth: '12.5', markerHeight: '12.5', refX: '0', refY: '0', orient: 'auto-start-reverse', markerUnits: 'strokeWidth' }, [
            el('polyline', { points: '-5,-4 0,0 -5,4' }),
          ]),
        ]),
        each('e', 'state.edges', 'e.id', el('g', { 'data-slot': 'flow-canvas-edge', ':data-id': 'e.id', ':data-selected': "e.selected ? '' : undefined", ':data-animated': "e.animated ? '' : undefined", ':data-fresh': "e.fresh ? '' : undefined", '--c': 'e.color', '--marker': 'e.marker' }, [
          el('path', { 'data-slot': 'flow-canvas-edge-hit', ':d': 'e.d' }),
          el('path', { 'data-slot': 'flow-canvas-edge-path', ':d': 'e.d' }),
        ])),
        when('state.connection', el('path', { 'data-slot': 'flow-canvas-connection', ':d': 'state.connection', ':data-valid': "state.connectionValid ? '' : undefined" })),
      ]),
      el('div', { 'data-slot': 'flow-canvas-labels', 'aria-hidden': 'true' }, [
        each('e', 'state.labels', 'e.id', el('span', { 'data-slot': 'flow-canvas-edge-label', '--lx': 'e.lx', '--ly': 'e.ly', ':data-selected': "e.selected ? '' : undefined" }, [text('e.label')])),
      ]),
      el('div', { 'data-slot': 'flow-canvas-nodes' }, [
        each('n', 'state.nodes', 'n.id', el('div', { 'data-slot': 'flow-canvas-node', ':data-id': 'n.id', ':data-type': 'n.type', tabindex: '0', role: 'button', ':aria-pressed': "n.selected ? 'true' : 'false'", ':aria-label': 'n.aria', ':data-selected': "n.selected ? '' : undefined", '--nx': 'n.x', '--ny': 'n.y', '--nw': 'n.width', '--c': 'n.color', '--i': 'n.index' }, [
          when('n.icon', el('span', { 'data-slot': 'flow-canvas-node-icon', 'aria-hidden': 'true' }, [text('n.icon')])),
          el('span', { 'data-slot': 'flow-canvas-node-body' }, [
            el('b', {}, [text('n.label')]),
            when('n.description', el('small', {}, [text('n.description')])),
          ]),
          each('h', 'n.handles', 'h.id', el('span', { 'data-slot': 'flow-canvas-handle', 'aria-hidden': 'true', ':data-node': 'h.node', ':data-kind': 'h.kind', ':data-side': 'h.side', ':data-active': "h.active ? '' : undefined", ':data-valid': "h.valid ? '' : undefined" })),
        ])),
      ]),
    ]),
    when('state.box', el('div', { 'data-slot': 'flow-canvas-selection', 'aria-hidden': 'true', '--sx': "state.box?.x ?? '0px'", '--sy': "state.box?.y ?? '0px'", '--sw': "state.box?.w ?? '0px'", '--sh': "state.box?.h ?? '0px'" })),
    when('state.controls', el('div', { 'data-slot': 'flow-canvas-controls', role: 'toolbar', 'aria-label': 'Canvas' }, [
      el('button', { type: 'button', 'data-slot': 'flow-canvas-control', 'aria-label': 'Zoom in', ':disabled': '!state.canZoomIn', '@click': 'controller.zoomIn()' }, [ICON.plus]),
      el('button', { type: 'button', 'data-slot': 'flow-canvas-control', 'aria-label': 'Zoom out', ':disabled': '!state.canZoomOut', '@click': 'controller.zoomOut()' }, [ICON.minus]),
      el('button', { type: 'button', 'data-slot': 'flow-canvas-control', 'aria-label': 'Fit view', '@click': 'controller.fitView()' }, [ICON.fit]),
      el('button', { type: 'button', 'data-slot': 'flow-canvas-control', 'aria-label': 'Lock the canvas', ':aria-pressed': "state.locked ? 'true' : 'false'", '@click': 'controller.toggleLock()' }, [ICON.lock]),
      el('span', { 'data-slot': 'flow-canvas-zoom', 'aria-live': 'polite' }, [text('state.zoomText')]),
    ])),
    when('state.minimap', el('div', { 'data-slot': 'flow-canvas-minimap', 'aria-hidden': 'true' }, [
      el('svg', { ':viewBox': 'state.mini.viewBox' }, [
        each('m', 'state.mini.nodes', 'm.id', el('rect', { 'data-slot': 'flow-canvas-minimap-node', ':x': 'm.x', ':y': 'm.y', ':width': 'm.w', ':height': 'm.h', rx: '6', '--c': 'm.color', ':data-selected': "m.selected ? '' : undefined" })),
        el('path', { 'data-slot': 'flow-canvas-minimap-mask', ':d': 'state.mini.mask' }),
        el('rect', { 'data-slot': 'flow-canvas-minimap-view', ':x': 'state.mini.view.x', ':y': 'state.mini.view.y', ':width': 'state.mini.view.w', ':height': 'state.mini.view.h', ':stroke-width': 'state.mini.stroke' }),
      ]),
    ])),
  ]),
  demo: { scene: { class: 'scene-flow' }, imports: ['flowNodes', 'flowEdges'], props: { nodes: 'flowNodes', edges: 'flowEdges', fitView: 'true', minimap: 'true', controls: 'true' } },
})
