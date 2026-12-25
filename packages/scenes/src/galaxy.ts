// Galaxy: a spiral galaxy of glowing points, inner stars orbiting faster than outer ones.
// The pointer tilts the disc; holding down draws the arms tighter.
import { BufferGeometry, BufferAttribute, Points, AdditiveBlending } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from './three/effect'

const COUNT = 22000
const ARMS = 4

const VERTEX = /* glsl */ `
attribute vec3 aStar;   // radius, arm angle, scatter seed
attribute vec3 aOffset;
uniform float uDpr;
varying float vRadius;
varying float vSeed;
void main() {
  float r = aStar.x;
  // Differential rotation: inner stars lap the outer ones; pressing winds the arms.
  float angle = aStar.y + r * (1.4 + uPress * 1.4) - uTime * 0.6 / (0.4 + r);
  vec3 p = vec3(cos(angle) * r, 0.0, sin(angle) * r) + aOffset * (0.25 + r * 0.25);
  vRadius = r / 2.4;
  vSeed = aStar.z;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = (1.0 + aStar.z * 2.2) * uDpr * (4.5 / -view.z);
  gl_Position = projectionMatrix * view;
}`

const FRAGMENT = /* glsl */ `
varying float vRadius;
varying float vSeed;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = pow(smoothstep(0.5, 0.0, d), 1.5);
  vec3 core = mix(vec3(1.0), uColor1, 0.35);
  vec3 color = mix(core, mix(uColor0, uColor2, vSeed), smoothstep(0.0, 0.6, vRadius));
  gl_FragColor = vec4(color * a, a * 0.8);
}`

export function createGalaxy(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'galaxy',
    (ctx) => {
      const star = new Float32Array(COUNT * 3)
      const offset = new Float32Array(COUNT * 3)
      for (let i = 0; i < COUNT; i++) {
        const r = Math.pow(Math.random(), 1.6) * 2.4
        star.set([r, ((i % ARMS) / ARMS) * Math.PI * 2, Math.random()], i * 3)
        const scatter = () => Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? -1 : 1)
        offset.set([scatter(), scatter() * 0.35, scatter()], i * 3)
      }
      const geometry = new BufferGeometry()
      geometry.setAttribute('position', new BufferAttribute(new Float32Array(COUNT * 3), 3))
      geometry.setAttribute('aStar', new BufferAttribute(star, 3))
      geometry.setAttribute('aOffset', new BufferAttribute(offset, 3))
      const dpr = { value: 1 }
      const galaxy = new Points(geometry, material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, { uDpr: dpr }, { blending: AdditiveBlending, depthWrite: false }))
      galaxy.frustumCulled = false
      ctx.scene.add(galaxy)
      return {
        update() {
          // Seen from further off (a narrow box), the points keep most of their size or they'd vanish.
          dpr.value = Math.min(devicePixelRatio || 1, 2) * Math.max(1, ctx.camera.position.z / 5) ** 0.7
          const u = ctx.uniforms
          galaxy.rotation.x = 0.55 - (u.uPointer.value.y - 0.5) * 0.9
          galaxy.rotation.z = (u.uPointer.value.x - 0.5) * 0.5
        },
        resize(aspect) {
          ctx.camera.position.z = 5 / Math.min(1, Math.max(aspect, 0.65))
        },
      }
    },
    options,
  )
}
