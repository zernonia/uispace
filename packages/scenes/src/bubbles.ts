// Bubbles: soap bubbles rising and swaying, their thin films swirling with colour. Click a
// bubble to pop it.
import { InstancedMesh, SphereGeometry, Object3D, InstancedBufferAttribute, Vector3 } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from './three/effect'

const COUNT = 26

const VERTEX = /* glsl */ `
attribute float aSeed;
varying vec3 vNormal;
varying vec3 vView;
varying float vSeed;
void main() {
  vSeed = aSeed;
  vec4 world = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * mat3(instanceMatrix) * normal);
  vView = normalize(-world.xyz);
  gl_Position = projectionMatrix * world;
}`

const FRAGMENT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
varying float vSeed;
void main() {
  vec3 n = normalize(vNormal);
  float facing = abs(dot(n, vView));
  // Film thickness swirls over the surface; interference picks the colour.
  float film = snoise(n * 2.0 + vec3(0.0, uTime * 0.3, vSeed * 10.0)) * 0.5 + (1.0 - facing) * 1.4 + vSeed;
  vec3 rainbow = 0.5 + 0.5 * cos(TAU * (film + vec3(0.0, 0.33, 0.67)));
  vec3 color = mix(loopRamp(film * 0.5), rainbow, 0.45);
  float rim = pow(1.0 - facing, 2.2);
  vec3 light = normalize(vec3(-0.5, 0.7, 0.6));
  float spec = pow(max(dot(reflect(-light, n), vView), 0.0), 60.0);
  float a = 0.06 + rim * 0.75 + spec;
  gl_FragColor = vec4(color * (0.25 + rim) + spec, a);
}`

interface Bubble { x: number; y: number; z: number; r: number; speed: number; phase: number; pop: number }

export function createBubbles(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'bubbles',
    (ctx) => {
      const seeds = new Float32Array(COUNT).map(() => Math.random())
      const sphere = new SphereGeometry(1, 40, 28)
      sphere.setAttribute('aSeed', new InstancedBufferAttribute(seeds, 1))
      const mesh = new InstancedMesh(sphere, material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, {}, { depthWrite: false }), COUNT)
      mesh.frustumCulled = false
      ctx.scene.add(mesh)
      const dummy = new Object3D()
      const spawn = (b: Bubble, anywhere: boolean) => {
        const h = Math.tan((ctx.camera.fov * Math.PI) / 360) * ctx.camera.position.z
        b.r = 0.12 + Math.random() * 0.32
        b.x = (Math.random() - 0.5) * 2 * h * ctx.aspect
        b.y = anywhere ? (Math.random() - 0.5) * 2 * h : -h - b.r
        b.z = (Math.random() - 0.5) * 1.5
        b.speed = 0.25 + Math.random() * 0.35
        b.phase = Math.random() * 10
        b.pop = 0
      }
      const list: Bubble[] = Array.from({ length: COUNT }, () => {
        const b = { x: 0, y: 0, z: 0, r: 0, speed: 0, phase: 0, pop: 0 }
        spawn(b, true)
        return b
      })
      const at = new Vector3()
      return {
        update(dt, t) {
          const h = Math.tan((ctx.camera.fov * Math.PI) / 360) * ctx.camera.position.z
          list.forEach((b, i) => {
            if (ctx.uniforms.uTime.value !== 0) b.y += b.speed * dt
            if (b.pop > 0) {
              b.pop += dt * 6
              if (b.pop > 1) spawn(b, false)
            }
            if (b.y > h + b.r) spawn(b, false)
            const sway = Math.sin(t * 0.8 + b.phase) * 0.25
            const scale = b.r * (b.pop > 0 ? 1 + b.pop * 0.6 : 1) * (1 + Math.sin(t * 3 + b.phase) * 0.02)
            dummy.position.set(b.x + sway, b.y, b.z)
            // A popping bubble swells and vanishes.
            dummy.scale.setScalar(Math.max(0.0001, scale * (b.pop > 0 ? 1 - b.pop : 1)))
            dummy.updateMatrix()
            mesh.setMatrixAt(i, dummy.matrix)
          })
          mesh.instanceMatrix.needsUpdate = true
        },
        press() {
          const h = Math.tan((ctx.camera.fov * Math.PI) / 360) * ctx.camera.position.z
          at.set((ctx.pointer.tx - 0.5) * 2 * h * ctx.aspect, (ctx.pointer.ty - 0.5) * 2 * h, 0)
          let best: Bubble | undefined
          let bestD = Infinity
          for (const b of list) {
            const d = Math.hypot(b.x - at.x, b.y - at.y) - b.r
            if (b.pop === 0 && d < bestD) {
              bestD = d
              best = b
            }
          }
          if (best && bestD < 0.4) best.pop = 0.0001
        },
      }
    },
    options,
  )
}
