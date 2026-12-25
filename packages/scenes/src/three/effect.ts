// The Three.js runtime behind the Pro shader components. Each component describes its scene
// once (`build`); this file owns everything else: the lazily held context (via the shared
// stage), the camera and sizing, a theme palette, the eased pointer / hover / press, speed,
// and freeing every geometry, material and texture when the context goes away.
import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  Vector2,
  Vector3,
  Mesh,
  PlaneGeometry,
  ShaderMaterial,
  type Object3D,
  type Material,
  type Texture,
} from 'three'
import { createStage, rgb, cssColor, type Stage } from '../gl'
import { HEADER } from './glsl'

export interface ThreeEffectOptions {
  /** Up to three CSS colours; defaults to the theme's primary and two partners. */
  colors?: string[]
  /** 1 is the designed pace, 0 holds still (the pointer still answers). */
  speed?: number
}

export interface Uniforms {
  [name: string]: { value: unknown }
  uTime: { value: number }
  uResolution: { value: Vector2 }
  /** Eased pointer over the component, 0–1 with y up (0.5, 0.5 when away). */
  uPointer: { value: Vector2 }
  /** 0–1 while the pointer is over the component. */
  uHover: { value: number }
  /** 0–1 while the pointer is held down. */
  uPress: { value: number }
  uColor0: { value: Vector3 }
  uColor1: { value: Vector3 }
  uColor2: { value: Vector3 }
  uBg: { value: Vector3 }
}

export interface EffectContext {
  scene: Scene
  camera: PerspectiveCamera
  renderer: WebGLRenderer
  uniforms: Uniforms
  /** Aspect ratio of the canvas (width / height). */
  aspect: number
  /** Where the pointer is now (0–1, y up), before easing. */
  pointer: { readonly tx: number; readonly ty: number }
  /** Reduced motion is on: show the finished picture, since no later frame will complete it. */
  readonly still: boolean
  /** Ask for a frame, after a change of your own. */
  wake(): void
}

export interface Effect {
  /** Per frame, after the shared uniforms are updated. `t` is the speed-scaled time. */
  update?(dt: number, t: number): void
  /** A click (pointer down and up without much travel). */
  press?(): void
  resize?(aspect: number): void
}

export interface ThreeController {
  getState(): Readonly<Record<string, never>>
  subscribe(listener: () => void): () => void
  mount(root: HTMLElement): void
  setColors(colors: string[] | undefined): void
  setSpeed(speed: number | undefined): void
  destroy(): void
}

const NONE: Readonly<Record<string, never>> = /* @__PURE__ */ Object.freeze({})

