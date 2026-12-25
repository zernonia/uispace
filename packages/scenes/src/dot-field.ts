// Dot field: a calm grid of dots that swells gently around the pointer; a click sends a
// ripple rolling out across it.
import { createStage, program, rgb, cssColor, type Stage } from './gl'

export interface DotFieldOptions {
  /** CSS colour; default the theme's primary. */
  color?: string
  /** Distance between dots in CSS px. Default 18. */
  spacing?: number
}

export interface DotField {
  getState(): Readonly<Record<string, never>>
  subscribe(listener: () => void): () => void
  mount(root: HTMLElement): void
  setColor(color: string | undefined): void
  destroy(): void
}

const RIPPLES = 6
const VERTEX = `#version 300 es
in vec2 position;
uniform vec2 size;
uniform vec3 pointer;
uniform vec4 ripples[${RIPPLES}];
uniform float time;
uniform float dpr;
out float vLight;
void main() {
  vec2 p = position;
  float light = 0.5;
  float grow = 0.0;
  // Around the pointer the dots swell and brighten.
  float d = distance(p, pointer.xy);
  float near = exp(-d * d / (2.0 * pow(110.0 * dpr, 2.0))) * pointer.z;
  light += near * 0.75;
  grow += near * 1.4;
  // Each ripple is a ring travelling outward from its click, fading as it goes.
  for (int i = 0; i < ${RIPPLES}; i++) {
    vec4 r = ripples[i];
    if (r.w <= 0.0) continue;
    float age = time - r.z;
    float ring = abs(distance(p, r.xy) - age * 520.0 * dpr);
    float wave = exp(-ring * ring / (2.0 * pow(26.0 * dpr, 2.0))) * max(0.0, 1.0 - age / 1.6) * r.w;
    light += wave * 0.9;
    grow += wave * 1.6;
    p += normalize(p - r.xy + 0.001) * wave * 6.0 * dpr;
  }
  vLight = min(light, 1.0);
  gl_Position = vec4(p / size * 2.0 - 1.0, 0.0, 1.0) * vec4(1, -1, 1, 1);
  gl_PointSize = (2.6 + grow * 2.6) * dpr;
}`

const FRAGMENT = `#version 300 es
precision mediump float;
in float vLight;
uniform vec3 color;
out vec4 outColor;
void main() {
  float a = smoothstep(0.5, 0.25, length(gl_PointCoord - 0.5)) * vLight;
  outColor = vec4(color * a, a);
}`

const NONE: Readonly<Record<string, never>> = /* @__PURE__ */ Object.freeze({})

export function createDotField(options: DotFieldOptions = {}): DotField {
  let color = options.color
  let root: HTMLElement | undefined
  let stage: Stage | undefined
  let colour: [number, number, number] = [0.4, 0.4, 0.9]
  const pointer = { x: -1e4, y: -1e4, on: 0, ton: 0 }
  const ripples = new Float32Array(RIPPLES * 4)
  let next = 0
  let rebuild = true

  const resolve = () => {
    if (root) colour = rgb(color ?? cssColor(root, '--ui-primary', 'oklch(0.55 0.2 277)'), root)
    stage?.wake()
  }
  const local = (e: PointerEvent) => {
    const r = root!.getBoundingClientRect()
    const dpr = stage?.scene?.dpr ?? 1
    return [(e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr]
  }
  const onMove = (e: PointerEvent) => {
    ;[pointer.x, pointer.y] = local(e)
    pointer.ton = 1
    stage?.wake()
  }
  const onLeave = () => {
    pointer.ton = 0
    stage?.wake()
  }
  const onDown = (e: PointerEvent) => {
    const [x, y] = local(e)
    ripples.set([x, y, stage?.scene?.time ?? 0, 1], (next++ % RIPPLES) * 4)
    stage?.wake()
  }

  return {
    getState: () => NONE,
    subscribe: (_listener: () => void) => () => {},
    mount(el) {
      root = el
      resolve()
      const canvas = el.querySelector<HTMLCanvasElement>('[data-slot="dot-field-canvas"]')!
      stage = createStage(canvas, () => {
        let prog: ReturnType<typeof program> | undefined
        let vao: WebGLVertexArrayObject | null = null
        let buf: WebGLBuffer | null = null
        let count = 0
        return {
          resize: () => { rebuild = true },
          frame(scene, dt) {
            const { gl } = scene
            if (!prog) {
              prog = program(gl, VERTEX, FRAGMENT)
              vao = gl.createVertexArray()
              buf = gl.createBuffer()
            }
            if (rebuild) {
              rebuild = false
              const gap = (options.spacing ?? 18) * scene.dpr
              const pts: number[] = []
              for (let y = gap / 2; y < scene.height; y += gap) for (let x = gap / 2; x < scene.width; x += gap) pts.push(x, y)
              count = pts.length / 2
              gl.bindVertexArray(vao)
              gl.bindBuffer(gl.ARRAY_BUFFER, buf)
              gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pts), gl.STATIC_DRAW)
              const loc = gl.getAttribLocation(prog.program, 'position')
              gl.enableVertexAttribArray(loc)
              gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
            }
            pointer.on += (pointer.ton - pointer.on) * (1 - Math.exp(-dt * 6))
            let live = false
            for (let i = 0; i < RIPPLES; i++) {
              if (ripples[i * 4 + 3] > 0 && scene.time - ripples[i * 4 + 2] > 1.6) ripples[i * 4 + 3] = 0
              if (ripples[i * 4 + 3] > 0) live = true
            }
            gl.clearColor(0, 0, 0, 0)
            gl.clear(gl.COLOR_BUFFER_BIT)
            gl.enable(gl.BLEND)
            gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
            prog.use()
            gl.uniform2f(prog.uniform('size'), scene.width, scene.height)
            gl.uniform3f(prog.uniform('pointer'), pointer.x, pointer.y, pointer.on)
            gl.uniform4fv(prog.uniform('ripples'), ripples)
            gl.uniform1f(prog.uniform('time'), scene.time)
            gl.uniform1f(prog.uniform('dpr'), scene.dpr)
            gl.uniform3f(prog.uniform('color'), ...colour)
            gl.bindVertexArray(vao)
            gl.drawArrays(gl.POINTS, 0, count)
            return live || Math.abs(pointer.ton - pointer.on) > 0.002 || pointer.ton > 0
          },
          destroy(scene) {
            scene.gl.deleteBuffer(buf)
            scene.gl.deleteVertexArray(vao)
            prog?.destroy()
          },
        }
      }, resolve)
      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerleave', onLeave)
      el.addEventListener('pointerdown', onDown)
    },
    setColor(next) {
      color = next
      resolve()
    },
    destroy() {
      root?.removeEventListener('pointermove', onMove)
      root?.removeEventListener('pointerleave', onLeave)
      root?.removeEventListener('pointerdown', onDown)
      stage?.destroy()
    },
  }
}
