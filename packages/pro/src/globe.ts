// Dot globe: a sphere of dots (land brighter than sea) that turns on its own; drag to spin
// it, and it keeps the spin you gave it before easing back to its own pace.
import { bindDrag, dragThreshold } from '@ui-sdk/core'
import { createVelocityTracker } from '@ui-sdk/core/gesture'
import { createStage, program, rgb, cssColor, type Stage } from '@uispace/scenes/gl'

export interface GlobeOptions {
  /** CSS colour of the dots; default the theme's primary. */
  color?: string
  /** Turns per minute when left alone. Default 2; 0 holds still. */
  speed?: number
}

export interface Globe {
  getState(): Readonly<Record<string, never>>
  subscribe(listener: () => void): () => void
  mount(root: HTMLElement): void
  setColor(color: string | undefined): void
  setSpeed(speed: number | undefined): void
  destroy(): void
}

const VERTEX = `#version 300 es
in vec3 position;
in float land;
uniform float yaw;
uniform float pitch;
uniform float radius;
uniform vec2 size;
uniform float dpr;
out float vLight;
void main() {
  float cy = cos(yaw), sy = sin(yaw), cp = cos(pitch), sp = sin(pitch);
  vec3 p = vec3(cy * position.x + sy * position.z, position.y, -sy * position.x + cy * position.z);
  p = vec3(p.x, cp * p.y - sp * p.z, sp * p.y + cp * p.z);
  // Front of the globe is +z: dots fade and shrink toward the limb and behind it.
  float front = p.z * 0.5 + 0.5;
  vLight = mix(0.08, 1.0, front) * mix(0.28, 1.0, land);
  vec2 screen = p.xy * radius;
  gl_Position = vec4(screen / size * 2.0, -p.z * 0.5, 1.0);
  gl_PointSize = mix(1.2, mix(2.0, 3.4, land), front) * dpr;
}`

const FRAGMENT = `#version 300 es
precision mediump float;
in float vLight;
uniform vec3 color;
out vec4 outColor;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.3, d) * vLight;
  outColor = vec4(color * a, a);
}`

/** Cheap 3D value noise, to scatter "continents" over the sphere. */
function noise3(x: number, y: number, z: number) {
  const h = (i: number, j: number, k: number) => {
    const s = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453
    return s - Math.floor(s)
  }
  const fx = Math.floor(x), fy = Math.floor(y), fz = Math.floor(z)
  const u = (t: number) => t * t * (3 - 2 * t)
  const ux = u(x - fx), uy = u(y - fy), uz = u(z - fz)
  const l = (a: number, b: number, t: number) => a + (b - a) * t
  return l(
    l(l(h(fx, fy, fz), h(fx + 1, fy, fz), ux), l(h(fx, fy + 1, fz), h(fx + 1, fy + 1, fz), ux), uy),
    l(l(h(fx, fy, fz + 1), h(fx + 1, fy, fz + 1), ux), l(h(fx, fy + 1, fz + 1), h(fx + 1, fy + 1, fz + 1), ux), uy),
    uz,
  )
}

function sphere(n: number) {
  const points = new Float32Array(n * 3)
  const land = new Float32Array(n)
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const a = i * golden
    const x = Math.cos(a) * r, z = Math.sin(a) * r
    points.set([x, y, z], i * 3)
    const v = noise3(x * 2.1 + 3, y * 2.1 + 1, z * 2.1 + 7) * 0.65 + noise3(x * 5 + 9, y * 5, z * 5 + 2) * 0.35
    land[i] = v > 0.52 ? 1 : 0
  }
  return { points, land }
}

