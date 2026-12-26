// The WebGL runtime every Pro component shares: one full-size canvas, sized to its box at
// device pixel ratio; one WebGL context shared by every component on the page; a frame loop
// that only runs while the canvas is on screen and the tab is visible; reduced motion renders
// a still frame.

export interface Scene {
  /** The one WebGL2 context every Pro component on the page draws with. */
  gl: WebGL2RenderingContext
  /** The component's own (2D) canvas, which receives each finished frame. */
  canvas: HTMLCanvasElement
  /** Size in device pixels, and the ratio to CSS pixels. */
  width: number
  height: number
  dpr: number
  /** Seconds since start (frozen under reduced motion). */
  time: number
  /** Reduced motion is on: draw the finished picture, since no later frame will complete it. */
  readonly still: boolean
}

export interface Renderer {
  /** Draw a frame; `dt` in seconds. Return false to stop asking for frames until woken. */
  frame(scene: Scene, dt: number): boolean | void
  resize?(scene: Scene): void
  destroy?(scene: Scene): void
}

export interface Stage {
  /** Undefined until the canvas first comes on screen. */
  scene: Scene | undefined
  /** Ask for frames again (after input, or a prop change). */
  wake(): void
  destroy(): void
}

// Browsers keep only ~16 live WebGL contexts per page (and a lost one still counts until it
// is garbage collected), so every stage draws with ONE shared context on an off-screen canvas
// and copies each finished frame onto its own canvas. Any number of Pro components can share
// a page.
interface Member {
  lost(): void
  restored(): void
}
let shared: { gl: WebGL2RenderingContext; canvas: HTMLCanvasElement; members: Set<Member> } | null | undefined

function sharedContext() {
  if (shared !== undefined) return shared
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  const gl = canvas.getContext('webgl2', { antialias: true, premultipliedAlpha: true, alpha: true, preserveDrawingBuffer: false })
  if (!gl) return (shared = null)
  const members = new Set<Member>()
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    for (const m of members) m.lost()
  })
  canvas.addEventListener('webglcontextrestored', () => {
    for (const m of members) m.restored()
  })
  return (shared = { gl, canvas, members })
}

/** A known starting state, since every stage shares the context. */
function baseline(gl: WebGL2RenderingContext, width: number, height: number) {
  gl.bindFramebuffer(gl.FRAMEBUFFER, null)
  gl.bindVertexArray(null)
  gl.useProgram(null)
  gl.disable(gl.BLEND)
  gl.disable(gl.DEPTH_TEST)
  gl.disable(gl.CULL_FACE)
  gl.disable(gl.SCISSOR_TEST)
  gl.disable(gl.STENCIL_TEST)
  gl.depthMask(true)
  gl.colorMask(true, true, true, true)
  gl.viewport(0, 0, width, height)
  gl.clearColor(0, 0, 0, 0)
  gl.clearDepth(1)
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT)
}

// Compiling a shader can take the browser a second, and asking for the result waits for it. Inside
// a stage's frame, `program` only starts the work and says it isn't done yet (by throwing PENDING);
// the stage tries again next frame, so the page stays responsive meanwhile. `jobs` holds the
// compiles of the stage whose frame is running; outside one, `program` compiles there and then.
type Job = { program: WebGLProgram; shaders: WebGLShader[] }
type Jobs = Map<string, Job>
const PENDING = 'uispace: shader still compiling'
let jobs: Jobs | undefined

/**
 * Runs `make` the first time the canvas comes on screen (and again after the shared context
 * is lost and restored), then draws frames only while the canvas is on screen and the tab
 * is visible. Reduced motion renders a still frame. `onTheme` runs when the theme the canvas
 * sits in changes (light or dark, the accent), to read its colours again.
 */
