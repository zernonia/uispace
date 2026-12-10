// Ink smoke: coloured ink curling through water, built from folded noise. The pointer
// stirs the ink; holding down pours more in.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
void main() {
  vec2 p = centred(vUv) * 1.1;
  float t = uTime * 0.12;
  vec2 aim = centred(uPointer) * 1.1;
  vec2 toward = p - aim;
  float stir = exp(-dot(toward, toward) * 9.0) * uHover;
  // Swirl the space around the pointer.
  float s = sin(stir * 2.5), co = cos(stir * 2.5);
  p = aim + mat2(co, -s, s, co) * toward;
  // Domain warping: noise of noise of noise.
  vec3 q = vec3(fbm(vec3(p, t)), fbm(vec3(p + vec2(5.2, 1.3), t)), 0.0);
  vec3 r = vec3(fbm(vec3(p + 1.8 * q.xy + vec2(1.7, 9.2), t * 1.3)), fbm(vec3(p + 1.8 * q.xy + vec2(8.3, 2.8), t * 1.3)), 0.0);
  float f = fbm(vec3(p + 1.6 * r.xy, t * 0.7));
  float ink = smoothstep(-0.15, 0.55, f + uPress * 0.25);
  vec3 color = mix(uBg, ramp(clamp(length(q.xy) * 1.2, 0.0, 1.0)), ink);
  color = mix(color, uColor2, clamp(length(r.xy) * 0.5, 0.0, 1.0) * ink * 0.6);
  color += stir * uColor1 * 0.15;
  gl_FragColor = vec4(color, 1.0);
}`

export function createInkSmoke(options: ThreeEffectOptions = {}) {
  return threeEffect('ink-smoke', fullscreenShader(FRAGMENT), options)
}
