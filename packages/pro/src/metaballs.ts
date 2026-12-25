// Metaballs: soft blobs drift and merge like liquid; one follows the pointer and pulls
// the others into it. A background: content goes on top.
import { createStage, program, fullscreen, rgb, cssColor, FULLSCREEN_VERTEX, type Stage } from '@uispace/scenes/gl'

export interface MetaballsOptions {
  /** Two CSS colours for the gradient across the blobs; default from the theme's primary. */
  colors?: string[]
}

export interface Metaballs {
  getState(): Readonly<Record<string, never>>
  subscribe(listener: () => void): () => void
  mount(root: HTMLElement): void
  setColors(colors: string[] | undefined): void
  destroy(): void
}

const BLOBS = 7
const FRAGMENT = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform vec2 size;
uniform vec3 balls[${BLOBS + 1}];
uniform vec3 c0, c1;
void main() {
  vec2 p = uv * size / size.y;
  float field = 0.0;
  for (int i = 0; i < ${BLOBS + 1}; i++) {
    vec2 d = p - balls[i].xy;
    field += balls[i].z * balls[i].z / dot(d, d);
  }
  // A soft edge at the threshold gives the liquid outline; inside, a gentle depth shade.
  float edge = smoothstep(0.92, 1.08, field);
  float depth = clamp((field - 1.0) * 0.35, 0.0, 1.0);
  vec3 col = mix(c0, c1, uv.x * 0.6 + uv.y * 0.4);
  col = mix(col, col * 1.18 + 0.06, depth);
  color = vec4(col * edge, edge);
}`

const NONE: Readonly<Record<string, never>> = /* @__PURE__ */ Object.freeze({})

export function createMetaballs(options: MetaballsOptions = {}): Metaballs {
  let colors = options.colors
  let root: HTMLElement | undefined
  let stage: Stage | undefined
  let palette: [number, number, number][] = []
  const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, on: 0, ton: 0 }
  const seeds = Array.from({ length: BLOBS }, (_, i) => ({ a: i * 2.1, b: i * 1.3 + 0.7, r: 0.08 + (i % 3) * 0.025 }))

  const resolve = () => {
    if (!root) return
    const primary = cssColor(root, '--ui-primary', 'oklch(0.55 0.2 277)')
    const list = colors?.length ? colors : [primary, `oklch(from ${primary} 0.75 0.15 calc(h - 60))`]
    palette = [rgb(list[0], root), rgb(list[1] ?? list[0], root)]
    stage?.wake()
  }
  const onMove = (e: PointerEvent) => {
    const r = root!.getBoundingClientRect()
    pointer.tx = (e.clientX - r.left) / r.height
    pointer.ty = 1 - (e.clientY - r.top) / r.height
    pointer.ton = 1
  }
  const onLeave = () => (pointer.ton = 0)

  return {
    getState: () => NONE,
    subscribe: (_listener: () => void) => () => {},
    mount(el) {
      root = el
      resolve()
      const canvas = el.querySelector<HTMLCanvasElement>('[data-slot="metaballs-canvas"]')!
      const data = new Float32Array((BLOBS + 1) * 3)
      stage = createStage(canvas, () => {
        let prog: ReturnType<typeof program> | undefined
        let quad: ReturnType<typeof fullscreen> | undefined
        return {
          frame(scene, dt) {
            const { gl } = scene
            if (!prog) {
              prog = program(gl, FULLSCREEN_VERTEX, FRAGMENT)
              quad = fullscreen(gl, prog.program)
            }
            const aspect = scene.width / scene.height
            const t = scene.time * 0.35
            const k = 1 - Math.exp(-dt * 7)
            pointer.x += (pointer.tx - pointer.x) * k
            pointer.y += (pointer.ty - pointer.y) * k
            pointer.on += (pointer.ton - pointer.on) * (1 - Math.exp(-dt * 4))
            seeds.forEach((s, i) => {
              let x = aspect * (0.5 + 0.34 * Math.sin(t * (0.7 + i * 0.13) + s.a))
              let y = 0.5 + 0.3 * Math.cos(t * (0.6 + i * 0.11) + s.b)
              // Blobs lean toward the pointer blob while it is there.
              x += (pointer.x - x) * 0.18 * pointer.on
              y += (pointer.y - y) * 0.18 * pointer.on
              data.set([x, y, s.r], i * 3)
            })
            data.set([pointer.x, pointer.y, 0.11 * pointer.on], BLOBS * 3)
            gl.clearColor(0, 0, 0, 0)
            gl.clear(gl.COLOR_BUFFER_BIT)
            gl.enable(gl.BLEND)
            gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
            prog.use()
            gl.uniform2f(prog.uniform('size'), scene.width, scene.height)
            gl.uniform3fv(prog.uniform('balls'), data)
            gl.uniform3f(prog.uniform('c0'), ...palette[0])
            gl.uniform3f(prog.uniform('c1'), ...palette[1])
            quad!.draw()
          },
          destroy() {
            quad?.destroy()
            prog?.destroy()
          },
        }
      }, resolve)
      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerleave', onLeave)
    },
    setColors(next) {
      colors = next
      resolve()
    },
    destroy() {
      root?.removeEventListener('pointermove', onMove)
      root?.removeEventListener('pointerleave', onLeave)
      stage?.destroy()
    },
  }
}
