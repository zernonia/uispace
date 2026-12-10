// Plasma: the demoscene classic, interfering sine fields run through the theme colours.
// The pointer adds its own wave source; holding down turns up the energy.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
void main() {
  vec2 p = centred(vUv) * 4.0;
  float t = uTime * 0.8;
  float v = sin(p.x * 1.3 + t);
  v += sin((p.y * 1.1 + t) * 0.8);
  v += sin((p.x + p.y + t) * 0.7);
  vec2 c = p + vec2(sin(t * 0.33) * 2.0, cos(t * 0.5) * 1.5);
  v += sin(length(c) * 1.6 + t);
  vec2 aim = centred(uPointer) * 4.0;
  v += sin(length(p - aim) * 3.0 - t * 3.0) * uHover * 1.2;
  v *= 1.0 + uPress * 0.8;
  vec3 color = loopRamp(v * 0.12 + t * 0.05);
  color *= 0.55 + 0.45 * (0.5 + 0.5 * sin(v * 3.14159));
  gl_FragColor = vec4(color, 1.0);
}`

export function createPlasma(options: ThreeEffectOptions = {}) {
  return threeEffect('plasma', fullscreenShader(FRAGMENT), options)
}
