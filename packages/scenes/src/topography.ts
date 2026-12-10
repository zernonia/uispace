// Topography: an animated contour map, every fifth line heavier, the land slowly reshaping.
// The pointer raises a hill; holding down raises it higher.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from './three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
void main() {
  vec2 p = centred(vUv) * 2.6;
  float h = snoise(vec3(p * 0.42, uTime * 0.04)) * 0.8 + snoise(vec3(p * 0.9 + 4.0, uTime * 0.05)) * 0.25 + snoise(vec3(p * 2.0, uTime * 0.06)) * 0.06;
  vec2 aim = centred(uPointer) * 2.6;
  h += exp(-dot(p - aim, p - aim) * 3.0) * (0.6 * uHover + 0.7 * uPress);
  float levels = 10.0;
  float v = h * levels;
  float w = fwidth(v);
  // Distance (in screen pixels) to the nearest contour, and to the nearest fifth contour.
  float line = 1.0 - smoothstep(0.5, 1.5, abs(fract(v + 0.5) - 0.5) / max(w, 1e-4));
  float v5 = v / 5.0;
  float major = 1.0 - smoothstep(1.0, 2.2, abs(fract(v5 + 0.5) - 0.5) / max(fwidth(v5), 1e-4));
  float t = clamp(h * 0.45 + 0.5, 0.0, 1.0);
  vec3 fill = mix(uBg, ramp(t), 0.12 + t * 0.1);
  vec3 ink = ramp(t);
  vec3 color = fill + ink * line * 0.4 + ink * major * 0.55;
  gl_FragColor = vec4(color, 1.0);
}`

export function createTopography(options: ThreeEffectOptions = {}) {
  return threeEffect('topography', fullscreenShader(FRAGMENT), options)
}
