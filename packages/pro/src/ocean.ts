// Ocean: open water at dusk, long swells rolling under a low sun, foam on the crests. The
// pointer moves the sun; holding down whips up the sea.
import { PlaneGeometry, Mesh } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const VERTEX = /* glsl */ `
uniform float uSwell;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vCrest;
// Gerstner waves: points move in circles, so crests sharpen and troughs flatten.
vec3 wave(vec2 dir, float len, float steep, vec3 p, inout vec3 tangent, inout vec3 binormal) {
  float k = TAU / len;
  float c = sqrt(9.8 / k);
  vec2 d = normalize(dir);
  float f = k * (dot(d, p.xz) - c * uTime * 0.35);
  float a = steep / k;
  tangent += vec3(-d.x * d.x * steep * sin(f), d.x * steep * cos(f), -d.x * d.y * steep * sin(f));
  binormal += vec3(-d.x * d.y * steep * sin(f), d.y * steep * cos(f), -d.y * d.y * steep * sin(f));
  return vec3(d.x * a * cos(f), a * sin(f), d.y * a * cos(f));
}
void main() {
  vec3 p = vec3(position.x, 0.0, -position.y);
  vec3 t = vec3(1.0, 0.0, 0.0);
  vec3 b = vec3(0.0, 0.0, 1.0);
  vec3 o = p;
  o += wave(vec2(1.0, 0.6), 9.0, 0.22 * uSwell, p, t, b);
  o += wave(vec2(-0.4, 1.0), 5.5, 0.18 * uSwell, p, t, b);
  o += wave(vec2(0.8, -0.3), 3.1, 0.14 * uSwell, p, t, b);
  o += wave(vec2(0.2, 1.0), 1.7, 0.1 * uSwell, p, t, b);
  vCrest = o.y;
  vWorld = o;
  vNormal = normalize(cross(b, t));
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(o, 1.0);
}`

const FRAGMENT = /* glsl */ `
uniform vec3 uSun;
uniform vec3 uEye;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vCrest;
vec3 skyColor(vec3 d) {
  float y = clamp(d.y, 0.0, 1.0);
  vec3 sky = mix(mix(uColor1, uColor2, 0.4), mix(uBg, uColor0, 0.35), pow(y, 0.45));
  float sun = max(dot(d, uSun), 0.0);
  return sky + mix(uColor1, vec3(1.0), 0.5) * (pow(sun, 400.0) * 3.0 + pow(sun, 12.0) * 0.4);
}
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(vWorld - uEye);
  vec3 r = reflect(v, n);
  r.y = abs(r.y);
  float fresnel = 0.04 + 0.96 * pow(1.0 - max(dot(n, -v), 0.0), 5.0);
  vec3 deep = mix(uBg, uColor0, 0.25) * 0.6;
  vec3 color = mix(deep, skyColor(r), fresnel);
  color += mix(uColor1, vec3(1.0), 0.6) * pow(max(dot(r, uSun), 0.0), 220.0) * 2.0;
  float foam = smoothstep(0.45, 0.75, vCrest + snoise(vec3(vWorld.xz * 1.5, uTime * 0.3)) * 0.15);
  color = mix(color, vec3(0.9), foam * 0.6);
  float dist = length(vWorld - uEye);
  color = mix(color, skyColor(normalize(vec3(v.x, 0.02, v.z))), smoothstep(12.0, 38.0, dist));
  gl_FragColor = vec4(color, 1.0);
}`

const SKY = /* glsl */ `
uniform vec3 uSun;
uniform mat4 uInverse;
varying vec2 vUv;
void main() {
  vec4 far = uInverse * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  vec3 d = normalize(far.xyz / far.w - cameraPosition);
  float y = clamp(d.y, 0.0, 1.0);
  vec3 sky = mix(mix(uColor1, uColor2, 0.4), mix(uBg, uColor0, 0.35), pow(y, 0.45));
  float sun = max(dot(d, uSun), 0.0);
  sky += mix(uColor1, vec3(1.0), 0.5) * (pow(sun, 400.0) * 3.0 + pow(sun, 12.0) * 0.4);
  gl_FragColor = vec4(sky, 1.0);
}`

export function createOcean(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'ocean',
    (ctx) => {
      const sun = { value: { x: 0, y: 0.1, z: -1 } }
      const eye = { value: ctx.camera.position }
      const swell = { value: 1 }
      const inverse = { value: ctx.camera.projectionMatrixInverse.clone() }
      const sky = new Mesh(
        new PlaneGeometry(2, 2),
        material(ctx, { vertex: `varying vec2 vUv;\nvoid main() { vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }`, fragment: SKY }, { uSun: sun, uInverse: inverse }, { depthWrite: false, transparent: false }),
      )
      sky.frustumCulled = false
      sky.renderOrder = -1
      const sea = new Mesh(new PlaneGeometry(80, 80, 220, 220), material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, { uEye: eye, uSwell: swell }, { transparent: false }))
      sea.frustumCulled = false
      ctx.scene.add(sky, sea)
      ctx.camera.position.set(0, 1.6, 6)
      ctx.camera.lookAt(0, 0.9, -10)
      ctx.camera.far = 120
      ctx.camera.updateProjectionMatrix()
      return {
        update(dt) {
          const u = ctx.uniforms
          const az = (u.uPointer.value.x - 0.5) * 1.2 * u.uHover.value
          const el = 0.06 + (u.uPointer.value.y - 0.5) * 0.25 * u.uHover.value
          const len = Math.hypot(Math.sin(az), el, Math.cos(az))
          sun.value = { x: Math.sin(az) / len, y: Math.max(0.01, el) / len, z: -Math.cos(az) / len }
          swell.value += (1 + u.uPress.value * 1.2 - swell.value) * (1 - Math.exp(-dt * 2))
          ctx.camera.updateMatrixWorld()
          inverse.value.copy(ctx.camera.matrixWorld).multiply(ctx.camera.projectionMatrixInverse)
        },
      }
    },
    options,
  )
}
