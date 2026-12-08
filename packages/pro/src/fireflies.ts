// Fireflies: a few hundred soft lights drifting through the dark, blinking in their own
// rhythm. They gather around the pointer; holding down makes them all flare at once.
import { BufferGeometry, BufferAttribute, Points, AdditiveBlending, Vector3 } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from './three/effect'

const COUNT = 420

const VERTEX = /* glsl */ `
attribute vec4 aSeed;
uniform vec3 uCursor;
uniform float uDpr;
varying float vBlink;
varying float vHue;
void main() {
  vec3 home = (aSeed.xyz - 0.5) * vec3(7.0, 4.0, 3.0);
  float t = uTime * (0.08 + aSeed.w * 0.06);
  vec3 p = home + vec3(snoise(vec3(aSeed.xy * 9.0, t)), snoise(vec3(aSeed.yz * 9.0, t)), snoise(vec3(aSeed.zx * 9.0, t))) * 0.9;
  // Gather into a loose swarm around the pointer, each orbiting its own way.
  float orbit = uTime * (0.6 + aSeed.w) + aSeed.x * 6.28;
  vec3 swarm = uCursor + vec3(cos(orbit), sin(orbit * 1.3), sin(orbit)) * (0.35 + aSeed.y * 0.7);
  p = mix(p, swarm, uHover * smoothstep(0.0, 1.0, 1.0 - aSeed.z * 0.55));
  float blink = pow(0.5 + 0.5 * sin(uTime * (0.8 + aSeed.w * 1.6) + aSeed.x * 40.0), 6.0);
  vBlink = max(blink, uPress) * 0.9 + 0.1;
  vHue = aSeed.w;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = (10.0 + aSeed.y * 14.0) * uDpr * (5.0 / -view.z) * (0.6 + vBlink * 0.6);
  gl_Position = projectionMatrix * view;
}`

const FRAGMENT = /* glsl */ `
varying float vBlink;
varying float vHue;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float core = exp(-d * d * 90.0);
  float halo = exp(-d * d * 14.0) * 0.45;
  vec3 color = mix(mix(uColor1, vec3(1.0), 0.35), uColor2, vHue * 0.6);
  float a = (core + halo) * vBlink;
  gl_FragColor = vec4(color * a, a);
}`

export function createFireflies(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'fireflies',
    (ctx) => {
      const seeds = new Float32Array(COUNT * 4).map(() => Math.random())
      const geometry = new BufferGeometry()
      geometry.setAttribute('position', new BufferAttribute(new Float32Array(COUNT * 3), 3))
      geometry.setAttribute('aSeed', new BufferAttribute(seeds, 4))
      const cursor = { value: new Vector3() }
      const dpr = { value: 1 }
      const flies = new Points(geometry, material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, { uCursor: cursor, uDpr: dpr }, { blending: AdditiveBlending, depthWrite: false }))
      flies.frustumCulled = false
      ctx.scene.add(flies)
      return {
        update() {
          dpr.value = Math.min(devicePixelRatio || 1, 2)
          const u = ctx.uniforms
          const h = Math.tan((ctx.camera.fov * Math.PI) / 360) * ctx.camera.position.z
          cursor.value.set((u.uPointer.value.x - 0.5) * 2 * h * ctx.aspect, (u.uPointer.value.y - 0.5) * 2 * h, 0)
        },
      }
    },
    options,
  )
}
