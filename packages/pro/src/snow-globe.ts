// Snow globe: a glass globe with a little winter scene inside and snow drifting down. Click to
// shake it: the snow whirls up and slowly settles again. The pointer turns the globe.
import { Mesh, SphereGeometry, ConeGeometry, CylinderGeometry, Group, BufferGeometry, BufferAttribute, Points, AdditiveBlending, BackSide } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'

const FLAKES = 900

const GLASS = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
void main() {
  vec3 n = normalize(vNormal);
  float fres = pow(1.0 - max(dot(n, vView), 0.0), 3.0);
  float spec = pow(max(dot(reflect(-normalize(vec3(-0.5, 0.7, 0.6)), n), vView), 0.0), 50.0);
  vec3 c = mix(uColor0, vec3(1.0), 0.5) * fres * 0.7 + spec;
  gl_FragColor = vec4(c, fres * 0.55 + spec);
}`

const INSIDE = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
void main() {
  vec3 n = normalize(vNormal);
  vec3 c = mix(mix(uBg, uColor0, 0.5), mix(uColor1, vec3(1.0), 0.3), smoothstep(-0.6, 0.8, n.y));
  gl_FragColor = vec4(c * 0.55, 1.0);
}`

const SOLID = /* glsl */ `
varying vec3 vNormal;
void main() {
  float l = max(dot(normalize(vNormal), normalize(vec3(-0.4, 0.8, 0.5))), 0.0);
  gl_FragColor = vec4(uTint * (0.35 + l * 0.8), 1.0);
}`

const FLAKE_VERTEX = /* glsl */ `
attribute vec4 aSeed;
uniform float uStir;
uniform float uDpr;
varying float vA;
void main() {
  // Each flake falls through the globe; stirring lifts and swirls it.
  float fall = fract(aSeed.y - uTime * (0.03 + aSeed.w * 0.04) * (1.0 - uStir * 0.7));
  float a = aSeed.x * 6.2831 + uStir * uTime * 3.0 * (0.5 + aSeed.z);
  float r = sqrt(aSeed.z) * 1.2;
  vec3 p = vec3(cos(a) * r, fall * 2.3 - 1.05 + sin(uTime * 2.0 + aSeed.x * 9.0) * uStir * 0.4, sin(a) * r);
  p *= min(1.0, 1.2 / max(length(p), 0.001));
  vA = 0.6 + aSeed.w * 0.4;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = (2.0 + aSeed.w * 3.0) * uDpr * (5.0 / -view.z);
  gl_Position = projectionMatrix * view;
}`
const FLAKE = /* glsl */ `
varying float vA;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.1, d) * vA;
  gl_FragColor = vec4(vec3(a), a);
}`

export function createSnowGlobe(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'snow-globe',
    (ctx) => {
      const rig = new Group()
      ctx.scene.add(rig)
      rig.add(new Mesh(new SphereGeometry(1.3, 48, 32), material(ctx, { fragment: INSIDE }, {}, { side: BackSide, transparent: false })))
      // A tiny pine forest on a snowy mound.
      const solid = (tint: string) => material(ctx, { fragment: `#define uTint vec3(${tint})\n${SOLID}` }, {}, { transparent: false })
      const mound = new Mesh(new SphereGeometry(1.0, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2.4), solid('0.95, 0.97, 1.0'))
      mound.position.y = -1.15
      rig.add(mound)
      const trees: [number, number, number][] = [[0, -0.15, 0], [-0.42, -0.38, 0.2], [0.45, -0.4, -0.1], [0.15, -0.45, 0.48]]
      for (const [x, y, z] of trees) {
        const tree = new Mesh(new ConeGeometry(0.22, 0.75, 7), solid('0.1, 0.45, 0.32'))
        tree.position.set(x, y, z)
        rig.add(tree)
      }
      const base = new Mesh(new CylinderGeometry(1.05, 1.25, 0.45, 48), solid('0.35, 0.22, 0.15'))
      base.position.y = -1.35
      ctx.scene.add(base)
      const stir = { value: 0 }
      const dpr = { value: 1 }
      const geometry = new BufferGeometry()
      geometry.setAttribute('position', new BufferAttribute(new Float32Array(FLAKES * 3), 3))
      geometry.setAttribute('aSeed', new BufferAttribute(new Float32Array(FLAKES * 4).map(() => Math.random()), 4))
      const flakes = new Points(geometry, material(ctx, { vertex: FLAKE_VERTEX, fragment: FLAKE }, { uStir: stir, uDpr: dpr }, { blending: AdditiveBlending, depthWrite: false }))
      flakes.frustumCulled = false
      rig.add(flakes)
      rig.add(new Mesh(new SphereGeometry(1.32, 48, 32), material(ctx, { fragment: GLASS }, {}, { depthWrite: false })))
      let shake = 0
      return {
        update(dt, t) {
          const u = ctx.uniforms
          dpr.value = Math.min(devicePixelRatio || 1, 2)
          shake *= Math.exp(-dt * 0.8)
          stir.value = Math.min(1, shake + u.uPress.value * 0.6)
          rig.rotation.y = t * 0.1 + (u.uPointer.value.x - 0.5) * 0.8 * u.uHover.value
          rig.position.x = Math.sin(t * 40) * shake * 0.04
          base.position.x = rig.position.x
        },
        press() {
          shake = 1
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1 ? 5.4 / aspect : 5.4
          ctx.camera.position.y = 0.4
          ctx.camera.lookAt(0, -0.2, 0)
        },
      }
    },
    options,
  )
}
