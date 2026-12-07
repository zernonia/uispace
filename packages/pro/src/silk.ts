// Silk: a sheet of cloth rippling in slow folds, with a sheen that slides across it. The
// pointer presses a soft dent into the fabric; holding down sends a wave through it.
import { PlaneGeometry, Mesh } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from './three/effect'

const VERTEX = /* glsl */ `
uniform vec2 uCursor;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vView;
varying float vFold;
float fold(vec2 p) {
  float f = sin(p.x * 2.1 + p.y * 0.6 + uTime * 0.7 + sin(p.y * 1.3 + uTime * 0.3) * 1.5) * 0.2;
  f += snoise(vec3(p * 0.45, uTime * 0.15)) * 0.35;
  float d = length(p - uCursor);
  f -= exp(-d * d * 1.6) * 0.45 * uHover;
  f += sin(d * 5.0 - uTime * 6.0) * exp(-d * 0.8) * 0.12 * uPress;
  return f;
}
void main() {
  vec2 p = position.xy;
  float e = 0.02;
  float h = fold(p);
  vec3 n = normalize(vec3(-(fold(p + vec2(e, 0.0)) - h) / e, -(fold(p + vec2(0.0, e)) - h) / e, 1.0));
  vFold = h;
  vUv = uv;
  vec4 world = modelViewMatrix * vec4(p, h, 1.0);
  vNormal = normalize(normalMatrix * n);
  vView = normalize(-world.xyz);
  gl_Position = projectionMatrix * world;
}`

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vView;
varying float vFold;
void main() {
  vec3 n = normalize(vNormal);
  vec3 light = normalize(vec3(-0.7, 0.5, 0.5));
  float diffuse = clamp(dot(n, light) * 0.5 + 0.5, 0.0, 1.0);
  // Anisotropic-ish sheen: bright where the fold turns toward the viewer.
  vec3 h = normalize(light + vView);
  float sheen = pow(clamp(dot(n, h), 0.0, 1.0), 40.0);
  vec3 base = ramp(vUv.x * 0.7 + vFold * 0.6 + 0.15);
  vec3 color = base * (0.08 + pow(diffuse, 2.2) * 0.85) + sheen * mix(vec3(1.0), uColor1, 0.5) * 0.45;
  gl_FragColor = vec4(color, 1.0);
}`

export function createSilk(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'silk',
    (ctx) => {
      const cursor = { value: { x: 0, y: 0 } }
      const cloth = new Mesh(new PlaneGeometry(9, 6, 220, 150), material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, { uCursor: cursor }, { transparent: false }))
      cloth.rotation.x = -0.35
      ctx.scene.add(cloth)
      return {
        update() {
          const u = ctx.uniforms
          cursor.value = { x: (u.uPointer.value.x - 0.5) * 2 * 1.9 * ctx.aspect, y: (u.uPointer.value.y - 0.5) * 2 * 2.1 }
        },
        resize(aspect) {
          cloth.scale.set(Math.max(1, aspect / 1.4), 1, 1)
        },
      }
    },
    options,
  )
}
