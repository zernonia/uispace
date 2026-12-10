// Caustics: the shifting web of light on the floor of a sunlit pool. The pointer drags a
// ripple through the water; a press sends a ring outward.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
float web(vec2 p, float t) {
  // Bright where two layers of ridged noise cross: the lines light focuses into.
  float a = 1.0 - abs(snoise(vec3(p, t)));
  float b = 1.0 - abs(snoise(vec3(p * 1.7 + 4.0, t * 1.3)));
  return pow(a, 8.0) + pow(b, 10.0) * 0.8 + pow(a * b, 4.0);
}
void main() {
  vec2 p = centred(vUv) * 2.4;
  vec2 aim = centred(uPointer) * 2.4;
  float d = length(p - aim);
  // The pointer's ripple bends the light around it.
  p += normalize(p - aim + 1e-4) * sin(d * 6.0 - uTime * 5.0) * exp(-d * 1.2) * (0.08 * uHover + 0.25 * uPress);
  float t = uTime * 0.35;
  float light = web(p, t);
  vec3 depth = mix(uBg, uColor0 * 0.45, 0.6 + 0.4 * vUv.y);
  vec3 color = depth + light * mix(uColor1, vec3(1.0), 0.35) * 0.6;
  color += pow(light, 2.0) * 0.12;
  gl_FragColor = vec4(color, 1.0);
}`

export function createCaustics(options: ThreeEffectOptions = {}) {
  return threeEffect('caustics', fullscreenShader(FRAGMENT), options)
}
