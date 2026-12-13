// Pendulum wave: a row of pendulums of slightly different lengths swinging together, drifting
// in and out of step to make snakes, waves and chaos before lining up again. The pointer tilts
// the frame; a click lets them all go again from one side.
import { InstancedMesh, SphereGeometry, CylinderGeometry, Object3D, Mesh, BoxGeometry, Group } from 'three'
import { threeEffect, type ThreeEffectOptions } from '@uispace/scenes/three/effect'
import { shade, backdrop } from '@uispace/scenes/three/shade'

const N = 18

const BG = /* glsl */ `
varying vec2 vUv;
void main() {
  vec2 p = centred(vUv);
  gl_FragColor = vec4(mix(uBg * 0.6, mix(uBg, uColor0, 0.3), smoothstep(1.0, 0.0, length(p))), 1.0);
}`

export function createPendulumWave(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'pendulum-wave',
    (ctx) => {
      backdrop(ctx, BG)
      const frame = new Group()
      ctx.scene.add(frame)
      const metal = shade(ctx, { color: 'vec3(0.75)', spec: 1.2 })
      const bar = new Mesh(new BoxGeometry(N * 0.42 + 0.8, 0.12, 0.12), metal)
      bar.position.y = 2.2
      frame.add(bar)
      const balls = new InstancedMesh(new SphereGeometry(0.17, 24, 16), shade(ctx, { color: 'ramp(clamp(vWorld.x * 0.13 + 0.5, 0.0, 1.0))', spec: 1.0 }), N)
      const strings = new InstancedMesh(new CylinderGeometry(0.008, 0.008, 1, 4), shade(ctx, { color: 'vec3(0.8)', spec: 0 }), N)
      balls.frustumCulled = strings.frustumCulled = false
      frame.add(balls, strings)
      // Lengths chosen so pendulum i swings 20 + i times in the cycle (classic pendulum wave).
      const cycle = 40
      const lengths = Array.from({ length: N }, (_, i) => 9.81 * (cycle / (2 * Math.PI * (20 + i))) ** 2)
      const scale = 3.6 / Math.max(...lengths)
      const dummy = new Object3D()
      let start = 0
      let amp = 0.5
      return {
        update(dt, t) {
          const u = ctx.uniforms
          const time = t - start
          for (let i = 0; i < N; i++) {
            const L = lengths[i] * scale
            const omega = (2 * Math.PI * (20 + i)) / cycle
            const a = amp * Math.cos(omega * time)
            const x = (i - (N - 1) / 2) * 0.42
            const bx = Math.sin(a) * L
            const by = 2.2 - Math.cos(a) * L
            dummy.position.set(x, by, bx)
            dummy.rotation.set(0, 0, 0)
            dummy.scale.setScalar(1)
            dummy.updateMatrix()
            balls.setMatrixAt(i, dummy.matrix)
            dummy.position.set(x, (2.2 + by) / 2, bx / 2)
            dummy.rotation.set(-a, 0, 0)
            dummy.scale.set(1, L, 1)
            dummy.updateMatrix()
            strings.setMatrixAt(i, dummy.matrix)
          }
          balls.instanceMatrix.needsUpdate = true
          strings.instanceMatrix.needsUpdate = true
          amp += (0.5 - amp) * dt * 0.02
          frame.rotation.y += (0.9 + (u.uPointer.value.x - 0.5) * 0.8 * u.uHover.value - frame.rotation.y) * (1 - Math.exp(-dt * 3))
          frame.rotation.x = (0.5 - u.uPointer.value.y) * 0.2 * u.uHover.value
        },
        press() {
          start = ctx.uniforms.uTime.value
          amp = 0.6
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1.3 ? 10 / aspect * 1.3 : 10
          ctx.camera.position.y = 0.6
          ctx.camera.lookAt(0, 0.4, 0)
        },
      }
    },
    options,
  )
}
