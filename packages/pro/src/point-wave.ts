// Point wave: a field of glowing points rolling like a sea seen from the side. Moving over it
// lifts a swell under the pointer; each click drops a ring that spreads across the field.
import { BufferGeometry, BufferAttribute, Points, AdditiveBlending, Vector3, Vector4, Raycaster, Plane, Vector2 } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const W = 160
const D = 90
const RINGS = 4

const VERTEX = /* glsl */ `
uniform vec3 uCursor;
uniform vec4 uRings[${RINGS}];
uniform float uDpr;
varying float vH;
varying float vFar;
void main() {
  vec3 p = position;
  float t = uTime * 0.7;
  float h = sin(p.x * 0.6 + t) * 0.25 + sin(p.z * 0.8 - t * 1.3) * 0.2 + snoise(vec3(p.xz * 0.15, t * 0.3)) * 0.45;
  float d = length(p.xz - uCursor.xz);
  h += exp(-d * d * 0.12) * 1.3 * uHover;
  for (int i = 0; i < ${RINGS}; i++) {
    float age = uTime - uRings[i].w;
    float r = length(p.xz - uRings[i].xz) - age * 6.0;
    h += exp(-r * r * 1.5) * exp(-age * 0.9) * 1.4 * step(0.0, age);
  }
  p.y += h;
  vH = h;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  vFar = smoothstep(8.0, 32.0, -view.z);
  gl_PointSize = 3.2 * uDpr * (10.0 / -view.z);
  gl_Position = projectionMatrix * view;
}`

const FRAGMENT = /* glsl */ `
varying float vH;
varying float vFar;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.1, d) * (1.0 - vFar * 0.85);
  vec3 c = ramp(clamp(vH * 0.45 + 0.45, 0.0, 1.0)) * (1.0 + max(vH, 0.0) * 0.6);
  gl_FragColor = vec4(c * a, a);
}`

export function createPointWave(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'point-wave',
    (ctx) => {
      const pos = new Float32Array(W * D * 3)
      let k = 0
      for (let i = 0; i < W; i++) for (let j = 0; j < D; j++) pos.set([(i - W / 2) * 0.3, 0, -j * 0.3 + 4], (k++) * 3)
      const geometry = new BufferGeometry()
      geometry.setAttribute('position', new BufferAttribute(pos, 3))
      const cursor = { value: new Vector3(99, 0, 99) }
      const rings = { value: Array.from({ length: RINGS }, () => new Vector4(0, 0, 0, -99)) }
      const dpr = { value: 1 }
      const field = new Points(geometry, material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, { uCursor: cursor, uRings: rings, uDpr: dpr }, { blending: AdditiveBlending, depthWrite: false }))
      field.frustumCulled = false
      ctx.scene.add(field)
      ctx.camera.position.set(0, 3.5, 7)
      ctx.camera.lookAt(0, 0, -6)
      ctx.camera.far = 60
      ctx.camera.updateProjectionMatrix()
      const ray = new Raycaster()
      const sea = new Plane(new Vector3(0, 1, 0), 0)
      const hit = new Vector3()
      const ndc = new Vector2()
      let next = 0
      return {
        update() {
          dpr.value = Math.min(devicePixelRatio || 1, 2)
          ndc.set(ctx.pointer.tx * 2 - 1, ctx.pointer.ty * 2 - 1)
          ray.setFromCamera(ndc, ctx.camera)
          if (ray.ray.intersectPlane(sea, hit)) cursor.value.lerp(hit, 0.25)
        },
        press() {
          rings.value[next++ % RINGS].set(cursor.value.x, 0, cursor.value.z, ctx.uniforms.uTime.value)
        },
      }
    },
    options,
  )
}
