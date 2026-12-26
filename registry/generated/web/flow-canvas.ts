// Generated from registry/flow-canvas/flow-canvas.spec.mjs: edit the spec, then run `pnpm generate`.
// A node editor like React Flow: pan and zoom an infinite canvas, drag and box-select nodes, drag from a handle to connect them, with bezier, step and straight edges, a minimap and controls.
// <us-flow-canvas>: set `nodes`, `edges`, `fitView`, `background`, `gap`, `snapToGrid`, `minimap`, `controls`, `connectionType`, `panOnScroll`, `minZoom`, `maxZoom` as properties, listen for "nodeschange", "edgeschange", "connect", "selectionchange" (the event's detail).
import { createFlowCanvas, type FlowNode, type FlowEdge } from '@uispace/core/flow-canvas'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class FlowCanvasElement extends HTMLElement {

  #controller = createFlowCanvas({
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
    onNodesChange: (detail) => this.dispatchEvent(new CustomEvent('nodeschange', { detail })),
    onEdgesChange: (detail) => this.dispatchEvent(new CustomEvent('edgeschange', { detail })),
    onConnect: (detail) => this.dispatchEvent(new CustomEvent('connect', { detail })),
    onSelectionChange: (detail) => this.dispatchEvent(new CustomEvent('selectionchange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #nodes: FlowNode[] = [] as FlowNode[]
  get nodes(): FlowNode[] { return this.#nodes }
  set nodes(value: FlowNode[]) {
    this.#nodes = value
    this.#controller.setNodes(value)
  }

  #edges: FlowEdge[] = [] as FlowEdge[]
  get edges(): FlowEdge[] { return this.#edges }
  set edges(value: FlowEdge[]) {
    this.#edges = value
    this.#controller.setEdges(value)
  }

  #fitView?: boolean
  get fitView(): boolean | undefined { return this.#fitView }
  set fitView(value: boolean | undefined) {
    this.#fitView = value
    this.#controller.setFitView(value)
  }

  #background?: 'dots' | 'lines' | 'none'
  get background(): 'dots' | 'lines' | 'none' | undefined { return this.#background }
  set background(value: 'dots' | 'lines' | 'none' | undefined) {
    this.#background = value
    this.#controller.setBackground(value)
  }

  #gap?: number
  get gap(): number | undefined { return this.#gap }
  set gap(value: number | undefined) {
    this.#gap = value
    this.#controller.setGap(value)
  }

  #snapToGrid?: boolean
  get snapToGrid(): boolean | undefined { return this.#snapToGrid }
  set snapToGrid(value: boolean | undefined) {
    this.#snapToGrid = value
    this.#controller.setSnapToGrid(value)
  }

  #minimap?: boolean
  get minimap(): boolean | undefined { return this.#minimap }
  set minimap(value: boolean | undefined) {
    this.#minimap = value
    this.#controller.setMinimap(value)
  }

  #controls?: boolean
  get controls(): boolean | undefined { return this.#controls }
  set controls(value: boolean | undefined) {
    this.#controls = value
    this.#controller.setControls(value)
  }

  #connectionType?: 'bezier' | 'smoothstep' | 'step' | 'straight'
  get connectionType(): 'bezier' | 'smoothstep' | 'step' | 'straight' | undefined { return this.#connectionType }
  set connectionType(value: 'bezier' | 'smoothstep' | 'step' | 'straight' | undefined) {
    this.#connectionType = value
    this.#controller.setConnectionType(value)
  }

  #panOnScroll?: boolean
  get panOnScroll(): boolean | undefined { return this.#panOnScroll }
  set panOnScroll(value: boolean | undefined) {
    this.#panOnScroll = value
    this.#controller.setPanOnScroll(value)
  }

  #minZoom?: number
  get minZoom(): number | undefined { return this.#minZoom }
  set minZoom(value: number | undefined) {
    this.#minZoom = value
    this.#controller.setMinZoom(value)
  }

  #maxZoom?: number
  get maxZoom(): number | undefined { return this.#maxZoom }
  set maxZoom(value: number | undefined) {
    this.#maxZoom = value
    this.#controller.setMaxZoom(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "flow-canvas")
    n0.setAttribute('tabindex', "0")
    n0.setAttribute('role', "application")
    n0.setAttribute('aria-roledescription', "flow editor")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('div')
      n2.setAttribute('data-slot', "flow-canvas-background")
      n2.setAttribute('aria-hidden', "true")
      return { nodes: [n2], update: () => {
        attr(n2, 'data-variant', state.background)
        n2.style.setProperty('--gap', text(state.bg.size))
        n2.style.setProperty('--bx', text(state.bg.x))
        n2.style.setProperty('--by', text(state.bg.y))
        n2.style.setProperty('--dot', text(state.bg.dot))
      } }
    }, undefined)
    n0.append(n1)
    const n3 = document.createElement('div')
    n3.setAttribute('data-slot', "flow-canvas-viewport")
    const n4 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n4.setAttribute('data-slot', "flow-canvas-edges")
    n4.setAttribute('aria-hidden', "true")
    const n5 = document.createElementNS('http://www.w3.org/2000/svg', 'defs')
    const n6 = document.createElement('marker')
    n6.setAttribute('data-slot', "flow-canvas-marker")
    n6.setAttribute('viewBox', "-10 -10 20 20")
    n6.setAttribute('markerWidth', "12.5")
    n6.setAttribute('markerHeight', "12.5")
    n6.setAttribute('refX', "0")
    n6.setAttribute('refY', "0")
    n6.setAttribute('orient', "auto-start-reverse")
    n6.setAttribute('markerUnits', "strokeWidth")
    const n7 = document.createElementNS('http://www.w3.org/2000/svg', 'polyline')
    n7.setAttribute('points', "-5,-4 0,0 -5,4 -5,-4")
    n7.setAttribute('data-closed', "")
    n6.append(n7)
    n5.append(n6)
    const n8 = document.createElement('marker')
    n8.setAttribute('data-slot', "flow-canvas-marker")
    n8.setAttribute('viewBox', "-10 -10 20 20")
    n8.setAttribute('markerWidth', "12.5")
    n8.setAttribute('markerHeight', "12.5")
    n8.setAttribute('refX', "0")
    n8.setAttribute('refY', "0")
    n8.setAttribute('orient', "auto-start-reverse")
    n8.setAttribute('markerUnits', "strokeWidth")
    const n9 = document.createElementNS('http://www.w3.org/2000/svg', 'polyline')
    n9.setAttribute('points', "-5,-4 0,0 -5,4")
    n8.append(n9)
    n5.append(n8)
    n4.append(n5)
    const n10 = document.createComment('each')
    const n10list = keyed(n10, (e: any) => e.id, (e: any) => {
      const n11 = document.createElementNS('http://www.w3.org/2000/svg', 'g')
      n11.setAttribute('data-slot', "flow-canvas-edge")
      const n12 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n12.setAttribute('data-slot', "flow-canvas-edge-hit")
      n11.append(n12)
      const n13 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n13.setAttribute('data-slot', "flow-canvas-edge-path")
      n11.append(n13)
      const update = (next: any) => {
        e = next
        attr(n11, 'data-id', e.id)
        attr(n11, 'data-selected', e.selected ? '' : undefined)
        attr(n11, 'data-animated', e.animated ? '' : undefined)
        attr(n11, 'data-fresh', e.fresh ? '' : undefined)
        n11.style.setProperty('--c', text(e.color))
        n11.style.setProperty('--marker', text(e.marker))
        attr(n12, 'd', e.d)
        attr(n13, 'd', e.d)
      }
      update(e)
      return { node: n11, update }
    })
    n4.append(n10)
    const n14 = document.createComment('if')
    const n14show = toggle(n14, () => {
      const n15 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n15.setAttribute('data-slot', "flow-canvas-connection")
      return { nodes: [n15], update: () => {
        attr(n15, 'd', state.connection)
        attr(n15, 'data-valid', state.connectionValid ? '' : undefined)
      } }
    }, undefined)
    n4.append(n14)
    n3.append(n4)
    const n16 = document.createElement('div')
    n16.setAttribute('data-slot', "flow-canvas-labels")
    n16.setAttribute('aria-hidden', "true")
    const n17 = document.createComment('each')
    const n17list = keyed(n17, (e: any) => e.id, (e: any) => {
      const n18 = document.createElement('span')
      n18.setAttribute('data-slot', "flow-canvas-edge-label")
      const n19 = document.createTextNode('')
      n18.append(n19)
      const update = (next: any) => {
        e = next
        attr(n18, 'data-selected', e.selected ? '' : undefined)
        n18.style.setProperty('--lx', text(e.lx))
        n18.style.setProperty('--ly', text(e.ly))
        n19.data = text(e.label)
      }
      update(e)
      return { node: n18, update }
    })
    n16.append(n17)
    n3.append(n16)
    const n20 = document.createElement('div')
    n20.setAttribute('data-slot', "flow-canvas-nodes")
    const n21 = document.createComment('each')
    const n21list = keyed(n21, (n: any) => n.id, (n: any) => {
      const n22 = document.createElement('div')
      n22.setAttribute('data-slot', "flow-canvas-node")
      n22.setAttribute('tabindex', "0")
      n22.setAttribute('role', "button")
      const n23 = document.createComment('if')
      const n23show = toggle(n23, () => {
        const n24 = document.createElement('span')
        n24.setAttribute('data-slot', "flow-canvas-node-icon")
        n24.setAttribute('aria-hidden', "true")
        const n25 = document.createTextNode('')
        n24.append(n25)
        return { nodes: [n24], update: () => {
          n25.data = text(n.icon)
        } }
      }, undefined)
      n22.append(n23)
      const n26 = document.createElement('span')
      n26.setAttribute('data-slot', "flow-canvas-node-body")
      const n27 = document.createElement('b')
      const n28 = document.createTextNode('')
      n27.append(n28)
      n26.append(n27)
      const n29 = document.createComment('if')
      const n29show = toggle(n29, () => {
        const n30 = document.createElement('small')
        const n31 = document.createTextNode('')
        n30.append(n31)
        return { nodes: [n30], update: () => {
          n31.data = text(n.description)
        } }
      }, undefined)
      n26.append(n29)
      n22.append(n26)
      const n32 = document.createComment('each')
      const n32list = keyed(n32, (h: any) => h.id, (h: any) => {
        const n33 = document.createElement('span')
        n33.setAttribute('data-slot', "flow-canvas-handle")
        n33.setAttribute('aria-hidden', "true")
        const update = (next: any) => {
          h = next
          attr(n33, 'data-node', h.node)
          attr(n33, 'data-kind', h.kind)
          attr(n33, 'data-side', h.side)
          attr(n33, 'data-active', h.active ? '' : undefined)
          attr(n33, 'data-valid', h.valid ? '' : undefined)
        }
        update(h)
        return { node: n33, update }
      })
      n22.append(n32)
      const update = (next: any) => {
        n = next
        attr(n22, 'data-id', n.id)
        attr(n22, 'data-type', n.type)
        attr(n22, 'aria-pressed', n.selected ? 'true' : 'false')
        attr(n22, 'aria-label', n.aria)
        attr(n22, 'data-selected', n.selected ? '' : undefined)
        n22.style.setProperty('--nx', text(n.x))
        n22.style.setProperty('--ny', text(n.y))
        n22.style.setProperty('--nw', text(n.width))
        n22.style.setProperty('--c', text(n.color))
        n22.style.setProperty('--i', text(n.index))
        n23show(Boolean(n.icon))
        n28.data = text(n.label)
        n29show(Boolean(n.description))
        n32list(n.handles)
      }
      update(n)
      return { node: n22, update }
    })
    n20.append(n21)
    n3.append(n20)
    n0.append(n3)
    const n34 = document.createComment('if')
    const n34show = toggle(n34, () => {
      const n35 = document.createElement('div')
      n35.setAttribute('data-slot', "flow-canvas-selection")
      n35.setAttribute('aria-hidden', "true")
      return { nodes: [n35], update: () => {
        n35.style.setProperty('--sx', text(state.box?.x ?? '0px'))
        n35.style.setProperty('--sy', text(state.box?.y ?? '0px'))
        n35.style.setProperty('--sw', text(state.box?.w ?? '0px'))
        n35.style.setProperty('--sh', text(state.box?.h ?? '0px'))
      } }
    }, undefined)
    n0.append(n34)
    const n36 = document.createComment('if')
    const n36show = toggle(n36, () => {
      const n37 = document.createElement('div')
      n37.setAttribute('data-slot', "flow-canvas-controls")
      n37.setAttribute('role', "toolbar")
      n37.setAttribute('aria-label', "Canvas")
      const n38 = document.createElement('button')
      n38.setAttribute('type', "button")
      n38.setAttribute('data-slot', "flow-canvas-control")
      n38.setAttribute('aria-label', "Zoom in")
      n38.addEventListener('click', () => controller.zoomIn())
      const n39 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n39.setAttribute('viewBox', "0 0 24 24")
      n39.setAttribute('aria-hidden', "true")
      const n40 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n40.setAttribute('d', "M12 5v14M5 12h14")
      n39.append(n40)
      n38.append(n39)
      n37.append(n38)
      const n41 = document.createElement('button')
      n41.setAttribute('type', "button")
      n41.setAttribute('data-slot', "flow-canvas-control")
      n41.setAttribute('aria-label', "Zoom out")
      n41.addEventListener('click', () => controller.zoomOut())
      const n42 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n42.setAttribute('viewBox', "0 0 24 24")
      n42.setAttribute('aria-hidden', "true")
      const n43 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n43.setAttribute('d', "M5 12h14")
      n42.append(n43)
      n41.append(n42)
      n37.append(n41)
      const n44 = document.createElement('button')
      n44.setAttribute('type', "button")
      n44.setAttribute('data-slot', "flow-canvas-control")
      n44.setAttribute('aria-label', "Fit view")
      n44.addEventListener('click', () => controller.fitView())
      const n45 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n45.setAttribute('viewBox', "0 0 24 24")
      n45.setAttribute('aria-hidden', "true")
      const n46 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n46.setAttribute('d', "M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4")
      n45.append(n46)
      n44.append(n45)
      n37.append(n44)
      const n47 = document.createElement('button')
      n47.setAttribute('type', "button")
      n47.setAttribute('data-slot', "flow-canvas-control")
      n47.setAttribute('aria-label', "Lock the canvas")
      n47.addEventListener('click', () => controller.toggleLock())
      const n48 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n48.setAttribute('viewBox', "0 0 24 24")
      n48.setAttribute('aria-hidden', "true")
      const n49 = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
      n49.setAttribute('x', "5")
      n49.setAttribute('y', "11")
      n49.setAttribute('width', "14")
      n49.setAttribute('height', "9")
      n49.setAttribute('rx', "2")
      n48.append(n49)
      const n50 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n50.setAttribute('data-slot', "flow-canvas-shackle")
      n50.setAttribute('d', "M8 11V8a4 4 0 0 1 8 0v3")
      n48.append(n50)
      n47.append(n48)
      n37.append(n47)
      const n51 = document.createElement('span')
      n51.setAttribute('data-slot', "flow-canvas-zoom")
      n51.setAttribute('aria-live', "polite")
      const n52 = document.createTextNode('')
      n51.append(n52)
      n37.append(n51)
      return { nodes: [n37], update: () => {
        n38.toggleAttribute('disabled', Boolean(!state.canZoomIn))
        n41.toggleAttribute('disabled', Boolean(!state.canZoomOut))
        attr(n47, 'aria-pressed', state.locked ? 'true' : 'false')
        n52.data = text(state.zoomText)
      } }
    }, undefined)
    n0.append(n36)
    const n53 = document.createComment('if')
    const n53show = toggle(n53, () => {
      const n54 = document.createElement('div')
      n54.setAttribute('data-slot', "flow-canvas-minimap")
      n54.setAttribute('aria-hidden', "true")
      const n55 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      const n56 = document.createComment('each')
      const n56list = keyed(n56, (m: any) => m.id, (m: any) => {
        const n57 = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
        n57.setAttribute('data-slot', "flow-canvas-minimap-node")
        n57.setAttribute('rx', "6")
        const update = (next: any) => {
          m = next
          attr(n57, 'x', m.x)
          attr(n57, 'y', m.y)
          attr(n57, 'width', m.w)
          attr(n57, 'height', m.h)
          attr(n57, 'data-selected', m.selected ? '' : undefined)
          n57.style.setProperty('--c', text(m.color))
        }
        update(m)
        return { node: n57, update }
      })
      n55.append(n56)
      const n58 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n58.setAttribute('data-slot', "flow-canvas-minimap-mask")
      n55.append(n58)
      const n59 = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
      n59.setAttribute('data-slot', "flow-canvas-minimap-view")
      n55.append(n59)
      n54.append(n55)
      return { nodes: [n54], update: () => {
        attr(n55, 'viewBox', state.mini.viewBox)
        n56list(state.mini.nodes)
        attr(n58, 'd', state.mini.mask)
        attr(n59, 'x', state.mini.view.x)
        attr(n59, 'y', state.mini.view.y)
        attr(n59, 'width', state.mini.view.w)
        attr(n59, 'height', state.mini.view.h)
        attr(n59, 'stroke-width', state.mini.stroke)
      } }
    }, undefined)
    n0.append(n53)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.summary)
      attr(n0, 'data-dragging', state.dragging || undefined)
      attr(n0, 'data-connecting', state.connecting ? '' : undefined)
      attr(n0, 'data-locked', state.locked ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.background !== 'none'))
      n3.style.setProperty('--vx', text(state.viewport.x))
      n3.style.setProperty('--vy', text(state.viewport.y))
      n3.style.setProperty('--vz', text(state.viewport.zoom))
      attr(n6, 'id', state.uid + '-arrowclosed')
      attr(n8, 'id', state.uid + '-arrow')
      n10list(state.edges)
      n14show(Boolean(state.connection))
      n17list(state.labels)
      n21list(state.nodes)
      n34show(Boolean(state.box))
      n36show(Boolean(state.controls))
      n53show(Boolean(state.minimap))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'flow-canvas', controller: controller, agent: {'actions':{'zoomIn':'Zoom in.','zoomOut':'Zoom out.','fitView':'Fit every node in view.','toggleLock':'Lock the canvas against edits, or unlock it.','deleteSelected':'Delete the selected nodes and edges.','getViewport':'Read the pan and zoom.'},'confirm':{'deleteSelected':'Delete the selected nodes and edges.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFlowCanvas(tag = 'us-flow-canvas') {
  if (!customElements.get(tag)) customElements.define(tag, FlowCanvasElement)
}
