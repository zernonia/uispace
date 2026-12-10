// Gradient mesh: soft blobs of the theme colours drifting and folding into each other, with
// a fine grain. The nearest blob follows the pointer; a press stirs everything.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from './three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
void main() {
  vec2 p = centred(vUv);
  float t = uTime * 0.25;
  // Warp the space before laying colour on it, for the folded, silky look.
  vec2 w = p + 0.22 * vec2(snoise(vec3(p * 1.3, t)), snoise(vec3(p * 1.3 + 5.0, t))) * (1.0 + uPress * 1.5);
  vec2 aim = centred(uPointer);
  vec2 c0 = vec2(sin(t * 1.1) * 0.45, cos(t * 0.9) * 0.25);
  vec2 c1 = mix(vec2(cos(t * 0.7) * 0.5, sin(t * 1.3) * 0.3), aim, uHover * 0.8);
  vec2 c2 = vec2(sin(t * 0.6 + 2.0) * 0.55, cos(t * 1.2 + 1.0) * 0.3);
  vec2 c3 = vec2(cos(t * 0.8 + 4.0) * 0.5, sin(t * 0.5 + 3.0) * 0.35);
  float w0 = 1.0 / pow(dot(w - c0, w - c0) + 0.03, 1.6);
  float w1 = 1.0 / pow(dot(w - c1, w - c1) + 0.03, 1.6);
  float w2 = 1.0 / pow(dot(w - c2, w - c2) + 0.03, 1.6);
  float w3 = 1.0 / pow(dot(w - c3, w - c3) + 0.05, 1.6);
  vec3 color = (uColor0 * w0 + uColor1 * w1 + uColor2 * w2 + mix(uBg, uColor0, 0.35) * w3) / (w0 + w1 + w2 + w3);
  color += (hash12(vUv * uResolution + fract(uTime) * 100.0) - 0.5) * 0.04;
  gl_FragColor = vec4(color, 1.0);
}`

export function createGradientMesh(options: ThreeEffectOptions = {}) {
  return threeEffect('gradient-mesh', fullscreenShader(FRAGMENT), options)
}