export function createGlobe(options: GlobeOptions = {}): Globe {
  let color = options.color
  let speed = options.speed ?? 2
  let root: HTMLElement | undefined
  let stage: Stage | undefined
  let colour: [number, number, number] = [0.4, 0.4, 0.9]
  let yaw = 0.6
  let pitch = -0.32
  let spin = 0 // extra yaw velocity from a throw, rad/s
  let dragging = false
  let stopDrag: (() => void) | undefined

  const resolveColour = () => {
    if (root) colour = rgb(color ?? cssColor(root, '--ui-primary', 'oklch(0.55 0.2 277)'), root)
    stage?.wake()
  }

  const onDown = (e: PointerEvent) => {
    const tracker = createVelocityTracker()
    const startYaw = yaw, startPitch = pitch
    stopDrag = bindDrag(root!, e, {
      threshold: dragThreshold,
      onStart: () => {
        dragging = true
        spin = 0
        root!.dataset.dragging = ''
      },
      onMove: (s) => {
        tracker.add(s.event.timeStamp, s.x)
        const k = Math.PI / Math.max(200, root!.clientWidth)
        yaw = startYaw + (s.x - e.clientX) * k
        pitch = Math.max(-1.1, Math.min(1.1, startPitch + (s.y - e.clientY) * k * 0.6))
        stage?.wake()
      },
      onEnd: (end) => {
        dragging = false
        delete root!.dataset.dragging
        // px/ms → rad/s
        spin = tracker.velocity(end.timeStamp) * 1000 * (Math.PI / Math.max(200, root!.clientWidth))
        stage?.wake()
      },
    })
  }

  return {
    // Nothing to render from: one frozen snapshot (React compares snapshots by identity).
    getState: () => NO_STATE,
    subscribe: (_listener: () => void) => () => {},
    mount(el) {
      root = el
      resolveColour()
      const canvas = el.querySelector<HTMLCanvasElement>('[data-slot="globe-canvas"]')!
      const { points, land } = sphere(2400)
      stage = createStage(canvas, () => {
        let prog: ReturnType<typeof program> | undefined
        let vao: WebGLVertexArrayObject | null = null
        const buffers: WebGLBuffer[] = []
        return {
          frame(scene, dt) {
            const { gl } = scene
            if (!prog) {
              prog = program(gl, VERTEX, FRAGMENT)
              vao = gl.createVertexArray()
              gl.bindVertexArray(vao)
              const attr = (name: string, data: Float32Array, n: number) => {
                const b = gl.createBuffer()!
                buffers.push(b)
                gl.bindBuffer(gl.ARRAY_BUFFER, b)
                gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
                const loc = gl.getAttribLocation(prog!.program, name)
                gl.enableVertexAttribArray(loc)
                gl.vertexAttribPointer(loc, n, gl.FLOAT, false, 0, 0)
              }
              attr('position', points, 3)
              attr('land', land, 1)
            }
            if (!dragging) {
              // A throw's spin decays back to the globe's own pace.
              spin *= Math.exp(-dt * 1.6)
              yaw += (speed * (Math.PI * 2) / 60 + spin) * dt
            }
            gl.clearColor(0, 0, 0, 0)
            gl.clear(gl.COLOR_BUFFER_BIT)
            gl.enable(gl.BLEND)
            gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
            prog.use()
            gl.uniform1f(prog.uniform('yaw'), yaw)
            gl.uniform1f(prog.uniform('pitch'), pitch)
            gl.uniform1f(prog.uniform('radius'), Math.min(scene.width, scene.height) * 0.46)
            gl.uniform2f(prog.uniform('size'), scene.width, scene.height)
            gl.uniform1f(prog.uniform('dpr'), scene.dpr)
            gl.uniform3f(prog.uniform('color'), ...colour)
            gl.bindVertexArray(vao)
            gl.drawArrays(gl.POINTS, 0, points.length / 3)
            return speed !== 0 || Math.abs(spin) > 0.001 || dragging
          },
          destroy(scene) {
            buffers.forEach((b) => scene.gl.deleteBuffer(b))
            scene.gl.deleteVertexArray(vao)
            prog?.destroy()
          },
        }
      }, resolveColour)
      el.addEventListener('pointerdown', onDown)
    },
    setColor(next) {
      color = next
      resolveColour()
    },
    setSpeed(next) {
      speed = next ?? 2
      stage?.wake()
    },
    destroy() {
      root?.removeEventListener('pointerdown', onDown)
      stopDrag?.()
      stage?.destroy()
    },
  }
}

const NO_STATE: Readonly<Record<string, never>> = /* @__PURE__ */ Object.freeze({})
