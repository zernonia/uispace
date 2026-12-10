// Neon sign: your word in glowing glass tubes on a brick wall, humming and flickering like a
// real sign, its light washing over the bricks. A click switches it off and it stutters back
// on; the pointer brightens the glow near it.
import { Mesh, PlaneGeometry, CanvasTexture, LinearMipmapLinearFilter } from 'three'
import { threeEffect, type ThreeEffectOptions, type ThreeController } from '@uiverse/scenes/three/effect'
import { surface } from '@uiverse/scenes/three/shade'

export interface NeonSignOptions extends ThreeEffectOptions {
  /** The words on the sign. */
  text?: string
}

const WALL = /* glsl */ `
uniform sampler2D uGlow;
uniform float uOn;
uniform float uAspectText;
void main() {
  vec2 p = vUv;
  vec2 brick = vec2(p.x * 14.0 * uResolution.x / uResolution.y, p.y * 24.0);
  brick.x += step(1.0, mod(floor(brick.y), 2.0)) * 0.5;
  vec2 f = fract(brick);
  float mortar = step(0.06, f.x) * step(0.1, f.y);
  float tone = hash12(floor(brick)) * 0.15;
  vec3 wall = mix(vec3(0.12), mix(vec3(0.42, 0.2, 0.15), uBg, 0.3) * (0.8 + tone), mortar);
  // The sign: tubes from the text texture, fitted to the wall; the halo from its blurry mipmaps.
  float screen = uResolution.x / uResolution.y;
  float hFrac = min(0.42, 0.82 * screen / uAspectText);
  float wFrac = hFrac * uAspectText / screen;
  vec2 t = (p - 0.5) / vec2(wFrac, hFrac) + 0.5;
  float inside = step(0.0, t.x) * step(t.x, 1.0) * step(0.0, t.y) * step(t.y, 1.0);
  vec2 tc = clamp(t, 0.0, 1.0);
  float tube = smoothstep(0.15, 0.6, max(textureLod(uGlow, tc, 0.0).r, textureLod(uGlow, tc, 1.0).r * 1.4)) * inside;
  float halo = (textureLod(uGlow, tc, 3.0).r * 0.5 + textureLod(uGlow, tc, 5.0).r * 0.8 + textureLod(uGlow, tc, 6.5).r * 0.5) * smoothstep(0.6, 0.0, max(abs(t.x - 0.5) - 0.5, abs(t.y - 0.5) - 0.5));
  float near = 1.0 + exp(-length((p - uPointer) * vec2(uResolution.x / uResolution.y, 1.0)) * 4.0) * uHover * 0.6;
  vec3 neon = mix(uColor0, uColor1, smoothstep(0.2, 0.8, t.x));
  vec3 c = wall * (0.55 + halo * 2.0 * uOn * near) + neon * halo * 0.8 * uOn * near;
  c = mix(c, mix(neon, vec3(1.0), 0.7) * 1.3, tube * uOn);
  c = mix(c, neon * 0.25, tube * (1.0 - uOn));
  gl_FragColor = vec4(c, 1.0);
}`

export function createNeonSign(options: NeonSignOptions = {}): ThreeController & { setText(text: string | undefined): void } {
  let text = options.text ?? 'open late'
  let redraw: (() => void) | undefined
  const controller = threeEffect(
    'neon-sign',
    (ctx) => {
      const canvas = document.createElement('canvas')
      const texture = new CanvasTexture(canvas)
      texture.minFilter = LinearMipmapLinearFilter
      texture.generateMipmaps = true
      const aspect = { value: 3 }
      const on = { value: 1 }
      const wall = new Mesh(new PlaneGeometry(2, 2), surface(ctx, WALL, { uGlow: { value: texture }, uOn: on, uAspectText: aspect }))
      wall.material.vertexShader = wall.material.vertexShader.replace('gl_Position = projectionMatrix * view;', 'gl_Position = vec4(position.xy, 0.0, 1.0);')
      wall.frustumCulled = false
      ctx.scene.add(wall)
      redraw = () => {
        // Draw the words as thin strokes, like bent glass tubes.
        const c = canvas.getContext('2d')!
        const size = 120
        c.font = `italic 600 ${size}px ui-rounded, "Segoe Script", cursive, system-ui`
        const w = Math.ceil(c.measureText(text).width) + size
        canvas.width = w
        canvas.height = size * 1.6
        c.font = `italic 600 ${size}px ui-rounded, "Segoe Script", cursive, system-ui`
        c.textAlign = 'center'
        c.textBaseline = 'middle'
        c.lineWidth = size * 0.07
        c.lineJoin = 'round'
        c.strokeStyle = '#fff'
        c.strokeText(text, w / 2, canvas.height / 2)
        aspect.value = w / canvas.height
        texture.needsUpdate = true
      }
      redraw()
      let off = 0
      let state = 1
      return {
        update(dt, t) {
          // A hum: tiny flicker always, and a stutter when switching back on.
          let level = 0.94 + 0.06 * Math.sin(t * 60) * Math.sin(t * 13)
          if (Math.random() < 0.004) level *= 0.4
          if (off > 0) {
            off -= dt
            state = off > 0.6 ? 0 : Math.random() < 0.5 ? 0.15 : 1
          } else state = 1
          on.value = level * state
        },
        press() {
          off = 1.4
        },
      }
    },
    options,
  )
  return {
    ...controller,
    setText(next) {
      text = next || 'open late'
      redraw?.()
    },
  }
}
