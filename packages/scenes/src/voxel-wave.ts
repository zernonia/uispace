// Voxel wave: a grid of little cubes rising and falling in a slow wave, like a field of pixels
// breathing. Cubes jump under the pointer, and a click drops a ripple that rolls outward.
import { InstancedMesh, BoxGeometry, Object3D, InstancedBufferAttribute, Raycaster, Plane, Vector2, Vector3, Vector4 } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from './three/effect'

const N = 30
const RIPPLES = 3

const VERTEX = /* glsl */ `
attribute vec2 aCell;
uniform vec3 uCursor;
uniform vec4 uRipples[${RIPPLES}];
varying vec3 vNormal;
varying float vH;
void main() {
  vec2 c = aCell;
  float h = sin(c.x * 0.35 + uTime) * 0.35 + cos(c.y * 0.3 + uTime * 0.8) * 0.35;
  float d = length(c - uCursor.xz);
  h += exp(-d * d * 0.15) * 1.8 * uHover;
  for (int i = 0; i < ${RIPPLES}; i++) {
    float age = uTime - uRipples[i].w;
    float r = length(c - uRipples[i].xz) - age * 9.0;
    h += exp(-r * r * 0.4) * exp(-age * 0.8) * 2.0 * step(0.0, age);
  }
  vH = h;
  vec3 p = position;
  p.y += h;
  vNormal = normal;
  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0);
}`

const FRAGMENT = /* glsl */ `
varying vec3 vNormal;
varying float vH;
void main() {
  vec3 n = normalize(vNormal);
  float side = n.y > 0.5 ? 1.0 : abs(n.x) > 0.5 ? 0.62 : 0.45;
  vec3 c = ramp(clamp(vH * 0.3 + 0.45, 0.0, 1.0)) * side;
  c += max(vH - 1.0, 0.0) * 0.2;
  gl_FragColor = vec4(c, 1.0);
}`

export function createVoxelWave(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'voxel-wave',
    (ctx) => {
      const box = new BoxGeometry(0.9, 0.9, 0.9)
      const cells = new Float32Array(N * N * 2)
      const cursor = { value: new Vector3(99, 0, 99) }
      const ripples = { value: Array.from({ length: RIPPLES }, () => new Vector4(0, 0, 0, -99)) }
      const field = new InstancedMesh(box, material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, { uCursor: cursor, uRipples: ripples }, { transparent: false }), N * N)
      const dummy = new Object3D()
      for (let i = 0; i < N; i++)
        for (let j = 0; j < N; j++) {
          const k = i * N + j
          const x = i - (N - 1) / 2
          const z = j - (N - 1) / 2
          cells.set([x, z], k * 2)
          dummy.position.set(x, 0, z)
          dummy.updateMatrix()
          field.setMatrixAt(k, dummy.matrix)
        }
      box.setAttribute('aCell', new InstancedBufferAttribute(cells, 2))
      field.frustumCulled = false
      ctx.scene.add(field)
      ctx.camera.position.set(20, 22, 20)
      ctx.camera.lookAt(0, 0, 0)
      ctx.camera.fov = 34
      ctx.camera.far = 120
      ctx.camera.updateProjectionMatrix()
      const ray = new Raycaster()
      const floor = new Plane(new Vector3(0, 1, 0), 0)
      const hit = new Vector3()
      const ndc = new Vector2()
      let next = 0
      return {
        update(_dt, t) {
          field.rotation.y = Math.sin(t * 0.08) * 0.2
          ndc.set(ctx.pointer.tx * 2 - 1, ctx.pointer.ty * 2 - 1)
          ray.setFromCamera(ndc, ctx.camera)
          if (ray.ray.intersectPlane(floor, hit)) {
            field.worldToLocal(hit)
            cursor.value.lerp(hit, 0.25)
          }
        },
        press() {
          ripples.value[next++ % RIPPLES].set(cursor.value.x, 0, cursor.value.z, ctx.uniforms.uTime.value)
        },
        resize(aspect) {
          ctx.camera.position.setLength(aspect < 1.2 ? 38 / aspect : 36)
        },
      }
    },
    options,
  )
}
