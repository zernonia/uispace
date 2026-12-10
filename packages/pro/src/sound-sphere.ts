// Sound sphere: a sphere that pulses to an unheard beat, its surface rippling in rings like a
// speaker cone. It leans toward the pointer and kicks on every click.
import { IcosahedronGeometry, Mesh, Vector3 } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'

const VERTEX = /* glsl */ `
uniform float uBeat;
uniform float uKick;
uniform vec3 uLean;
varying vec3 vNormal;
varying vec3 vView;
varying float vLift;
float lift(vec3 n) {
  float rings = sin(acos(clamp(dot(n, vec3(0.0, 1.0, 0.0)), -1.0, 1.0)) * 18.0 - uTime * 5.0) * 0.5 + 0.5;
  float n1 = snoise(n * 2.2 + uTime * 0.4);
  float toward = pow(max(dot(n, uLean), 0.0), 3.0) * uHover * 0.18;
  return (n1 * 0.08 + rings * 0.05) * (0.6 + uBeat) + uKick * 0.25 * (n1 * 0.5 + 0.5) + toward;
}
void main() {
  vec3 n = normalize(position);
  vec3 t = normalize(cross(n, abs(n.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
  vec3 b = cross(n, t);
  float e = 0.01;
  vec3 a = n * (1.0 + lift(n));
  vec3 a1 = normalize(n + t * e);
  vec3 a2 = normalize(n + b * e);
  vec3 dn = normalize(cross(a1 * (1.0 + lift(a1)) - a, a2 * (1.0 + lift(a2)) - a));
  vLift = lift(n);
  vec4 view = modelViewMatrix * vec4(a, 1.0);
  vNormal = normalize(normalMatrix * dn);
  vView = normalize(-view.xyz);
  gl_Position = projectionMatrix * view;
}`

const FRAGMENT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
varying float vLift;
void main() {
  vec3 n = normalize(vNormal);
  float fres = pow(1.0 - max(dot(n, vView), 0.0), 2.0);
  vec3 c = ramp(clamp(vLift * 3.0 + 0.4, 0.0, 1.0));
  float diff = max(dot(n, normalize(vec3(-0.4, 0.6, 0.7))), 0.0);
  c = c * (0.2 + diff * 0.8) + fres * uColor2 * 0.9 + pow(max(dot(reflect(-normalize(vec3(-0.4, 0.6, 0.7)), n), vView), 0.0), 30.0) * 0.6;
  gl_FragColor = vec4(c, 1.0);
}`

export function createSoundSphere(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'sound-sphere',
    (ctx) => {
      const beat = { value: 0 }
      const kick = { value: 0 }
      const lean = { value: new Vector3(0, 0, 1) }
      const ball = new Mesh(new IcosahedronGeometry(1.1, 64), material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, { uBeat: beat, uKick: kick, uLean: lean }, { transparent: false }))
      ctx.scene.add(ball)
      return {
        update(dt, t) {
          const u = ctx.uniforms
          // A four-on-the-floor envelope at 112 bpm.
          const phase = (t * 112) / 60
          beat.value = Math.exp(-(phase % 1) * 6) * (phase % 4 < 1 ? 1 : 0.6)
          kick.value *= Math.exp(-dt * 4)
          kick.value = Math.max(kick.value, u.uPress.value)
          ball.rotation.y = t * 0.15
          lean.value
            .set((u.uPointer.value.x - 0.5) * 2.4, (u.uPointer.value.y - 0.5) * 2.4, 1)
            .normalize()
            .applyQuaternion(ball.quaternion.clone().invert())
        },
        press() {
          kick.value = 1
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1 ? 5.2 / aspect : 5.2
        },
      }
    },
    options,
  )
}
