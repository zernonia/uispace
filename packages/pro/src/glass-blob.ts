// Glass blob: a noise-displaced sphere with an iridescent, fresnel-lit skin. It leans
// toward the pointer, swells where the pointer is, and holding it down makes it churn.
import { IcosahedronGeometry, Mesh, Vector3 } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const VERTEX = /* glsl */ `
uniform vec3 uFocus;
varying vec3 vNormal;
varying vec3 vView;
varying float vLift;
float lift(vec3 p) {
  float churn = 0.22 + uPress * 0.22;
  float n = snoise(p * 1.4 + vec3(0.0, uTime * 0.35, uTime * 0.2)) * churn;
  // Swell toward the pointer's direction.
  n += pow(max(dot(normalize(p), uFocus), 0.0), 6.0) * 0.35 * uHover;
  return n;
}
vec3 displaced(vec3 p) { return p * (1.0 + lift(p)); }
void main() {
  vec3 p = position;
  vec3 n = normalize(p);
  vec3 t = normalize(cross(n, abs(n.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
  vec3 b = cross(n, t);
  float e = 0.01;
  vec3 a = displaced(p);
  vec3 da = displaced(p + t * e) - a;
  vec3 db = displaced(p + b * e) - a;
  vec3 dn = normalize(cross(da, db));
  vLift = lift(p);
  vec4 world = modelViewMatrix * vec4(a, 1.0);
  vNormal = normalize(normalMatrix * dn);
  vView = normalize(-world.xyz);
  gl_Position = projectionMatrix * world;
}`

const FRAGMENT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
varying float vLift;
void main() {
  vec3 n = normalize(vNormal);
  float facing = clamp(dot(n, vView), 0.0, 1.0);
  float fresnel = pow(1.0 - facing, 2.5);
  // Thin-film shimmer: the hue turns with the angle and the bumps.
  vec3 film = loopRamp(fresnel * 0.9 + vLift * 0.8 + n.y * 0.15 + uTime * 0.03);
  vec3 body = mix(uBg * 0.6, film, 0.5 + fresnel * 0.5);
  vec3 light = normalize(vec3(-0.4, 0.7, 0.6));
  float spec = pow(max(dot(reflect(-light, n), vView), 0.0), 48.0);
  float rim = smoothstep(0.55, 1.0, fresnel);
  vec3 color = body + spec * 0.9 + rim * film * 0.6;
  gl_FragColor = vec4(color, 0.55 + fresnel * 0.45);
}`

export function createGlassBlob(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'glass-blob',
    (ctx) => {
      const focus = new Vector3(0, 0, 1)
      const blob = new Mesh(new IcosahedronGeometry(1.15, 48), material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, { uFocus: { value: focus } }))
      ctx.scene.add(blob)
      return {
        update(_dt, t) {
          const u = ctx.uniforms
          const px = (u.uPointer.value.x - 0.5) * 2
          const py = (u.uPointer.value.y - 0.5) * 2
          blob.rotation.y = t * 0.15 + px * 0.5
          blob.rotation.x = -py * 0.4
          // The pointer's direction, in the blob's own space.
          focus.set(px * 1.4, py * 1.4, 1).normalize().applyQuaternion(blob.quaternion.clone().invert())
          blob.scale.setScalar(1 + u.uPress.value * 0.06 + Math.sin(t * 1.2) * 0.015)
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1 ? 5 / aspect : 5
        },
      }
    },
    options,
  )
}
