// Neon rings: glowing rings receding into the dark like a tunnel of light, each turning at its
// own pace. The tunnel bends toward the pointer; a click sends a pulse of light down it.
import { Mesh, TorusGeometry, Group, AdditiveBlending } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const RINGS = 22

const FRAGMENT = /* glsl */ `
uniform float uIndex;
uniform float uPulse;
varying vec2 vUv;
void main() {
  // Dashes around the ring, brighter where the pulse is.
  float dash = smoothstep(0.2, 0.5, sin(vUv.x * 6.2831 * (3.0 + mod(uIndex, 4.0)) + uTime * (1.0 + mod(uIndex, 3.0))) * 0.5 + 0.5);
  float pulse = exp(-pow(uIndex - uPulse, 2.0) * 0.4);
  vec3 c = loopRamp(uIndex * 0.07 + uTime * 0.03) * (0.6 + dash * 0.8 + pulse * 2.0);
  float fade = 1.0 - uIndex / ${RINGS}.0;
  gl_FragColor = vec4(c * fade, fade);
}`

export function createNeonRings(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'neon-rings',
    (ctx) => {
      const tunnel = new Group()
      ctx.scene.add(tunnel)
      const pulse = { value: -10 }
      const rings: Mesh[] = []
      const geometry = new TorusGeometry(1.6, 0.025, 8, 160)
      for (let i = 0; i < RINGS; i++) {
        const m = material(ctx, { fragment: FRAGMENT }, { uPulse: pulse }, { blending: AdditiveBlending, depthWrite: false })
        // Each ring has its own index; the shared uniforms stay shared.
        m.uniforms = { ...m.uniforms, uIndex: { value: i } }
        const ring = new Mesh(geometry, m)
        ring.position.z = -i * 1.1
        tunnel.add(ring)
        rings.push(ring)
      }
      let travel = 0
      return {
        update(dt, t) {
          const u = ctx.uniforms
          travel = (travel + dt * 1.2) % 1.1
          const bx = (u.uPointer.value.x - 0.5) * 2.2 * u.uHover.value
          const by = (u.uPointer.value.y - 0.5) * 1.6 * u.uHover.value
          rings.forEach((r, i) => {
            const depth = i + travel / 1.1
            r.position.z = -depth * 1.1 + 1.1
            // Rings further in are pushed further sideways, so the tunnel bends.
            const k = (depth / RINGS) ** 1.6
            r.position.x = bx * k * 4 + Math.sin(t * 0.4 + i * 0.3) * 0.3 * k
            r.position.y = by * k * 4 + Math.cos(t * 0.3 + i * 0.3) * 0.3 * k
            r.rotation.z = t * 0.1 * (i % 2 ? 1 : -1) + i * 0.2
          })
          pulse.value += dt * 14
        },
        press() {
          pulse.value = 0
        },
      }
    },
    options,
  )
}
