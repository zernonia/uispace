// Ringed planet: a banded gas giant with a wide ring of dust and ice casting its shadow,
// among faint stars. The pointer tilts the view; holding down spins the rings faster.
import { Mesh, SphereGeometry, RingGeometry, Group, DoubleSide, BufferGeometry, BufferAttribute, Points, AdditiveBlending } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'

const PLANET = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
varying vec2 vUv;
void main() {
  vec3 n = normalize(vNormal);
  float lat = vUv.y;
  float bands = lat * 14.0 + fbm(vec3(vUv.x * 6.0, lat * 18.0, uTime * 0.03)) * 1.4;
  vec3 c = loopRamp(bands * 0.12 + 0.1) * (0.75 + 0.25 * sin(bands * 3.0));
  c = mix(c, vec3(1.0), 0.12);
  vec3 sun = normalize(vec3(-0.7, 0.3, 0.6));
  float lit = smoothstep(-0.15, 0.6, dot(n, sun));
  float rim = pow(1.0 - max(dot(n, vView), 0.0), 3.0);
  gl_FragColor = vec4(c * (0.06 + lit) + rim * uColor2 * 0.4, 1.0);
}`

const RING_VERTEX = /* glsl */ `
varying vec2 vPos;
void main() {
  vPos = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`

const RING = /* glsl */ `
uniform float uSpin;
varying vec2 vPos;
void main() {
  float r = length(vPos);
  float a = atan(vPos.y, vPos.x);
  float t = (r - 1.45) / 1.25;
  float dust = 0.5 + 0.5 * sin(t * 90.0 + fbm(vec3(t * 8.0, 0.0, 0.0)) * 6.0);
  dust *= smoothstep(0.0, 0.08, t) * smoothstep(1.0, 0.85, t) * (1.0 - smoothstep(0.42, 0.46, t) * smoothstep(0.5, 0.46, t));
  float grain = snoise(vec3(cos(a - uSpin / r) * r * 20.0, sin(a - uSpin / r) * r * 20.0, 0.0)) * 0.25 + 0.75;
  // The planet's shadow falls across the far side of the ring.
  float shadow = smoothstep(0.95, 1.05, length(vPos - vec2(0.7, -0.3) * clamp(dot(normalize(vPos), vec2(0.7, -0.3)), 0.0, 1.0) * r)) ;
  vec3 c = mix(uColor1, vec3(1.0, 0.95, 0.85), 0.45) * grain;
  float alpha = dust * 0.85 * mix(0.35, 1.0, shadow);
  gl_FragColor = vec4(c * alpha, alpha);
}`

const STAR_VERTEX = /* glsl */ `
attribute float aSize;
void main() {
  vec4 view = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize;
  gl_Position = projectionMatrix * view;
}`
const STAR = /* glsl */ `
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d) * (0.6 + 0.4 * sin(uTime + gl_FragCoord.x));
  gl_FragColor = vec4(vec3(a), a);
}`

export function createRingedPlanet(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'ringed-planet',
    (ctx) => {
      const n = 500
      const stars = new BufferGeometry()
      stars.setAttribute('position', new BufferAttribute(new Float32Array(n * 3).map((_, i) => (i % 3 === 2 ? -12 - Math.random() * 10 : (Math.random() - 0.5) * 40)), 3))
      stars.setAttribute('aSize', new BufferAttribute(new Float32Array(n).map(() => 1 + Math.random() * 2.5), 1))
      ctx.scene.add(new Points(stars, material(ctx, { vertex: STAR_VERTEX, fragment: STAR }, {}, { blending: AdditiveBlending, depthWrite: false })))
      const rig = new Group()
      ctx.scene.add(rig)
      const planet = new Mesh(new SphereGeometry(1, 96, 64), material(ctx, { fragment: PLANET }, {}, { transparent: false }))
      rig.add(planet)
      const spin = { value: 0 }
      const ring = new Mesh(new RingGeometry(1.45, 2.7, 160, 1), material(ctx, { vertex: RING_VERTEX, fragment: RING }, { uSpin: spin }, { side: DoubleSide, blending: AdditiveBlending, depthWrite: false }))
      ring.rotation.x = -Math.PI / 2
      rig.add(ring)
      rig.rotation.set(0.42, 0, -0.25)
      let speed = 0.2
      return {
        update(dt, t) {
          const u = ctx.uniforms
          planet.rotation.y = t * 0.08
          speed += (0.2 + u.uPress.value * 2 - speed) * (1 - Math.exp(-dt * 3))
          spin.value += dt * speed
          rig.rotation.x += (0.42 + (0.5 - u.uPointer.value.y) * 0.5 * u.uHover.value - rig.rotation.x) * (1 - Math.exp(-dt * 4))
          rig.rotation.z += (-0.25 + (u.uPointer.value.x - 0.5) * 0.5 * u.uHover.value - rig.rotation.z) * (1 - Math.exp(-dt * 4))
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1.3 ? 7.4 / aspect : 6.2
        },
      }
    },
    options,
  )
}
