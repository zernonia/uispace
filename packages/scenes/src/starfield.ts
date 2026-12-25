// Starfield: stars rushing past; the pointer steers the view, and holding it down
// engages warp: speed climbs and the stars stretch into streaks.
import { createStage, program, rgb, cssColor, type Stage } from './gl'

const COUNT = 1400
const VERTEX = `#version 300 es
in vec3 star;
uniform vec2 size;
uniform vec2 steer;
uniform float warp;
uniform float dpr;
out float vLight;
void main() {
  vec3 p = star;
  vec2 screen = (p.xy + steer * p.z * 0.25) / p.z;
  float aspect = size.x / size.y;
  gl_Position = vec4(screen.x / aspect, screen.y, 0.0, 1.0);
  vLight = clamp(1.6 - p.z * 0.35, 0.0, 1.0);
  gl_PointSize = (1.0 + (1.0 - p.z / 4.0) * 3.0 + warp * 2.0) * dpr;
}`
const FRAGMENT = `#version 300 es
precision highp float;
in float vLight;
uniform vec3 color;
uniform float warp;
out vec4 outColor;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  // Under warp the dots stretch vertically into streaks.
  c.y *= mix(1.0, 0.25, warp);
  float a = smoothstep(0.5, 0.0, length(c)) * vLight;
  vec3 col = mix(vec3(1.0), color, 0.35);
  outColor = vec4(col * a, a);
}`
const NONE: Readonly<Record<string, never>> = /* @__PURE__ */ Object.freeze({})

export function createStarfield(options: { color?: string } = {}) {
  let color = options.color
  let root: HTMLElement | undefined
  let stage: Stage | undefined
  let colour: [number, number, number] = [0.6, 0.6, 1]
  const stars = new Float32Array(COUNT * 3)
  const respawn = (i: number, far = true) => {
    stars[i * 3] = (Math.random() - 0.5) * 4
    stars[i * 3 + 1] = (Math.random() - 0.5) * 4
    stars[i * 3 + 2] = far ? 4 : 0.2 + Math.random() * 3.8
  }
  for (let i = 0; i < COUNT; i++) respawn(i, false)
  const steer = { x: 0, y: 0, tx: 0, ty: 0 }
  let warp = 0
  let warping = false
  const resolve = () => {
    if (root) colour = rgb(color ?? cssColor(root, '--ui-primary', 'oklch(0.55 0.2 277)'), root)
  }
  const onMove = (e: PointerEvent) => {
    const r = root!.getBoundingClientRect()
    steer.tx = ((e.clientX - r.left) / r.width - 0.5) * -2
    steer.ty = ((e.clientY - r.top) / r.height - 0.5) * 2
  }
  const onDown = () => (warping = true)
  const onUp = () => (warping = false)
  return {
    getState: () => NONE,
    subscribe: (_listener: () => void) => () => {},
    mount(el: HTMLElement) {
      root = el
      resolve()
      const canvas = el.querySelector<HTMLCanvasElement>('[data-slot="starfield-canvas"]')!
      stage = createStage(canvas, () => {
        let prog: ReturnType<typeof program> | undefined
        let vao: WebGLVertexArrayObject | null = null
        let buf: WebGLBuffer | null = null
        return {
          frame(scene, dt) {
            const { gl } = scene
            if (!prog) {
              prog = program(gl, VERTEX, FRAGMENT)
              vao = gl.createVertexArray()
              gl.bindVertexArray(vao)
              buf = gl.createBuffer()
              gl.bindBuffer(gl.ARRAY_BUFFER, buf)
              const loc = gl.getAttribLocation(prog.program, 'star')
              gl.enableVertexAttribArray(loc)
              gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 0, 0)
            }
            warp += ((warping ? 1 : 0) - warp) * (1 - Math.exp(-dt * (warping ? 1.5 : 3)))
            const k = 1 - Math.exp(-dt * 3)
            steer.x += (steer.tx - steer.x) * k
            steer.y += (steer.ty - steer.y) * k
            const speed = 0.35 + warp * 4
            for (let i = 0; i < COUNT; i++) {
              stars[i * 3 + 2] -= speed * dt
              if (stars[i * 3 + 2] < 0.1) respawn(i)
            }
            gl.clearColor(0, 0, 0, 0)
            gl.clear(gl.COLOR_BUFFER_BIT)
            gl.enable(gl.BLEND)
            gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
            prog.use()
            gl.uniform2f(prog.uniform('size'), scene.width, scene.height)
            gl.uniform2f(prog.uniform('steer'), steer.x, steer.y)
            gl.uniform1f(prog.uniform('warp'), warp)
            gl.uniform1f(prog.uniform('dpr'), scene.dpr)
            gl.uniform3f(prog.uniform('color'), ...colour)
            gl.bindVertexArray(vao)
            gl.bindBuffer(gl.ARRAY_BUFFER, buf)
            gl.bufferData(gl.ARRAY_BUFFER, stars, gl.DYNAMIC_DRAW)
            gl.drawArrays(gl.POINTS, 0, COUNT)
          },
          destroy(scene) {
            scene.gl.deleteBuffer(buf)
            scene.gl.deleteVertexArray(vao)
            prog?.destroy()
          },
        }
      }, resolve)
      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerdown', onDown)
      addEventListener('pointerup', onUp)
    },
    setColor(next: string | undefined) {
      color = next
      resolve()
    },
    destroy() {
      root?.removeEventListener('pointermove', onMove)
      root?.removeEventListener('pointerdown', onDown)
      removeEventListener('pointerup', onUp)
      stage?.destroy()
    },
  }
}
