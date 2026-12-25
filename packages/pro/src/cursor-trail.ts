// Cursor trail: a glowing ribbon of light follows the pointer and fades behind it.
import { createStage, program, rgb, cssColor, type Stage } from '@uispace/scenes/gl'

const LENGTH = 48
const VERTEX = `#version 300 es
in vec3 point; // x, y (device px), age 0..1
uniform vec2 size;
uniform float dpr;
out float vAge;
void main() {
  vAge = point.z;
  gl_Position = vec4(point.xy / size * 2.0 - 1.0, 0.0, 1.0) * vec4(1, -1, 1, 1);
  gl_PointSize = mix(26.0, 2.0, point.z) * dpr;
}`
const FRAGMENT = `#version 300 es
precision mediump float;
in float vAge;
uniform vec3 color;
out vec4 outColor;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = exp(-d * d * 3.0) * (1.0 - vAge) * 0.5;
  vec3 c = mix(vec3(1.0), color, smoothstep(0.0, 0.35, vAge));
  outColor = vec4(c * a, a);
}`
const NONE: Readonly<Record<string, never>> = /* @__PURE__ */ Object.freeze({})

export function createCursorTrail(options: { color?: string } = {}) {
  let color = options.color
  let root: HTMLElement | undefined
  let stage: Stage | undefined
  let colour: [number, number, number] = [0.5, 0.5, 1]
  // Newest first: x, y, time.
  const trail: { x: number; y: number; t: number }[] = []
  const resolve = () => {
    if (root) colour = rgb(color ?? cssColor(root, '--ui-primary', 'oklch(0.55 0.2 277)'), root)
  }
  const onMove = (e: PointerEvent) => {
    const r = root!.getBoundingClientRect()
    const dpr = stage?.scene?.dpr ?? 1
    const x = (e.clientX - r.left) * dpr, y = (e.clientY - r.top) * dpr
    // Fill gaps so fast moves still leave a smooth ribbon.
    const last = trail[0]
    const steps = last ? Math.min(6, Math.ceil(Math.hypot(x - last.x, y - last.y) / (8 * dpr))) : 1
    for (let i = 1; i <= steps; i++) trail.unshift({ x: last ? last.x + ((x - last.x) * i) / steps : x, y: last ? last.y + ((y - last.y) * i) / steps : y, t: performance.now() })
    trail.length = Math.min(trail.length, LENGTH * 4)
    stage?.wake()
  }
  return {
    getState: () => NONE,
    subscribe: (_listener: () => void) => () => {},
    mount(el: HTMLElement) {
      root = el
      resolve()
      const canvas = el.querySelector<HTMLCanvasElement>('[data-slot="cursor-trail-canvas"]')!
      const data = new Float32Array(LENGTH * 4 * 3)
      stage = createStage(canvas, () => {
        let prog: ReturnType<typeof program> | undefined
        let vao: WebGLVertexArrayObject | null = null
        let buf: WebGLBuffer | null = null
        return {
          frame(scene) {
            const { gl } = scene
            if (!prog) {
              prog = program(gl, VERTEX, FRAGMENT)
              vao = gl.createVertexArray()
              gl.bindVertexArray(vao)
              buf = gl.createBuffer()
              gl.bindBuffer(gl.ARRAY_BUFFER, buf)
              const loc = gl.getAttribLocation(prog.program, 'point')
              gl.enableVertexAttribArray(loc)
              gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 0, 0)
            }
            const now = performance.now()
            // Points live 600ms.
            while (trail.length && now - trail[trail.length - 1].t > 600) trail.pop()
            trail.forEach((p, i) => data.set([p.x, p.y, Math.min(1, (now - p.t) / 600)], i * 3))
            gl.clearColor(0, 0, 0, 0)
            gl.clear(gl.COLOR_BUFFER_BIT)
            gl.enable(gl.BLEND)
            gl.blendFunc(gl.ONE, gl.ONE)
            prog.use()
            gl.uniform2f(prog.uniform('size'), scene.width, scene.height)
            gl.uniform1f(prog.uniform('dpr'), scene.dpr)
            gl.uniform3f(prog.uniform('color'), ...colour)
            gl.bindVertexArray(vao)
            gl.bindBuffer(gl.ARRAY_BUFFER, buf)
            gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, trail.length * 3), gl.DYNAMIC_DRAW)
            gl.drawArrays(gl.POINTS, 0, trail.length)
            return trail.length > 0
          },
          destroy(scene) {
            scene.gl.deleteBuffer(buf)
            scene.gl.deleteVertexArray(vao)
            prog?.destroy()
          },
        }
      }, resolve)
      el.addEventListener('pointermove', onMove)
    },
    setColor(next: string | undefined) {
      color = next
      resolve()
    },
    destroy() {
      root?.removeEventListener('pointermove', onMove)
      stage?.destroy()
    },
  }
}
