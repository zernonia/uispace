// Hologram card: a floating card with holographic foil, scanlines and the odd glitch. It
// tilts toward the pointer and the foil's colours slide with the angle; a press flashes it.
import { PlaneGeometry, Mesh } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'

const FRAGMENT = /* glsl */ `
uniform vec2 uTilt;
varying vec2 vUv;
float box(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
void main() {
  vec2 p = (vUv - 0.5) * vec2(1.6, 1.0);
  float d = box(p, vec2(0.8, 0.5), 0.07);
  float inside = smoothstep(0.004, -0.004, d);
  float edge = smoothstep(0.02, 0.0, abs(d)) ;
  // Glitch: a thin band that jumps sideways now and then.
  float band = step(0.985, fract(sin(floor(uTime * 3.0)) * 43758.5));
  float row = floor(vUv.y * 40.0);
  vec2 q = vUv + vec2(band * (hash12(vec2(row, floor(uTime * 12.0))) - 0.5) * 0.06, 0.0);
  // Foil: diagonal bands whose phase follows the tilt.
  float foil = q.x * 1.4 + q.y * 0.9 + dot(uTilt, vec2(1.6, -1.2)) + snoise(vec3(q * 3.0, uTime * 0.1)) * 0.15;
  vec3 holo = loopRamp(foil);
  vec3 rainbow = 0.5 + 0.5 * cos(TAU * (foil * 1.3 + vec3(0.0, 0.33, 0.67)));
  holo = mix(holo, rainbow, 0.25);
  float scan = 0.82 + 0.18 * sin(vUv.y * uResolution.y * 0.9 - uTime * 6.0);
  float glare = pow(max(0.0, 1.0 - length(q - (0.5 + uTilt * 0.6)) * 1.6), 3.0) * 0.6;
  vec3 color = mix(uBg * 1.4, holo, 0.55) * scan + glare + uPress * 0.35;
  color += holo * edge * 1.4;
  gl_FragColor = vec4(color, inside * 0.92 + edge * 0.5);
}`

export function createHologramCard(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'hologram-card',
    (ctx) => {
      const tilt = { value: { x: 0, y: 0 } }
      const card = new Mesh(new PlaneGeometry(3.2, 2, 1, 1), material(ctx, { fragment: FRAGMENT }, { uTilt: tilt }, { depthWrite: false }))
      ctx.scene.add(card)
      return {
        update(_dt, t) {
          const u = ctx.uniforms
          const x = (u.uPointer.value.x - 0.5) * u.uHover.value
          const y = (u.uPointer.value.y - 0.5) * u.uHover.value
          card.rotation.set(-y * 0.7 + Math.sin(t * 0.8) * 0.04, x * 0.9 + Math.cos(t * 0.6) * 0.05, 0)
          card.position.y = Math.sin(t * 1.1) * 0.05
          tilt.value = { x, y }
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1.5 ? 4.6 * (1.5 / aspect) : 4.6
        },
      }
    },
    options,
  )
}
