// Shatter sphere: a faceted sphere that cracks apart into shards when clicked, hangs there
// turning, then pulls itself back together. Shards lift toward the pointer as it passes.
import { IcosahedronGeometry, Mesh, BufferAttribute, Vector3 } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const VERTEX = /* glsl */ `
attribute vec3 aCenter;
attribute vec3 aRandom;
uniform float uBurst;
uniform vec3 uMagnet;
varying vec3 vView;
varying float vShade;
mat3 rot(vec3 axis, float a) {
  axis = normalize(axis);
  float s = sin(a), c = cos(a), oc = 1.0 - c;
  return mat3(oc * axis.x * axis.x + c, oc * axis.x * axis.y - axis.z * s, oc * axis.z * axis.x + axis.y * s,
              oc * axis.x * axis.y + axis.z * s, oc * axis.y * axis.y + c, oc * axis.y * axis.z - axis.x * s,
              oc * axis.z * axis.x - axis.y * s, oc * axis.y * axis.z + axis.x * s, oc * axis.z * axis.z + c);
}
void main() {
  vec3 dir = normalize(aCenter);
  float near = pow(max(dot(dir, uMagnet), 0.0), 6.0) * uHover;
  float out_ = uBurst * (0.8 + aRandom.x * 1.6) + near * 0.25;
  mat3 r = rot(aRandom - 0.5 + 0.01, uBurst * (aRandom.y - 0.5) * 6.0 + uTime * uBurst * aRandom.z);
  vec3 p = r * (position - aCenter) * (1.0 - uBurst * 0.15) + aCenter + dir * out_;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  vView = view.xyz;
  vShade = aRandom.z;
  gl_Position = projectionMatrix * view;
}`

const FRAGMENT = /* glsl */ `
varying vec3 vView;
varying float vShade;
void main() {
  vec3 n = normalize(cross(dFdx(vView), dFdy(vView)));
  vec3 v = normalize(-vView);
  vec3 light = normalize(vec3(-0.5, 0.7, 0.6));
  float diff = max(dot(n, light), 0.0);
  float fres = pow(1.0 - max(dot(n, v), 0.0), 2.0);
  vec3 base = ramp(vShade);
  vec3 c = base * (0.18 + diff * 0.9) + fres * mix(uColor1, vec3(1.0), 0.5) * 0.6;
  c += pow(max(dot(reflect(-light, n), v), 0.0), 40.0) * 0.8;
  gl_FragColor = vec4(c, 1.0);
}`

export function createShatterSphere(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'shatter-sphere',
    (ctx) => {
      const geometry = new IcosahedronGeometry(1.25, 3)
      const p = geometry.attributes.position.array as Float32Array
      const centers = new Float32Array(p.length)
      const random = new Float32Array(p.length)
      for (let f = 0; f < p.length / 9; f++) {
        const c = [0, 1, 2].map((k) => (p[f * 9 + k] + p[f * 9 + 3 + k] + p[f * 9 + 6 + k]) / 3)
        const r = [Math.random(), Math.random(), Math.random()]
        for (let v = 0; v < 3; v++) {
          centers.set(c, f * 9 + v * 3)
          random.set(r, f * 9 + v * 3)
        }
      }
      geometry.setAttribute('aCenter', new BufferAttribute(centers, 3))
      geometry.setAttribute('aRandom', new BufferAttribute(random, 3))
      const burst = { value: 0 }
      const magnet = { value: new Vector3(0, 0, 1) }
      const ball = new Mesh(geometry, material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, { uBurst: burst, uMagnet: magnet }, { transparent: false }))
      ctx.scene.add(ball)
      // A spring toward the target: 1 for a while after a click, then 0 again.
      let target = 0
      let v = 0
      let since = 99
      return {
        update(dt, t) {
          const u = ctx.uniforms
          since += dt
          target = since < 2.2 ? 1 : 0
          v += (target - burst.value) * 40 * dt
          v *= Math.exp(-dt * (target ? 5 : 7))
          burst.value += v * dt
          ball.rotation.set(t * 0.15, t * 0.22, 0)
          magnet.value
            .set((u.uPointer.value.x - 0.5) * 2.4, (u.uPointer.value.y - 0.5) * 2.4, 1)
            .normalize()
            .applyQuaternion(ball.quaternion.clone().invert())
        },
        press() {
          since = burst.value > 0.5 ? 2.2 : 0
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1 ? 6 / aspect : 6
        },
      }
    },
    options,
  )
}
