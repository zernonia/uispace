// Generated from registry/flow-canvas/flow-canvas.spec.mjs: edit the spec, then run `pnpm generate`.
// A node editor like React Flow: pan and zoom an infinite canvas, drag and box-select nodes, drag from a handle to connect them, with bezier, step and straight edges, a minimap and controls.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createFlowCanvas, type FlowNode, type FlowEdge } from '@uispace/core/flow-canvas'

@Component({
  selector: 'us-flow-canvas',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="flow-canvas" tabindex="0" role="application" aria-roledescription="flow editor" data-us [attr.aria-label]="state().summary" [attr.data-dragging]="state().dragging || undefined" [attr.data-connecting]="state().connecting ? '' : undefined" [attr.data-locked]="state().locked ? '' : undefined" [attr.class]="hostClass()">
      @if (state().background !== 'none') {
        <div data-slot="flow-canvas-background" aria-hidden="true" [attr.data-variant]="state().background" [style.--gap]="state().bg.size" [style.--bx]="state().bg.x" [style.--by]="state().bg.y" [style.--dot]="state().bg.dot"></div>
      }
      <div data-slot="flow-canvas-viewport" [style.--vx]="state().viewport.x" [style.--vy]="state().viewport.y" [style.--vz]="state().viewport.zoom">
        <svg data-slot="flow-canvas-edges" aria-hidden="true">
          <defs>
            <marker data-slot="flow-canvas-marker" viewBox="-10 -10 20 20" markerWidth="12.5" markerHeight="12.5" refX="0" refY="0" orient="auto-start-reverse" markerUnits="strokeWidth" [attr.id]="state().uid + '-arrowclosed'">
              <polyline points="-5,-4 0,0 -5,4 -5,-4" data-closed></polyline>
            </marker>
            <marker data-slot="flow-canvas-marker" viewBox="-10 -10 20 20" markerWidth="12.5" markerHeight="12.5" refX="0" refY="0" orient="auto-start-reverse" markerUnits="strokeWidth" [attr.id]="state().uid + '-arrow'"><polyline points="-5,-4 0,0 -5,4"></polyline></marker>
          </defs>
          @for (e of state().edges; track e.id) {
            <g data-slot="flow-canvas-edge" [attr.data-id]="e.id" [attr.data-selected]="e.selected ? '' : undefined" [attr.data-animated]="e.animated ? '' : undefined" [attr.data-fresh]="e.fresh ? '' : undefined" [style.--c]="e.color" [style.--marker]="e.marker">
              <path data-slot="flow-canvas-edge-hit" [attr.d]="e.d"></path>
              <path data-slot="flow-canvas-edge-path" [attr.d]="e.d"></path>
            </g>
          }
          @if (state().connection) {
            <path data-slot="flow-canvas-connection" [attr.d]="state().connection" [attr.data-valid]="state().connectionValid ? '' : undefined"></path>
          }
        </svg>
        <div data-slot="flow-canvas-labels" aria-hidden="true">
          @for (e of state().labels; track e.id) {
            <span data-slot="flow-canvas-edge-label" [attr.data-selected]="e.selected ? '' : undefined" [style.--lx]="e.lx" [style.--ly]="e.ly">{{ e.label }}</span>
          }
        </div>
        <div data-slot="flow-canvas-nodes">
          @for (n of state().nodes; track n.id) {
            <div data-slot="flow-canvas-node" tabindex="0" role="button" [attr.data-id]="n.id" [attr.data-type]="n.type" [attr.aria-pressed]="n.selected ? 'true' : 'false'" [attr.aria-label]="n.aria" [attr.data-selected]="n.selected ? '' : undefined" [style.--nx]="n.x" [style.--ny]="n.y" [style.--nw]="n.width" [style.--c]="n.color" [style.--i]="n.index">
              @if (n.icon) {
                <span data-slot="flow-canvas-node-icon" aria-hidden="true">{{ n.icon }}</span>
              }
              <span data-slot="flow-canvas-node-body">
                <b>{{ n.label }}</b>
                @if (n.description) {
                  <small>{{ n.description }}</small>
                }
              </span>
              @for (h of n.handles; track h.id) {
                <span data-slot="flow-canvas-handle" aria-hidden="true" [attr.data-node]="h.node" [attr.data-kind]="h.kind" [attr.data-side]="h.side" [attr.data-active]="h.active ? '' : undefined" [attr.data-valid]="h.valid ? '' : undefined"></span>
              }
            </div>
          }
        </div>
      </div>
      @if (state().box) {
        <div data-slot="flow-canvas-selection" aria-hidden="true" [style.--sx]="state().box?.x ?? '0px'" [style.--sy]="state().box?.y ?? '0px'" [style.--sw]="state().box?.w ?? '0px'" [style.--sh]="state().box?.h ?? '0px'"></div>
      }
      @if (state().controls) {
        <div data-slot="flow-canvas-controls" role="toolbar" aria-label="Canvas">
          <button type="button" data-slot="flow-canvas-control" aria-label="Zoom in" [disabled]="!state().canZoomIn" (click)="controller.zoomIn()">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>
          </button>
          <button type="button" data-slot="flow-canvas-control" aria-label="Zoom out" [disabled]="!state().canZoomOut" (click)="controller.zoomOut()">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"></path></svg>
          </button>
          <button type="button" data-slot="flow-canvas-control" aria-label="Fit view" (click)="controller.fitView()">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"></path>
            </svg>
          </button>
          <button type="button" data-slot="flow-canvas-control" aria-label="Lock the canvas" [attr.aria-pressed]="state().locked ? 'true' : 'false'" (click)="controller.toggleLock()">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="5" y="11" width="14" height="9" rx="2"></rect>
              <path data-slot="flow-canvas-shackle" d="M8 11V8a4 4 0 0 1 8 0v3"></path>
            </svg>
          </button>
          <span data-slot="flow-canvas-zoom" aria-live="polite">{{ state().zoomText }}</span>
        </div>
      }
      @if (state().minimap) {
        <div data-slot="flow-canvas-minimap" aria-hidden="true">
          <svg [attr.viewBox]="state().mini.viewBox">
            @for (m of state().mini.nodes; track m.id) {
              <rect data-slot="flow-canvas-minimap-node" rx="6" [attr.x]="m.x" [attr.y]="m.y" [attr.width]="m.w" [attr.height]="m.h" [attr.data-selected]="m.selected ? '' : undefined" [style.--c]="m.color"></rect>
            }
            <path data-slot="flow-canvas-minimap-mask" [attr.d]="state().mini.mask"></path>
            <rect data-slot="flow-canvas-minimap-view" [attr.x]="state().mini.view.x" [attr.y]="state().mini.view.y" [attr.width]="state().mini.view.w" [attr.height]="state().mini.view.h" [attr.stroke-width]="state().mini.stroke"></rect>
          </svg>
        </div>
      }
    </div>
  `,
})
export class FlowCanvas {
  readonly nodes = input.required<FlowNode[]>()
  readonly edges = input.required<FlowEdge[]>()
  readonly fitView = input<boolean>()
  readonly background = input<'dots' | 'lines' | 'none'>()
  readonly gap = input<number>()
  readonly snapToGrid = input<boolean>()
  readonly minimap = input<boolean>()
  readonly controls = input<boolean>()
  readonly connectionType = input<'bezier' | 'smoothstep' | 'step' | 'straight'>()
  readonly panOnScroll = input<boolean>()
  readonly minZoom = input<number>()
  readonly maxZoom = input<number>()
  readonly nodesChange = output<{ nodes: FlowNode[] }>()
  readonly edgesChange = output<{ edges: FlowEdge[] }>()
  readonly connect = output<{ source: string; target: string; edge: FlowEdge }>()
  readonly selectionChange = output<{ nodes: string[]; edges: string[] }>()
  /** The class on <us-flow-canvas>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFlowCanvas({
    nodes: [] as FlowNode[],
    edges: [] as FlowEdge[],
    fitView: undefined,
    background: undefined,
    gap: undefined,
    snapToGrid: undefined,
    minimap: undefined,
    controls: undefined,
    connectionType: undefined,
    panOnScroll: undefined,
    minZoom: undefined,
    maxZoom: undefined,
    onNodesChange: (event) => this.nodesChange.emit(event),
    onEdgesChange: (event) => this.edgesChange.emit(event),
    onConnect: (event) => this.connect.emit(event),
    onSelectionChange: (event) => this.selectionChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setNodes(this.nodes()))
    effect(() => this.controller.setEdges(this.edges()))
    effect(() => this.controller.setFitView(this.fitView()))
    effect(() => this.controller.setBackground(this.background()))
    effect(() => this.controller.setGap(this.gap()))
    effect(() => this.controller.setSnapToGrid(this.snapToGrid()))
    effect(() => this.controller.setMinimap(this.minimap()))
    effect(() => this.controller.setControls(this.controls()))
    effect(() => this.controller.setConnectionType(this.connectionType()))
    effect(() => this.controller.setPanOnScroll(this.panOnScroll()))
    effect(() => this.controller.setMinZoom(this.minZoom()))
    effect(() => this.controller.setMaxZoom(this.maxZoom()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="flow-canvas"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'flow-canvas', controller: this.controller, agent: {'actions':{'zoomIn':'Zoom in.','zoomOut':'Zoom out.','fitView':'Fit every node in view.','toggleLock':'Lock the canvas against edits, or unlock it.','deleteSelected':'Delete the selected nodes and edges.','getViewport':'Read the pan and zoom.'},'confirm':{'deleteSelected':'Delete the selected nodes and edges.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
