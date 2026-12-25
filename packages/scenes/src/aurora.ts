// Aurora: slow, layered colour fields that drift and lean toward the pointer. A background:
// content goes on top of it. Colours default to the theme's (--ui-primary and friends).
import { createStage, program, fullscreen, rgb, cssColor, FULLSCREEN_VERTEX, type Stage } from './gl'

export interface AuroraOptions {
  /** Up to four CSS colours. Default: the theme's primary, a cooler and a warmer partner. */
  colors?: string[]
  /** 1 is a slow drift; 0 holds still. */
  speed?: number
}

export interface Aurora {
  getState(): Readonly<Record<string, never>>
  subscribe(listener: () => void): () => void
  mount(root: HTMLElement): void
  setColors(colors: string[] | undefined): void
  setSpeed(speed: number | undefined): void
  destroy(): void
}

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform vec2 size;
uniform float time;
uniform vec2 pointer;
uniform vec3 c0, c1, c2, c3;

vec2 hash(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(dot(hash(i), f), dot(hash(i + vec2(1, 0)), f - vec2(1, 0)), u.x),
             mix(dot(hash(i + vec2(0, 1)), f - vec2(0, 1)), dot(hash(i + vec2(1, 1)), f - vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 11.7; a *= 0.5; }
  return v;
}

void main() {
  vec2 p = (uv - 0.5) * vec2(size.x / size.y, 1.0) * 0.85;
  vec2 m = (pointer - 0.5) * vec2(size.x / size.y, 1.0) * 0.85;
  float t = time * 0.07;
  // Domain warping: noise displaced by noise gives the slow folded curtains.
  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, -t * 0.8)));
  vec2 r = vec2(fbm(p + 2.2 * q + vec2(1.7, 9.2) + t * 0.6), fbm(p + 2.2 * q + vec2(8.3, 2.8) - t * 0.5));
  // The field leans toward the pointer.
  float lean = exp(-dot(p - m, p - m) * 4.0);
  float f = fbm(p + 1.5 * r + lean * 0.5);

  vec3 col = mix(c0, c1, smoothstep(-0.35, 0.45, f));
  col = mix(col, c2, smoothstep(0.0, 0.8, length(q) * 1.1));
  col = mix(col, c3, smoothstep(0.25, 0.9, r.y + 0.35));
  col += lean * 0.08;
  // Soft vignette and a whisper of grain so gradients don't band.
  col *= 1.0 - 0.25 * dot(uv - 0.5, uv - 0.5);
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  color = vec4(col, 1.0);
}`

export function createAurora(options: AuroraOptions = {}): Aurora {
  let colors = options.colors
  let speed = options.speed ?? 1
  let root: HTMLElement | undefined
  let stage: Stage | undefined
  const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 }
  let palette: [number, number, number][] = []

  const resolvePalette = () => {
    if (!root) return
    const primary = cssColor(root, '--ui-primary', 'oklch(0.55 0.2 277)')
    const list = colors?.length
      ? colors
      : [`color-mix(in oklab, ${primary} 35%, black)`, primary, `oklch(from ${primary} 0.72 0.13 calc(h - 70))`, `oklch(from ${primary} 0.8 0.11 calc(h + 60))`]
    palette = [0, 1, 2, 3].map((i) => rgb(list[i % list.length], root))
    stage?.wake()
  }
  const onMove = (e: PointerEvent) => {
    const r = root!.getBoundingClientRect()
    pointer.tx = (e.clientX - r.left) / r.width
    pointer.ty = 1 - (e.clientY - r.top) / r.height
    stage?.wake()
  }

  return {
    // Nothing to render from: one frozen snapshot (React compares snapshots by identity).
    getState: () => NO_STATE,
    subscribe: (_listener: () => void) => () => {},
    mount(el) {
      root = el
      resolvePalette()
      const canvas = el.querySelector<HTMLCanvasElement>('[data-slot="aurora-canvas"]')!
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
            // The pointer is followed lazily, which reads as weight.
            const k = 1 - Math.exp(-dt * 2.5)
            pointer.x += (pointer.tx - pointer.x) * k
            pointer.y += (pointer.ty - pointer.y) * k
            prog.use()
            gl.uniform2f(prog.uniform('size'), scene.width, scene.height)
            gl.uniform1f(prog.uniform('time'), scene.time * speed)
            gl.uniform2f(prog.uniform('pointer'), pointer.x, pointer.y)
            palette.forEach((c, i) => gl.uniform3f(prog!.uniform(`c${i}`), ...c))
            quad!.draw()
            return speed > 0 || Math.abs(pointer.tx - pointer.x) + Math.abs(pointer.ty - pointer.y) > 0.001
          },
          destroy() {
            quad?.destroy()
            prog?.destroy()
          },
        }
      }, resolvePalette)
      el.addEventListener('pointermove', onMove)
    },
    setColors(next) {
      if (JSON.stringify(next) === JSON.stringify(colors)) return
      colors = next
      resolvePalette()
    },
    setSpeed(next) {
      speed = next ?? 1
      stage?.wake()
    },
    destroy() {
      root?.removeEventListener('pointermove', onMove)
      stage?.destroy()
    },
  }
}

const NO_STATE: Readonly<Record<string, never>> = /* @__PURE__ */ Object.freeze({})
