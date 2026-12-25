// Particle text: a word drawn in thousands of particles that spring to their places. The
// pointer pushes them away; a new `text` sends the same particles flying into the new word.
import { createStage, program, rgb, cssColor, type Stage } from '@uispace/scenes/gl'

export interface ParticleTextOptions {
  text: string
  /** CSS colour; default the theme's foreground. */
  color?: string
  /** Distance between particles in CSS px (smaller = more particles). Default 4. */
  density?: number
}

export interface ParticleText {
  getState(): { text: string }
  subscribe(listener: () => void): () => void
  mount(root: HTMLElement): void
  setText(text: string): void
  setColor(color: string | undefined): void
  destroy(): void
}

const VERTEX = `#version 300 es
in vec2 position;
in float alpha;
uniform vec2 size;
uniform float pointSize;
out float vAlpha;
void main() {
  vAlpha = alpha;
  gl_Position = vec4(position / size * 2.0 - 1.0, 0.0, 1.0) * vec4(1, -1, 1, 1);
  gl_PointSize = pointSize;
}`

const FRAGMENT = `#version 300 es
precision mediump float;
in float vAlpha;
uniform vec3 color;
out vec4 outColor;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.35, d) * vAlpha;
  outColor = vec4(color * a, a);
}`

/** Target points (device px) of `text` drawn to fit a w×h box. */
function sample(text: string, w: number, h: number, gap: number, font: string) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d', { willReadFrequently: true })!
  let px = h * 0.62
  ctx.font = `900 ${px}px ${font}`
  const fit = (w * 0.9) / Math.max(1, ctx.measureText(text).width)
  if (fit < 1) px *= fit
  ctx.font = `900 ${px}px ${font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, w / 2, h / 2)
  const data = ctx.getImageData(0, 0, w, h).data
  const points: number[] = []
  for (let y = 0; y < h; y += gap) for (let x = 0; x < w; x += gap) if (data[(y * w + x) * 4 + 3] > 128) points.push(x, y)
  return points
}

export function createParticleText(options: ParticleTextOptions): ParticleText {
  let text = options.text
  let state = { text: text ?? '' }
  const listeners = new Set<() => void>()
  let color = options.color
  let root: HTMLElement | undefined
  let stage: Stage | undefined
  let rebuild = true
  // Per particle: position, velocity, target, alpha, target alpha.
  let pos = new Float32Array(0), vel = new Float32Array(0), tgt = new Float32Array(0)
  let alpha = new Float32Array(0), alphaTarget = new Float32Array(0)
  let count = 0
  const pointer = { x: -1e4, y: -1e4 }
  let colour: [number, number, number] = [0, 0, 0]

  const resolveColour = () => {
    if (root) colour = rgb(color ?? cssColor(root, '--ui-foreground', '#111'), root)
    stage?.wake()
  }

  const retarget = (w: number, h: number, dpr: number) => {
    const font = getComputedStyle(root!).fontFamily || 'sans-serif'
    const gap = Math.max(2, Math.round((options.density ?? 4) * dpr))
    const points = sample(text ?? '', w, h, gap, font)
    const n = points.length / 2
    // Keep existing particles (so they fly from where they are); add or fade the difference.
    const size = Math.max(n, count)
    const grow = <T extends Float32Array>(a: T, k: number) => {
      const b = new Float32Array(size * k)
      b.set(a.subarray(0, Math.min(a.length, size * k)))
      return b
    }
    const fresh = count
    pos = grow(pos, 2); vel = grow(vel, 2); tgt = grow(tgt, 2); alpha = grow(alpha, 1); alphaTarget = grow(alphaTarget, 1)
    // Shuffle which particle goes where, so a new word scatters rather than slides.
    const order = Array.from({ length: n }, (_, i) => i).sort(() => Math.random() - 0.5)
    for (let i = 0; i < size; i++) {
      if (i < n) {
        const j = order[i]
        tgt[i * 2] = points[j * 2]
        tgt[i * 2 + 1] = points[j * 2 + 1]
        alphaTarget[i] = 1
        if (i >= fresh) {
          // New particles start scattered around the canvas.
          pos[i * 2] = Math.random() * w
          pos[i * 2 + 1] = Math.random() * h
        }
      } else {
        // Spare particles drift off and fade.
        tgt[i * 2] = pos[i * 2] + (Math.random() - 0.5) * w * 0.3
        tgt[i * 2 + 1] = pos[i * 2 + 1] + (Math.random() - 0.5) * h * 0.3
        alphaTarget[i] = 0
      }
    }
    count = size
  }

  const onMove = (e: PointerEvent) => {
    const r = root!.getBoundingClientRect()
    const dpr = stage?.scene?.dpr ?? 1
    pointer.x = (e.clientX - r.left) * dpr
    pointer.y = (e.clientY - r.top) * dpr
    stage?.wake()
  }
  const onLeave = () => {
    pointer.x = pointer.y = -1e4
    stage?.wake()
  }

  return {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    mount(el) {
      root = el
      resolveColour()
      const canvas = el.querySelector<HTMLCanvasElement>('[data-slot="particle-text-canvas"]')!
      stage = createStage(canvas, () => {
        let prog: ReturnType<typeof program> | undefined
        let vao: WebGLVertexArrayObject | null = null
        let posBuf: WebGLBuffer | null = null
        let alphaBuf: WebGLBuffer | null = null
        return {
          resize: () => { rebuild = true },
          frame(scene, dt) {
            const { gl } = scene
            if (!prog) {
              prog = program(gl, VERTEX, FRAGMENT)
              vao = gl.createVertexArray()
              gl.bindVertexArray(vao)
              posBuf = gl.createBuffer()
              gl.bindBuffer(gl.ARRAY_BUFFER, posBuf)
              const p = gl.getAttribLocation(prog.program, 'position')
              gl.enableVertexAttribArray(p)
              gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0)
              alphaBuf = gl.createBuffer()
              gl.bindBuffer(gl.ARRAY_BUFFER, alphaBuf)
              const a = gl.getAttribLocation(prog.program, 'alpha')
              gl.enableVertexAttribArray(a)
              gl.vertexAttribPointer(a, 1, gl.FLOAT, false, 0, 0)
            }
            if (rebuild) {
              retarget(scene.width, scene.height, scene.dpr)
              rebuild = false
            }
            // Springs toward each target, pushed out of a circle around the pointer.
            const step = Math.min(dt, 1 / 30) || 1 / 60
            const radius = 70 * scene.dpr
            let moving = 0
            for (let i = 0; i < count; i++) {
              const ix = i * 2, iy = ix + 1
              if (scene.still) {
                pos[ix] = tgt[ix]
                pos[iy] = tgt[iy]
                vel[ix] = vel[iy] = 0
                alpha[i] = alphaTarget[i]
                continue
              }
              let ax = (tgt[ix] - pos[ix]) * 90
              let ay = (tgt[iy] - pos[iy]) * 90
              const dx = pos[ix] - pointer.x, dy = pos[iy] - pointer.y
              const d2 = dx * dx + dy * dy
              if (d2 < radius * radius) {
                const d = Math.sqrt(d2) || 1
                const push = (1 - d / radius) * 9000 * scene.dpr
                ax += (dx / d) * push
                ay += (dy / d) * push
              }
              vel[ix] = (vel[ix] + ax * step) * Math.exp(-step * 11)
              vel[iy] = (vel[iy] + ay * step) * Math.exp(-step * 11)
              pos[ix] += vel[ix] * step
              pos[iy] += vel[iy] * step
              alpha[i] += (alphaTarget[i] - alpha[i]) * (1 - Math.exp(-step * 6))
              moving += Math.abs(vel[ix]) + Math.abs(vel[iy]) + Math.abs(alphaTarget[i] - alpha[i]) * 100
            }
            gl.clearColor(0, 0, 0, 0)
            gl.clear(gl.COLOR_BUFFER_BIT)
            gl.enable(gl.BLEND)
            gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
            prog.use()
            gl.uniform2f(prog.uniform('size'), scene.width, scene.height)
            gl.uniform1f(prog.uniform('pointSize'), Math.max(1.5, (options.density ?? 4) * scene.dpr * 0.85))
            gl.uniform3f(prog.uniform('color'), ...colour)
            gl.bindVertexArray(vao)
            gl.bindBuffer(gl.ARRAY_BUFFER, posBuf)
            gl.bufferData(gl.ARRAY_BUFFER, pos.subarray(0, count * 2), gl.DYNAMIC_DRAW)
            gl.bindBuffer(gl.ARRAY_BUFFER, alphaBuf)
            gl.bufferData(gl.ARRAY_BUFFER, alpha.subarray(0, count), gl.DYNAMIC_DRAW)
            gl.drawArrays(gl.POINTS, 0, count)
            // Rest once everything has settled: no frames while nothing moves.
            return moving / Math.max(1, count) > 0.02
          },
          destroy(scene) {
            scene.gl.deleteBuffer(posBuf)
            scene.gl.deleteBuffer(alphaBuf)
            scene.gl.deleteVertexArray(vao)
            prog?.destroy()
          },
        }
      }, resolveColour)
      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerleave', onLeave)
    },
    setText(next) {
      if (next === text) return
      text = next
      state = { text }
      listeners.forEach((l) => l())
      rebuild = true
      stage?.wake()
    },
    setColor(next) {
      color = next
      resolveColour()
    },
    destroy() {
      root?.removeEventListener('pointermove', onMove)
      root?.removeEventListener('pointerleave', onLeave)
      stage?.destroy()
    },
  }
}
