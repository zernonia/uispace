// Hourglass: sand pouring in a thin stream from the top bulb to the bottom, the top emptying
// as a pile grows below. A click flips the glass over with a spin, and the sand runs again.
import { Mesh, LatheGeometry, Vector2, Group, CylinderGeometry, BufferGeometry, BufferAttribute, Points } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'
import { shade, backdrop } from '@uiverse/scenes/three/shade'

const GRAINS = 2600

const BG = /* glsl */ `
varying vec2 vUv;
void main() {
  vec2 p = centred(vUv);
  vec3 c = mix(uBg * 0.7, mix(uBg, uColor0, 0.3), smoothstep(0.8, 0.0, length(p)));
  gl_FragColor = vec4(c, 1.0);
}`

// Grains: each is either in the top bulb (falling level), in the stream, or in the bottom pile.
const GRAIN_VERTEX = /* glsl */ `
attribute vec3 aSeed;
uniform float uFill;
uniform float uDpr;
varying float vShade;
float bulb(float y) { return 0.08 + pow(abs(y) / 1.35, 0.7) * 0.9; }
void main() {
  float k = aSeed.x;
  vec3 p;
  float r = sqrt(aSeed.y);
  float a = aSeed.z * 6.2831;
  if (k > uFill) {
    // Still in the top: fills from the neck up to a level that drops as uFill grows.
    float top = 0.12 + (1.0 - uFill) * 1.1;
    float y = 0.1 + (k - uFill) / max(1.0 - uFill, 0.001) * (top - 0.1);
    float w = bulb(y) * 0.92;
    p = vec3(cos(a) * r * w, y, sin(a) * r * w);
    // The surface dips into a funnel over the neck.
    p.y -= (1.0 - r) * 0.12 * step(y, top - 0.05);
  } else if (k > uFill - 0.02) {
    // The stream through the neck.
    float f = (uFill - k) / 0.02;
    p = vec3(cos(a) * 0.015, -f * 1.2 + 0.05 - fract(uTime * 2.0 + aSeed.y) * 0.1, sin(a) * 0.015);
  } else {
    // The pile at the bottom: a cone whose height grows with uFill.
    float h = (k / max(uFill, 0.001));
    float y = -1.32 + h * uFill * 1.0;
    float cone = (1.0 - h) * bulb(y) * 0.95;
    p = vec3(cos(a) * r * cone, y + (1.0 - r) * 0.15 * uFill, sin(a) * r * cone);
  }
  vShade = 0.75 + aSeed.y * 0.25;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = 2.6 * uDpr * (6.0 / -view.z);
  gl_Position = projectionMatrix * view;
}`
const GRAIN = /* glsl */ `
varying float vShade;
void main() {
  if (length(gl_PointCoord - 0.5) > 0.5) discard;
  gl_FragColor = vec4(mix(vec3(0.95, 0.8, 0.55), uColor1, 0.25) * vShade, 1.0);
}`

export function createHourglass(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'hourglass',
    (ctx) => {
      backdrop(ctx, BG)
      const rig = new Group()
      ctx.scene.add(rig)
      const profile: Vector2[] = []
      for (let i = 0; i <= 40; i++) {
        const y = -1.4 + (i / 40) * 2.8
        profile.push(new Vector2(0.09 + Math.pow(Math.abs(y) / 1.35, 0.7) * 0.92, y))
      }
      const glass = new Mesh(new LatheGeometry(profile, 64), shade(ctx, { color: 'mix(uColor0, vec3(1.0), 0.6) * 0.15', alpha: 0.35, spec: 1.2, double: true }))
      const fill = { value: 0 }
      const dpr = { value: 1 }
      const geometry = new BufferGeometry()
      geometry.setAttribute('position', new BufferAttribute(new Float32Array(GRAINS * 3), 3))
      geometry.setAttribute('aSeed', new BufferAttribute(new Float32Array(GRAINS * 3).map(() => Math.random()), 3))
      const sand = new Points(geometry, material(ctx, { vertex: GRAIN_VERTEX, fragment: GRAIN }, { uFill: fill, uDpr: dpr }, { transparent: false }))
      sand.frustumCulled = false
      const wood = shade(ctx, { color: 'mix(vec3(0.4, 0.24, 0.14), vec3(0.55, 0.34, 0.2), sin(vWorld.x * 20.0) * 0.5 + 0.5)', spec: 0.3 })
      const caps = [1.5, -1.5].map((y) => {
        const cap = new Mesh(new CylinderGeometry(1.15, 1.15, 0.2, 40), wood)
        cap.position.y = y
        return cap
      })
      const posts = [0, 1, 2].map((i) => {
        const post = new Mesh(new CylinderGeometry(0.05, 0.05, 3, 10), wood)
        post.position.set(Math.cos((i / 3) * Math.PI * 2) * 1.0, 0, Math.sin((i / 3) * Math.PI * 2) * 1.0)
        return post
      })
      rig.add(sand, glass, ...caps, ...posts)
      let flip = 0
      let spin = 0
      return {
        update(dt, t) {
          const u = ctx.uniforms
          dpr.value = Math.min(devicePixelRatio || 1, 2)
          if (flip <= 0) fill.value = Math.min(1, fill.value + dt * 0.06)
          else {
            flip = Math.max(0, flip - dt * 1.6)
            const e = 1 - flip
            spin = (1 - (1 - e) ** 3) * Math.PI
            rig.rotation.z = spin
            if (flip === 0) {
              rig.rotation.z = 0
              fill.value = 1 - fill.value
            }
          }
          rig.rotation.y = t * 0.2 + (u.uPointer.value.x - 0.5) * 0.8 * u.uHover.value
          rig.rotation.x = (0.5 - u.uPointer.value.y) * 0.4 * u.uHover.value
        },
        press() {
          if (flip <= 0) flip = 1
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1 ? 6.5 / aspect : 6.5
        },
      }
    },
    options,
  )
}
