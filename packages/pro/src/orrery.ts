// Orrery: a brass clockwork model of a solar system, planets on arms turning around a glowing
// sun at their own speeds, with thin orbit rings. The pointer tilts the model; a click winds
// it up and the planets race round before slowing back.
import { Mesh, SphereGeometry, TorusGeometry, CylinderGeometry, Group, BufferGeometry, BufferAttribute, Points, AdditiveBlending } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'
import { shade, backdrop } from '@uiverse/scenes/three/shade'

const PLANETS = [
  { r: 1.3, size: 0.12, speed: 1.6, tint: 'uColor2' },
  { r: 1.9, size: 0.18, speed: 1.1, tint: 'mix(uColor1, vec3(1.0, 0.8, 0.5), 0.4)' },
  { r: 2.6, size: 0.2, speed: 0.8, tint: 'uColor0' },
  { r: 3.4, size: 0.14, speed: 0.6, tint: 'vec3(0.9, 0.4, 0.3)' },
  { r: 4.3, size: 0.34, speed: 0.35, tint: 'mix(uColor1, uColor2, 0.5)', ring: true },
]

const SPACE = /* glsl */ `
varying vec2 vUv;
void main() {
  vec2 p = centred(vUv);
  vec3 c = mix(uBg * 0.5, mix(uBg, uColor0, 0.25), smoothstep(1.0, 0.0, length(p)));
  c += step(0.996, hash12(floor(vUv * uResolution / 2.0))) * 0.4;
  gl_FragColor = vec4(c, 1.0);
}`

const GLOW_VERTEX = /* glsl */ `
void main() { vec4 view = modelViewMatrix * vec4(position, 1.0); gl_PointSize = 420.0 / -view.z; gl_Position = projectionMatrix * view; }`
const GLOW = /* glsl */ `
void main() { float d = length(gl_PointCoord - 0.5); float a = exp(-d * d * 16.0) * 0.5; gl_FragColor = vec4(mix(vec3(1.0, 0.8, 0.4), uColor1, 0.3) * a, a); }`

export function createOrrery(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'orrery',
    (ctx) => {
      backdrop(ctx, SPACE)
      const model = new Group()
      ctx.scene.add(model)
      const brass = shade(ctx, { color: 'vec3(0.78, 0.6, 0.3)', spec: 1.3 })
      const sun = new Mesh(new SphereGeometry(0.55, 48, 32), shade(ctx, { color: 'vec3(1.0, 0.75, 0.3)', emit: 'mix(vec3(1.0, 0.7, 0.25), uColor1, 0.2) * (0.8 + 0.2 * snoise(vLocal * 6.0 + uTime * 0.5))' }))
      model.add(sun)
      const halo = new BufferGeometry()
      halo.setAttribute('position', new BufferAttribute(new Float32Array(3), 3))
      model.add(new Points(halo, material(ctx, { vertex: GLOW_VERTEX, fragment: GLOW }, {}, { blending: AdditiveBlending, depthWrite: false })))
      const stand = new Mesh(new CylinderGeometry(0.06, 0.06, 2.2, 12), brass)
      stand.position.y = -1.1
      const foot = new Mesh(new CylinderGeometry(1.2, 1.4, 0.18, 48), brass)
      foot.position.y = -2.2
      model.add(stand, foot)
      const arms = PLANETS.map((p) => {
        const arm = new Group()
        const rod = new Mesh(new CylinderGeometry(0.02, 0.02, p.r, 8), brass)
        rod.rotation.z = Math.PI / 2
        rod.position.set(p.r / 2, -0.25, 0)
        const post = new Mesh(new CylinderGeometry(0.02, 0.02, 0.25, 8), brass)
        post.position.set(p.r, -0.125, 0)
        const planet = new Mesh(new SphereGeometry(p.size, 32, 20), shade(ctx, { color: `${p.tint} * (0.8 + 0.2 * sin(vLocal.y * 30.0))`, spec: 0.3 }))
        planet.position.set(p.r, 0, 0)
        arm.add(rod, post, planet)
        if (p.ring) {
          const ring = new Mesh(new TorusGeometry(p.size * 1.7, 0.02, 8, 48), brass)
          ring.position.set(p.r, 0, 0)
          ring.rotation.x = Math.PI / 2.3
          arm.add(ring)
        }
        const orbit = new Mesh(new TorusGeometry(p.r, 0.006, 6, 160), shade(ctx, { color: 'vec3(0.78, 0.6, 0.3) * 0.6', spec: 0.2 }))
        orbit.rotation.x = Math.PI / 2
        model.add(arm, orbit)
        return { arm, angle: Math.random() * Math.PI * 2, speed: p.speed }
      })
      ctx.camera.position.set(0, 4, 9)
      ctx.camera.lookAt(0, -0.3, 0)
      let wind = 1
      return {
        update(dt) {
          const u = ctx.uniforms
          wind += (1 + u.uPress.value * 2 - wind) * (1 - Math.exp(-dt * 0.8))
          for (const a of arms) {
            a.angle += a.speed * dt * 0.6 * wind
            a.arm.rotation.y = a.angle
          }
          model.rotation.x += ((0.5 - u.uPointer.value.y) * 0.5 * u.uHover.value - model.rotation.x) * (1 - Math.exp(-dt * 3))
          model.rotation.z += ((u.uPointer.value.x - 0.5) * -0.3 * u.uHover.value - model.rotation.z) * (1 - Math.exp(-dt * 3))
        },
        press() {
          wind = 6
        },
        resize(aspect) {
          ctx.camera.position.setLength(aspect < 1.3 ? 11 / aspect : 10)
          ctx.camera.lookAt(0, -0.3, 0)
        },
      }
    },
    options,
  )
}
