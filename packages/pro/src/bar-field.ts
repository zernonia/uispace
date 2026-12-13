// Bar field: a city of glowing bars rising and falling in waves, seen from above at an
// angle. Bars swell under the pointer; holding down makes the whole field jump.
import { InstancedMesh, BoxGeometry, Object3D, InstancedBufferAttribute, Raycaster, Plane, Vector2, Vector3 } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const N = 26

const VERTEX = /* glsl */ `
attribute vec2 aCell;
uniform vec3 uCursor;
varying float vTop;
varying float vHeight;
varying vec3 vNormal;
void main() {
  vec2 c = aCell;
  float t = uTime * 0.8;
  float h = 0.25 + (snoise(vec3(c * 0.12, t * 0.35)) * 0.5 + 0.5) * 0.9 + sin(length(c) * 0.5 - t * 2.0) * 0.12;
  float d = length(c - uCursor.xz);
  h += exp(-d * d * 0.08) * 1.6 * uHover;
  h += uPress * (0.5 + 0.5 * sin(length(c) * 0.7 - uTime * 8.0)) * 0.9;
  vec3 p = position;
  p.y = p.y > 0.0 ? h : 0.0;
  vTop = step(0.5, normal.y);
  vHeight = h;
  vNormal = normalize(normalMatrix * mat3(instanceMatrix) * normal);
  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0);
}`

const FRAGMENT = /* glsl */ `
varying float vTop;
varying float vHeight;
varying vec3 vNormal;
void main() {
  vec3 base = ramp(clamp(vHeight / 2.2, 0.0, 1.0));
  float side = 0.35 + 0.4 * max(dot(normalize(vNormal), normalize(vec3(-0.5, 0.4, 0.8))), 0.0);
  vec3 color = mix(base * side, base * 1.25 + 0.08, vTop);
  gl_FragColor = vec4(color, 1.0);
}`

export function createBarField(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'bar-field',
    (ctx) => {
      const box = new BoxGeometry(0.78, 1, 0.78)
      box.translate(0, 0.5, 0)
      const cells = new Float32Array(N * N * 2)
      const cursor = { value: new Vector3(99, 0, 99) }
      const bars = new InstancedMesh(box, material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, { uCursor: cursor }, { transparent: false }), N * N)
      const dummy = new Object3D()
      for (let i = 0; i < N; i++)
        for (let j = 0; j < N; j++) {
          const k = i * N + j
          const x = i - (N - 1) / 2
          const z = j - (N - 1) / 2
          cells.set([x, z], k * 2)
          dummy.position.set(x, 0, z)
          dummy.updateMatrix()
          bars.setMatrixAt(k, dummy.matrix)
        }
      box.setAttribute('aCell', new InstancedBufferAttribute(cells, 2))
      bars.frustumCulled = false
      ctx.scene.add(bars)
      ctx.camera.position.set(14, 15, 14)
      ctx.camera.lookAt(0, 0, 0)
      ctx.camera.far = 100
      ctx.camera.updateProjectionMatrix()
      const ray = new Raycaster()
      const ground = new Plane(new Vector3(0, 1, 0), 0)
      const hit = new Vector3()
      const ndc = new Vector2()
      return {
        update(_dt, t) {
          const u = ctx.uniforms
          bars.rotation.y = t * 0.05 + (u.uPointer.value.x - 0.5) * 0.15
          ndc.set(ctx.pointer.tx * 2 - 1, ctx.pointer.ty * 2 - 1)
          ray.setFromCamera(ndc, ctx.camera)
          if (ray.ray.intersectPlane(ground, hit)) {
            bars.worldToLocal(hit)
            cursor.value.lerp(hit, 0.2)
          }
        },
        resize(aspect) {
          const d = aspect < 1.2 ? 1.2 / aspect : 1
          ctx.camera.position.set(14 * d, 15 * d, 14 * d)
          ctx.camera.lookAt(0, 0, 0)
        },
      }
    },
    options,
  )
}
