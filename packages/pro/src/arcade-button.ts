// Arcade button: a big glossy arcade button in a metal bezel. It lifts a little toward the
// pointer, sinks with a click, and the ring of light around it pulses outward on each press.
import { Mesh, CylinderGeometry, TorusGeometry, SphereGeometry, Group, PlaneGeometry } from 'three'
import { threeEffect, type ThreeEffectOptions } from '@uispace/scenes/three/effect'
import { shade, surface } from '@uispace/scenes/three/shade'

const FLOOR = /* glsl */ `
uniform float uRing;
void main() {
  float r = length(vWorld.xz);
  vec3 c = uBg * (0.9 + 0.1 * smoothstep(6.0, 0.0, r));
  float ring = exp(-pow((r - uRing) * 3.0, 2.0)) * smoothstep(8.0, 1.5, uRing);
  c += uColor0 * ring * 0.9;
  c += uColor0 * exp(-r * 0.8) * 0.12;
  gl_FragColor = vec4(c, 1.0);
}`

export function createArcadeButton(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'arcade-button',
    (ctx) => {
      const ring = { value: 99 }
      const floor = new Mesh(new PlaneGeometry(40, 40), surface(ctx, FLOOR, { uRing: ring }))
      floor.rotation.x = -Math.PI / 2
      ctx.scene.add(floor)
      const metal = shade(ctx, { color: 'vec3(0.6) + 0.1 * sin(atan(vLocal.z, vLocal.x) * 40.0)', spec: 1.2 })
      const base = new Mesh(new CylinderGeometry(2.0, 2.15, 0.4, 64), shade(ctx, { color: 'mix(uBg, vec3(0.2), 0.5)', spec: 0.3 }))
      base.position.y = 0.2
      const bezel = new Mesh(new TorusGeometry(1.45, 0.16, 20, 80), metal)
      bezel.rotation.x = Math.PI / 2
      bezel.position.y = 0.45
      const cap = new Group()
      const dome = new Mesh(new SphereGeometry(1.3, 64, 24, 0, Math.PI * 2, 0, Math.PI / 2.6), shade(ctx, { color: 'uColor0 * 0.85', spec: 1.4, emit: 'uColor0 * (0.15 + uGlow * 0.5)', head: 'uniform float uGlow;' }, { uGlow: { value: 0 } }))
      dome.scale.y = 0.55
      const skirt = new Mesh(new CylinderGeometry(1.28, 1.28, 0.5, 64), shade(ctx, { color: 'uColor0 * 0.6', spec: 0.6 }))
      skirt.position.y = -0.25
      cap.add(dome, skirt)
      cap.position.y = 0.4
      const glow = (dome.material as { uniforms: Record<string, { value: number }> }).uniforms.uGlow
      ctx.scene.add(base, bezel, cap)
      ctx.camera.position.set(0, 4.5, 6.5)
      ctx.camera.lookAt(0, 0.3, 0)
      let y = 0.4
      let vy = 0
      return {
        update(dt) {
          const u = ctx.uniforms
          const target = 0.4 + u.uHover.value * 0.08 - u.uPress.value * 0.32
          vy += (target - y) * 400 * dt
          vy *= Math.exp(-dt * 18)
          y += vy * dt
          cap.position.y = y
          glow.value += (u.uHover.value * 0.4 + u.uPress.value - glow.value) * (1 - Math.exp(-dt * 8))
          ring.value += dt * 5
          const tilt = 0.12 * u.uHover.value
          cap.rotation.set((0.5 - u.uPointer.value.y) * -tilt, 0, (u.uPointer.value.x - 0.5) * -tilt)
        },
        press() {
          ring.value = 1.6
        },
        resize(aspect) {
          ctx.camera.position.setLength(aspect < 1.2 ? 8.5 / aspect : 7.9)
          ctx.camera.lookAt(0, 0.3, 0)
        },
      }
    },
    options,
  )
}
