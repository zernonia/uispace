// Shared by the full-screen shader backgrounds (wave lines, orb, halftone): one quad,
// a theme colour, the pointer eased toward its target, and time. Content sits on top.
import { createStage, program, fullscreen, rgb, cssColor, FULLSCREEN_VERTEX, type Stage } from './gl'

export interface ShaderBackground {
  getState(): Readonly<Record<string, never>>
  subscribe(listener: () => void): () => void
  mount(root: HTMLElement): void
  setColor(color: string | undefined): void
  destroy(): void
}

const NONE: Readonly<Record<string, never>> = /* @__PURE__ */ Object.freeze({})

/** `fragment` gets: size, time, pointer (0–1, y up), hover (0–1 while hovered), color, bg. */
export function shaderBackground(slot: string, fragment: string, options: { color?: string; animate?: boolean } = {}): ShaderBackground {
  let color = options.color
  let root: HTMLElement | undefined
  let stage: Stage | undefined
  let colour: [number, number, number] = [0.4, 0.4, 0.9]
  let bg: [number, number, number] = [0, 0, 0]
  const p = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, a: 0, ta: 0 }
  const resolve = () => {
    if (!root) return
    colour = rgb(color ?? cssColor(root, '--ui-primary', 'oklch(0.55 0.2 277)'), root)
    bg = rgb(getComputedStyle(root).backgroundColor || 'black')
    stage?.wake()
  }
  const onMove = (e: PointerEvent) => {
    const r = root!.getBoundingClientRect()
    p.tx = (e.clientX - r.left) / r.width
    p.ty = 1 - (e.clientY - r.top) / r.height
    p.ta = 1
    stage?.wake()
  }
  const onLeave = () => {
    p.ta = 0
    stage?.wake()
  }
  return {
    getState: () => NONE,
    subscribe: (_listener: () => void) => () => {},
    mount(el) {
      root = el
      resolve()
      const canvas = el.querySelector<HTMLCanvasElement>(`[data-slot="${slot}"]`)!
      stage = createStage(canvas, () => {
        let prog: ReturnType<typeof program> | undefined
        let quad: ReturnType<typeof fullscreen> | undefined
        return {
          frame(scene, dt) {
            const { gl } = scene
            if (!prog) {
              prog = program(gl, FULLSCREEN_VERTEX, fragment)
              quad = fullscreen(gl, prog.program)
            }
            const k = 1 - Math.exp(-dt * 6)
            p.x += (p.tx - p.x) * k
            p.y += (p.ty - p.y) * k
            p.a += (p.ta - p.a) * (1 - Math.exp(-dt * 4))
            prog.use()
            gl.uniform2f(prog.uniform('size'), scene.width, scene.height)
            gl.uniform1f(prog.uniform('time'), scene.time)
            gl.uniform2f(prog.uniform('pointer'), p.x, p.y)
            gl.uniform1f(prog.uniform('hover'), p.a)
            gl.uniform3f(prog.uniform('color'), ...colour)
            gl.uniform3f(prog.uniform('bg'), ...bg)
            quad!.draw()
            return options.animate !== false || Math.abs(p.tx - p.x) + Math.abs(p.ty - p.y) + Math.abs(p.ta - p.a) > 0.001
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
    setColor(next) {
      color = next
      resolve()
    },
    destroy() {
      root?.removeEventListener('pointermove', onMove)
      root?.removeEventListener('pointerleave', onLeave)
      stage?.destroy()
    },
  }
}

export const HEADER = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 outColor;
uniform vec2 size;
uniform float time;
uniform vec2 pointer;
uniform float hover;
uniform vec3 color;
uniform vec3 bg;
`