export function threeEffect(slug: string, build: (ctx: EffectContext) => Effect | void, options: ThreeEffectOptions = {}): ThreeController {
  let colors = options.colors
  let speed = options.speed ?? 1
  let root: HTMLElement | undefined
  let stage: Stage | undefined
  let palette: [number, number, number][] = [
    [0.4, 0.4, 0.9],
    [0.6, 0.4, 0.9],
    [0.3, 0.7, 0.9],
  ]
  let bg: [number, number, number] = [0.05, 0.05, 0.08]
  let time = 0
  const p = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, h: 0, th: 0, d: 0, td: 0 }
  let downAt: { x: number; y: number } | undefined
  let live: { uniforms: Uniforms; effect: Effect | void } | undefined

  const resolve = () => {
    if (!root) return
    const primary = cssColor(root, '--ui-primary', 'oklch(0.55 0.2 277)')
    const list = colors?.length
      ? colors
      : [primary, `oklch(from ${primary} 0.78 0.14 calc(h + 65))`, `oklch(from ${primary} 0.7 0.16 calc(h - 75))`]
    palette = [0, 1, 2].map((i) => rgb(list[i % list.length], root))
    const back = getComputedStyle(root).backgroundColor
    bg = back && back !== 'rgba(0, 0, 0, 0)' ? rgb(back) : [0.05, 0.05, 0.08]
    if (live) paint(live.uniforms)
    stage?.wake()
  }
  const paint = (u: Uniforms) => {
    u.uColor0.value.set(...palette[0])
    u.uColor1.value.set(...palette[1])
    u.uColor2.value.set(...palette[2])
    u.uBg.value.set(...bg)
  }

  const onMove = (e: PointerEvent) => {
    const r = root!.getBoundingClientRect()
    p.tx = (e.clientX - r.left) / r.width
    p.ty = 1 - (e.clientY - r.top) / r.height
    p.th = 1
    stage?.wake()
  }
  const onLeave = () => {
    p.th = 0
    p.td = 0
    p.tx = p.ty = 0.5
    stage?.wake()
  }
  const onDown = (e: PointerEvent) => {
    p.td = 1
    downAt = { x: e.clientX, y: e.clientY }
    stage?.wake()
  }
  const onUp = (e: PointerEvent) => {
    p.td = 0
    if (downAt && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) < 8) live?.effect?.press?.()
    downAt = undefined
    stage?.wake()
  }

  return {
    getState: () => NONE,
    subscribe: (_listener: () => void) => () => {},
    mount(el) {
      root = el
      resolve()
      const canvas = el.querySelector<HTMLCanvasElement>(`[data-slot="${slug}-canvas"]`)!
      stage = createStage(canvas, (s) => {
        const renderer = new WebGLRenderer({ canvas: s.gl.canvas as HTMLCanvasElement, context: s.gl, antialias: true, alpha: true, premultipliedAlpha: true })
        renderer.setPixelRatio(1)
        renderer.setClearColor(0x000000, 0)
        const scene = new Scene()
        const camera = new PerspectiveCamera(40, s.width / s.height, 0.1, 100)
        camera.position.set(0, 0, 5)
        const uniforms: Uniforms = {
          uTime: { value: time },
          uResolution: { value: new Vector2(s.width, s.height) },
          uPointer: { value: new Vector2(p.x, p.y) },
          uHover: { value: p.h },
          uPress: { value: p.d },
          uColor0: { value: new Vector3() },
          uColor1: { value: new Vector3() },
          uColor2: { value: new Vector3() },
          uBg: { value: new Vector3() },
        }
        paint(uniforms)
        const ctx: EffectContext = { scene, camera, renderer, uniforms, aspect: s.width / s.height, pointer: p, get still() { return s.still }, wake: () => stage?.wake() }
        const effect = build(ctx)
        live = { uniforms, effect }
        // Reduced motion shows one frame: let the scene settle first, so it isn't caught mid-entrance.
        let settle = s.still ? 20 : 0
        return {
          resize(s) {
            ctx.aspect = camera.aspect = s.width / s.height
            camera.updateProjectionMatrix()
            uniforms.uResolution.value.set(s.width, s.height)
            effect?.resize?.(ctx.aspect)
          },
          frame(s, dt) {
            const k = 1 - Math.exp(-dt * 6)
            p.x += (p.tx - p.x) * k
            p.y += (p.ty - p.y) * k
            p.h += (p.th - p.h) * (1 - Math.exp(-dt * 4))
            p.d += (p.td - p.d) * (1 - Math.exp(-dt * 7))
            time += dt * speed
            uniforms.uTime.value = time
            uniforms.uPointer.value.set(p.x, p.y)
            uniforms.uHover.value = p.h
            uniforms.uPress.value = p.d
            if (s.still) for (; settle > 0; settle--) effect?.update?.(0.05, (time += 0.05 * speed))
            uniforms.uTime.value = time
            effect?.update?.(dt, time)
            // A scene that backs away to fit a narrow box or a long word must not leave what the camera can see.
            const reach = camera.position.length() * 1.5 + 30
            if (reach > camera.far) {
              camera.far = reach
              camera.updateProjectionMatrix()
            }
            // The context is shared with every other Pro component: forget cached GL state,
            // and draw into this component's corner of the shared buffer.
            renderer.resetState()
            renderer.setViewport(0, 0, s.width, s.height)
            renderer.render(scene, camera)
            const settling = Math.abs(p.tx - p.x) + Math.abs(p.ty - p.y) + Math.abs(p.th - p.h) + Math.abs(p.td - p.d) > 0.001
            return speed !== 0 || settling
          },
          destroy() {
            live = undefined
            dispose(scene)
            renderer.dispose()
          },
        }
      }, resolve)
      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerleave', onLeave)
      el.addEventListener('pointerdown', onDown)
      el.addEventListener('pointerup', onUp)
    },
    setColors(next) {
      colors = next
      resolve()
    },
    setSpeed(next) {
      speed = next ?? 1
      stage?.wake()
    },
    destroy() {
      root?.removeEventListener('pointermove', onMove)
      root?.removeEventListener('pointerleave', onLeave)
      root?.removeEventListener('pointerdown', onDown)
      root?.removeEventListener('pointerup', onUp)
      stage?.destroy()
    },
  }
}

function dispose(scene: Scene) {
  scene.traverse((o: Object3D) => {
    const mesh = o as Mesh
    mesh.geometry?.dispose()
    const mats = ([] as Material[]).concat((mesh.material as Material | Material[] | undefined) ?? [])
    for (const m of mats) {
      for (const v of Object.values(m)) if ((v as Texture)?.isTexture) (v as Texture).dispose()
      for (const u of Object.values((m as ShaderMaterial).uniforms ?? {})) if ((u.value as Texture)?.isTexture) (u.value as Texture).dispose()
      m.dispose()
    }
  })
}

/** A shader material over the shared uniforms, plus any of its own. */
export function material(ctx: EffectContext, shaders: { vertex?: string; fragment: string }, extra: Record<string, { value: unknown }> = {}, params: Partial<ShaderMaterial> = {}) {
  return new ShaderMaterial({
    uniforms: Object.assign(ctx.uniforms, extra),
    vertexShader: HEADER + (shaders.vertex ?? STANDARD_VERTEX),
    fragmentShader: HEADER + shaders.fragment,
    transparent: true,
    ...params,
  })
}

const STANDARD_VERTEX = `
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vView;
void main() {
  vUv = uv;
  vec4 world = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-world.xyz);
  gl_Position = projectionMatrix * world;
}`

/** A full-canvas 2D shader: `fragment` gets `vUv` and the shared uniforms. */
export function fullscreenShader(fragment: string, extra: Record<string, { value: unknown }> = {}) {
  return (ctx: EffectContext): Effect => {
    const quad = new Mesh(
      new PlaneGeometry(2, 2),
      material(ctx, { vertex: `varying vec2 vUv;\nvoid main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`, fragment }, extra, { depthTest: false, depthWrite: false }),
    )
    quad.frustumCulled = false
    ctx.scene.add(quad)
    return {}
  }
}
