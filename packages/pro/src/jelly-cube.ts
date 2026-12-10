// Jelly cube: a translucent gummy cube that wobbles like jelly. It dents where the pointer
// presses and, when let go, jiggles back into shape.
import { Mesh, BoxGeometry, Vector3 } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'

const VERTEX = /* glsl */ `
uniform vec3 uPoke;
uniform float uWobble;
uniform float uSquash;
varying vec3 vNormal;
varying vec3 vView;
varying vec3 vLocal;
vec3 shape(vec3 p) {
  // Round the box a little, then wobble and dent it.
  vec3 q = p;
  q = mix(q, normalize(q) * 0.95, 0.42);
  float w = sin(q.y * 4.0 + uTime * 9.0) * sin(q.x * 3.0 - uTime * 7.0);
  q += normalize(q) * w * uWobble * 0.12;
  q.y *= 1.0 - uSquash * 0.22;
  q.xz *= 1.0 + uSquash * 0.14;
  float d = length(q - uPoke);
  q -= normalize(uPoke) * exp(-d * d * 4.0) * uPress * 0.35;
  return q;
}
void main() {
  vLocal = position;
  vec3 p = shape(position);
  vec3 t = normalize(cross(normal, abs(normal.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
  vec3 b = cross(normal, t);
  float e = 0.01;
  vec3 n = normalize(cross(shape(position + t * e) - p, shape(position + b * e) - p));
  if (dot(n, normal) < 0.0) n = -n;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  vNormal = normalize(normalMatrix * n);
  vView = normalize(-view.xyz);
  gl_Position = projectionMatrix * view;
}`

const FRAGMENT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
varying vec3 vLocal;
void main() {
  vec3 n = normalize(vNormal);
  vec3 light = normalize(vec3(-0.5, 0.8, 0.6));
  float wrap = max(dot(n, light) * 0.5 + 0.5, 0.0);
  float fres = pow(1.0 - max(dot(n, vView), 0.0), 2.5);
  // Fake light scattering through the gel: brighter where it is thin.
  float thin = pow(1.0 - max(dot(n, vView), 0.0), 1.2);
  vec3 gel = mix(uColor0, uColor1, smoothstep(-0.6, 0.6, vLocal.y));
  vec3 c = gel * (0.35 + wrap * 0.55) + gel * thin * 0.4;
  c += pow(max(dot(reflect(-light, n), vView), 0.0), 60.0) * 1.1;
  c += fres * mix(uColor2, vec3(1.0), 0.4) * 0.45;
  gl_FragColor = vec4(c, 0.78 + fres * 0.2);
}`

export function createJellyCube(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'jelly-cube',
    (ctx) => {
      const poke = { value: new Vector3(0, 0, 1) }
      const wobble = { value: 0 }
      const squash = { value: 0 }
      const cube = new Mesh(new BoxGeometry(1.6, 1.6, 1.6, 40, 40, 40), material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, { uPoke: poke, uWobble: wobble, uSquash: squash }))
      ctx.scene.add(cube)
      // A spring for the squash, kicked on release.
      let s = 0
      let v = 0
      let held = 0
      return {
        update(dt, t) {
          const u = ctx.uniforms
          cube.rotation.set(0.45 + Math.sin(t * 0.4) * 0.1 + (0.5 - u.uPointer.value.y) * 0.4, t * 0.25 + (u.uPointer.value.x - 0.5) * 0.6, 0)
          poke.value.set((u.uPointer.value.x - 0.5) * 3, (u.uPointer.value.y - 0.5) * 3, 1.2).normalize().applyQuaternion(cube.quaternion.clone().invert())
          const target = u.uPress.value
          if (held > 0.5 && target < 0.5) v -= 5
          held = target
          v += (target * 0.9 - s) * 160 * dt
          v *= Math.exp(-dt * 5)
          s += v * dt
          squash.value = s
          wobble.value = Math.min(1, Math.abs(v) * 0.15) + 0.08 + u.uHover.value * 0.1
        },
        press() {
          v -= 4
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1 ? 5.4 / aspect : 5.4
        },
      }
    },
    options,
  )
}