export function createStage(canvas: HTMLCanvasElement, make: (scene: Scene) => Renderer, onTheme?: () => void): Stage {
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const host = sharedContext()
  const out = host ? canvas.getContext('2d') : null
  if (!host || !out) {
    canvas.dataset.unsupported = ''
    return { scene: undefined, wake() {}, destroy() {} }
  }
  const { gl } = host
  const scene: Scene = { gl, canvas, width: 1, height: 1, dpr: 1, time: 0, get still() { return still.matches } }
  let renderer: Renderer | undefined
  let frame = 0
  let last = 0
  let visible = false
  let awake = true
  let lost = gl.isContextLost()
  const compiling: Jobs = new Map()
  // Without a working GPU each frame is painted by the processor and holds the page up. After a few
  // slow frames in a row the picture is drawn at half the resolution (a quarter if that is not enough) and stretched.
  let quality = 1
  let slow = 0

  const member: Member = {
    lost() {
      lost = true
      sleep()
      compiling.clear()
      renderer = undefined
      stage.scene = undefined
    },
    restored() {
      lost = false
      wake()
    },
  }
  host.members.add(member)

  const fit = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2) * quality
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr))
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr))
    if (w === scene.width && h === scene.height && dpr === scene.dpr && canvas.width === w) return false
    canvas.width = scene.width = w
    canvas.height = scene.height = h
    scene.dpr = dpr
    return true
  }
  const ready = () => {
    if (lost) return false
    if (!renderer) {
      fit()
      renderer = make(scene)
      renderer.resize?.(scene)
      stage.scene = scene
    }
    return true
  }

  const tick = (now: number) => {
    frame = 0
    if (!ready()) return
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60
    last = now
    if (!still.matches) scene.time += dt
    if (slow >= 4 && quality > 0.25 && !still.matches) {
      slow = 0
      quality /= 2
      fit()
      renderer!.resize?.(scene)
    }
    // Grow the shared drawing buffer to fit, draw in its bottom-left corner, copy it out.
    const target = host.canvas
    if (target.width < scene.width || target.height < scene.height) {
      target.width = Math.max(target.width, scene.width)
      target.height = Math.max(target.height, scene.height)
    }
    const began = performance.now()
    baseline(gl, scene.width, scene.height)
    let more: boolean | void
    jobs = compiling
    try {
      more = renderer!.frame(scene, still.matches ? 0 : dt)
    } catch (e) {
      if (e !== PENDING) throw e
      if (visible && !document.hidden) frame = requestAnimationFrame(tick)
      return
    } finally {
      jobs = undefined
    }
    out.globalCompositeOperation = 'copy'
    out.drawImage(target, 0, target.height - scene.height, scene.width, scene.height, 0, 0, scene.width, scene.height)
    canvas.dataset.frames = String(Number(canvas.dataset.frames ?? 0) + 1)
    const took = performance.now() - began
    // Slow is 34 ms; past half resolution only a frame that still takes 100 ms is. The slower, the sooner.
    slow = took > (quality === 1 ? 34 : 100) ? slow + (took > 200 ? 2 : 1) : 0
    awake = more !== false && !still.matches
    if (awake && visible && !document.hidden) frame = requestAnimationFrame(tick)
    else last = 0
  }
  function wake() {
    awake = true
    if (frame || !visible || document.hidden || lost) return
    frame = requestAnimationFrame(tick)
  }
  function sleep() {
    cancelAnimationFrame(frame)
    frame = 0
    last = 0
  }

  const sizes = new ResizeObserver(() => {
    if (renderer && fit()) {
      renderer.resize?.(scene)
      awake = true
      // A new size empties the canvas: draw again before this frame is painted, or it blinks.
      if (visible && !lost) {
        cancelAnimationFrame(frame)
        tick(performance.now())
      }
    }
  })
  sizes.observe(canvas)
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) wake()
    else sleep()
  })
  seen.observe(canvas)
  const onVisibility = () => (document.hidden ? sleep() : wake())
  document.addEventListener('visibilitychange', onVisibility)
  still.addEventListener('change', wake)
  const unwatch = onTheme && watchTheme(canvas, onTheme)

  const stage: Stage = {
    scene: undefined,
    wake,
    destroy() {
      sleep()
      sizes.disconnect()
      seen.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      still.removeEventListener('change', wake)
      unwatch?.()
      host.members.delete(member)
      if (!lost) compiling.forEach((job) => discard(gl, job))
      compiling.clear()
      if (renderer && !lost) renderer.destroy?.(scene)
      renderer = undefined
    },
  }
  return stage
}

const discard = (gl: WebGL2RenderingContext, job: Job) => {
  job.shaders.forEach((x) => gl.deleteShader(x))
  gl.deleteProgram(job.program)
}

function start(gl: WebGL2RenderingContext, vertex: string, fragment: string): Job {
  const p = gl.createProgram()!
  const shaders = [[gl.VERTEX_SHADER, vertex] as const, [gl.FRAGMENT_SHADER, fragment] as const].map(([type, src]) => {
    const x = gl.createShader(type)!
    gl.shaderSource(x, src)
    gl.compileShader(x)
    gl.attachShader(p, x)
    return x
  })
  gl.linkProgram(p)
  return { program: p, shaders }
}

