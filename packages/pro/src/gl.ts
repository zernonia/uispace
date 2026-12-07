// The WebGL runtime every Pro component shares: one full-size canvas, sized to its box at
// device pixel ratio; a frame loop that only runs while the canvas is on screen and the
// tab is visible; reduced motion renders a still frame; resources are freed on destroy.

export interface Scene {
  gl: WebGL2RenderingContext
  canvas: HTMLCanvasElement
  /** Size in device pixels, and the ratio to CSS pixels. */
  width: number
  height: number
  dpr: number
  /** Seconds since start (frozen under reduced motion). */
  time: number
}

export interface Renderer {
  /** Draw a frame; `dt` in seconds. Return false to stop asking for frames until woken. */
  frame(scene: Scene, dt: number): boolean | void
  resize?(scene: Scene): void
  destroy?(scene: Scene): void
}

export interface Stage {
  scene: Scene | undefined
  /** Ask for frames again (after input, or a prop change). */
  wake(): void
  destroy(): void
}

export function createStage(canvas: HTMLCanvasElement, renderer: Renderer): Stage {
  // preserveDrawingBuffer lets screenshots and tests read the canvas.
  const gl = canvas.getContext('webgl2', { antialias: true, premultipliedAlpha: true, alpha: true, preserveDrawingBuffer: true })
  if (!gl) {
    canvas.dataset.unsupported = ''
    return { scene: undefined, wake() {}, destroy() {} }
  }
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const scene: Scene = { gl, canvas, width: 1, height: 1, dpr: 1, time: 0 }
  let frame = 0
  let last = 0
  let visible = true
  let awake = true

  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2)
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr))
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr))
    if (w === canvas.width && h === canvas.height && dpr === scene.dpr) return
    canvas.width = scene.width = w
    canvas.height = scene.height = h
    scene.dpr = dpr
    gl.viewport(0, 0, w, h)
    renderer.resize?.(scene)
    wake()
  }
  const tick = (now: number) => {
    frame = 0
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60
    last = now
    if (!still.matches) scene.time += dt
    const more = renderer.frame(scene, still.matches ? 0 : dt)
    canvas.dataset.frames = String(Number(canvas.dataset.frames ?? 0) + 1)
    awake = more !== false && !still.matches
    if (awake && visible && !document.hidden) frame = requestAnimationFrame(tick)
    else last = 0
  }
  const wake = () => {
    awake = true
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(tick)
  }
  const sleep = () => {
    cancelAnimationFrame(frame)
    frame = 0
    last = 0
  }

  const sizes = new ResizeObserver(resize)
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
  resize()
  wake()

  return {
    scene,
    wake,
    destroy() {
      sleep()
      sizes.disconnect()
      seen.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      still.removeEventListener('change', wake)
      renderer.destroy?.(scene)
    },
  }
}

export function program(gl: WebGL2RenderingContext, vertex: string, fragment: string) {
  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader')
    return s
  }
  const p = gl.createProgram()!
  gl.attachShader(p, compile(gl.VERTEX_SHADER, vertex))
  gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fragment))
  gl.linkProgram(p)
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? 'program')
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

/** Any CSS colour (oklch, color-mix(), relative colours…) as 0–1 sRGB. */
export function rgb(color: string): [number, number, number] {
  // The page's CSS engine resolves the colour; the canvas converts whatever it computes to sRGB.
  const probe = document.createElement('i')
  probe.style.color = color
  probe.style.display = 'none'
  document.body.append(probe)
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
