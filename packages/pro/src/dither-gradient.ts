// Dither gradient: a slow, glowing gradient rendered through an 8x8 ordered dither in big
// retro pixels. The pointer is a spotlight; holding down shrinks the pixels.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
float bayer2(vec2 a) { a = floor(a); return fract(dot(a, vec2(0.5, a.y * 0.75))); }
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float bayer8(vec2 a) { return bayer4(0.5 * a) * 0.25 + bayer2(a); }
void main() {
  float pixel = mix(4.0, 2.0, uPress) * max(1.0, uResolution.y / 480.0);
  vec2 px = floor(vUv * uResolution / pixel);
  vec2 uv = (px * pixel) / uResolution;
  vec2 p = centred(uv);
  // A soft field: two moving glows and some folded noise.
  float t = uTime * 0.2;
  float v = 0.55 * exp(-dot(p - vec2(sin(t) * 0.4, cos(t * 0.8) * 0.2), p - vec2(sin(t) * 0.4, cos(t * 0.8) * 0.2)) * 3.0);
  v += 0.4 * exp(-dot(p - vec2(cos(t * 0.7 + 2.0) * 0.5, sin(t * 1.1) * 0.25), p - vec2(cos(t * 0.7 + 2.0) * 0.5, sin(t * 1.1) * 0.25)) * 4.0);
  v += fbm(vec3(p * 1.5, t)) * 0.25;
  vec2 aim = centred(uPointer);
  v += exp(-dot(p - aim, p - aim) * 18.0) * 0.6 * uHover;
  v = clamp(v, 0.0, 1.0);
  // Quantise to four tones of the palette, the dither choosing between neighbours.
  float levels = 4.0;
  float threshold = bayer8(px) - 0.5;
  float q = floor(v * levels + threshold + 0.5) / levels;
  vec3 color = q <= 0.0 ? uBg : ramp(q);
  gl_FragColor = vec4(color, 1.0);
}`

export function createDitherGradient(options: ThreeEffectOptions = {}) {
  return threeEffect('dither-gradient', fullscreenShader(FRAGMENT), options)
}