export function program(gl: WebGL2RenderingContext, vertex: string, fragment: string) {
  const parallel = jobs && gl.getExtension('KHR_parallel_shader_compile')
  const key = `${vertex}\n${fragment}`
  const job = jobs?.get(key) ?? start(gl, vertex, fragment)
  if (jobs && parallel && !gl.getProgramParameter(job.program, parallel.COMPLETION_STATUS_KHR)) {
    jobs.set(key, job)
    throw PENDING
  }
  jobs?.delete(key)
  const p = job.program
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    const why = [...job.shaders.map((x) => gl.getShaderInfoLog(x)), gl.getProgramInfoLog(p)].filter(Boolean).join('\n')
    discard(gl, job)
    throw new Error(why || 'shader')
  }
  job.shaders.forEach((x) => gl.deleteShader(x))
  const uniforms = new Map<string, WebGLUniformLocation | null>()
  return {
    program: p,
    use: () => gl.useProgram(p),
    uniform: (name: string) => {
      if (!uniforms.has(name)) uniforms.set(name, gl.getUniformLocation(p, name))
      return uniforms.get(name)!
    },
    destroy: () => gl.deleteProgram(p),
  }
}

/** Calls `fn` when the colours `el` inherits change: the scheme or theme on any element around it, a stylesheet, the system setting. */
function watchTheme(el: Element, fn: () => void) {
  const read = () => {
    const css = getComputedStyle(el)
    return [schemeOf(el), css.getPropertyValue('--ui-primary'), css.getPropertyValue('--ui-foreground'), el.parentElement && getComputedStyle(el.parentElement).backgroundColor].join()
  }
  const system = matchMedia('(prefers-color-scheme: dark)')
  let was = read()
  let frame = 0
  // Once a frame at most, and only a real change of colour counts: class and style change often.
  const check = () => {
    frame ||= requestAnimationFrame(() => {
      frame = 0
      const now = read()
      if (now !== was) {
        was = now
        fn()
      }
    })
  }
  const seen = new MutationObserver(check)
  const attributeFilter = ['class', 'data-theme', 'data-us-scheme', 'data-color-scheme']
  for (let p = el.parentElement; p; p = p.parentElement) seen.observe(p, { attributes: true, attributeFilter: p === document.documentElement ? [...attributeFilter, 'style'] : attributeFilter })
  seen.observe(document.head, { childList: true, subtree: true, characterData: true })
  system.addEventListener('change', check)
  return () => {
    cancelAnimationFrame(frame)
    seen.disconnect()
    system.removeEventListener('change', check)
  }
}

/** The colour scheme `el` shows: `light` or `dark`, with the system's answer where both are allowed. */
function schemeOf(el: Element) {
  const set = getComputedStyle(el).colorScheme
  const [light, dark] = [/\blight\b/.test(set), /\bdark\b/.test(set)]
  return dark && (!light || matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light'
}

/** Any CSS colour (oklch, color-mix(), light-dark(), relative colours…) as 0–1 sRGB, in the scheme of `el` (the page's without it). */
export function rgb(color: string, el?: Element): [number, number, number] {
  // The page's CSS engine resolves the colour; the canvas converts whatever it computes to sRGB.
  const probe = document.createElement('i')
  if (el) probe.style.colorScheme = schemeOf(el)
  probe.style.color = color
  probe.style.display = 'none'
  // In the element itself, where its theme's variables are.
  ;(el ?? document.body).append(probe)
  const computed = getComputedStyle(probe).color
  probe.remove()
  const c = document.createElement('canvas')
  c.width = c.height = 1
  const ctx = c.getContext('2d', { willReadFrequently: true })!
  ctx.fillStyle = '#000'
  ctx.fillStyle = computed
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  return [r / 255, g / 255, b / 255]
}

/** A colour given as a CSS custom property on `el` (e.g. --ui-primary), resolved. */
export const cssColor = (el: Element, name: string, fallback: string) =>
  getComputedStyle(el).getPropertyValue(name).trim() || fallback

export const FULLSCREEN_VERTEX = `#version 300 es
in vec2 position;
out vec2 uv;
void main() {
  uv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`

/** A buffer with two triangles covering the viewport, bound to `position`. */
export function fullscreen(gl: WebGL2RenderingContext, prog: WebGLProgram) {
  const vao = gl.createVertexArray()
  gl.bindVertexArray(vao)
  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(prog, 'position')
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
  gl.bindVertexArray(null)
  return {
    draw: () => {
      gl.bindVertexArray(vao)
      gl.drawArrays(gl.TRIANGLES, 0, 6)
    },
    destroy: () => {
      gl.deleteBuffer(buf)
      gl.deleteVertexArray(vao)
    },
  }
}
