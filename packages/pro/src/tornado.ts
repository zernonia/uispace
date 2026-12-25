// Tornado: thousands of specks spiralling up a twisting funnel. The funnel's foot follows the
// pointer across the ground; holding down spins it up into a storm.
import { BufferGeometry, BufferAttribute, Points, AdditiveBlending, Mesh, PlaneGeometry } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const COUNT = 9000

const VERTEX = /* glsl */ `
attribute vec4 aSeed;
uniform float uBase;
uniform float uSpin;
uniform float uDpr;
varying float vH;
varying float vA;
void main() {
  float h = fract(aSeed.x + uTime * (0.05 + aSeed.w * 0.05));
  float y = h * 4.6 - 2.2;
  // Narrow at the foot, wide at the top; the foot sways toward the pointer.
  float radius = 0.08 + pow(h, 1.6) * 1.7 + aSeed.y * (0.15 + h * 0.4);
  float angle = aSeed.z * 6.2831 + uSpin * (2.5 - h * 1.4) + h * 8.0;
  float bend = (1.0 - h) * (1.0 - h);
  vec3 p = vec3(cos(angle) * radius + uBase * bend + snoise(vec3(h * 3.0, uTime * 0.3, 0.0)) * 0.25, y, sin(angle) * radius * 0.7);
  vH = h;
  vA = smoothstep(0.0, 0.05, h) * smoothstep(1.0, 0.85, h);
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = (1.5 + aSeed.y * 2.5) * uDpr * (6.0 / -view.z);
  gl_Position = projectionMatrix * view;
}`

const FRAGMENT = /* glsl */ `
varying float vH;
varying float vA;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d) * vA * 0.7;
  vec3 c = ramp(vH);
  gl_FragColor = vec4(c * a, a);
}`

const GROUND = /* glsl */ `
varying vec2 vUv;
uniform float uBase;
void main() {
  vec2 p = centred(vUv);
  float dust = exp(-pow(length((p - vec2(uBase * 0.14, -0.4)) * vec2(1.0, 4.0)), 2.0) * 4.0);
  float swirl = fbm(vec3(p * 5.0, uTime * 0.5)) * 0.5 + 0.5;
  vec3 sky = mix(mix(uBg, uColor0, 0.18), uBg, vUv.y);
  gl_FragColor = vec4(sky + ramp(0.1) * dust * swirl * 0.35, 1.0);
}`

export function createTornado(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'tornado',
    (ctx) => {
      const base = { value: 0 }
      const spin = { value: 0 }
      const dpr = { value: 1 }
      // The dusty sky and ground behind, drawn first.
      const sky = new Mesh(new PlaneGeometry(2, 2), material(ctx, { vertex: `varying vec2 vUv;\nvoid main() { vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }`, fragment: GROUND }, { uBase: base }, { depthWrite: false, transparent: false }))
      sky.frustumCulled = false
      sky.renderOrder = -1
      ctx.scene.add(sky)
      const geometry = new BufferGeometry()
      geometry.setAttribute('position', new BufferAttribute(new Float32Array(COUNT * 3), 3))
      geometry.setAttribute('aSeed', new BufferAttribute(new Float32Array(COUNT * 4).map(() => Math.random()), 4))
      const funnel = new Points(geometry, material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, { uBase: base, uSpin: spin, uDpr: dpr }, { blending: AdditiveBlending, depthWrite: false }))
      funnel.frustumCulled = false
      ctx.scene.add(funnel)
      let rate = 1
      return {
        update(dt) {
          const u = ctx.uniforms
          // Seen from further off (a narrow box), the points keep most of their size or they'd vanish.
          dpr.value = Math.min(devicePixelRatio || 1, 2) * Math.max(1, ctx.camera.position.z / 6) ** 0.7
          const h = Math.tan((ctx.camera.fov * Math.PI) / 360) * ctx.camera.position.z
          const target = u.uHover.value * (u.uPointer.value.x - 0.5) * 2 * h * ctx.aspect * 0.8
          base.value += (target - base.value) * (1 - Math.exp(-dt * 2))
          rate += (1 + u.uPress.value * 3 - rate) * (1 - Math.exp(-dt * 3))
          spin.value += dt * rate * 1.5
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1 ? 6 / aspect : 6
        },
      }
    },
    options,
  )
}
