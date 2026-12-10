// Truchet: a woven maze of quarter-circle arcs, tiles quietly turning to rewire the paths.
// Tiles near the pointer turn as it passes; holding down turns them all.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
void main() {
  float scale = 9.0;
  vec2 p = centred(vUv) * scale;
  vec2 cell = floor(p);
  vec2 f = fract(p) - 0.5;
  // Each tile turns now and then (a quarter turn, eased), and near the pointer.
  float seed = hash12(cell);
  float clock = uTime * 0.25 + seed * 8.0;
  float turn = floor(clock) + smoothstep(0.75, 1.0, fract(clock));
  vec2 aim = centred(uPointer) * scale;
  turn += smoothstep(2.2, 0.0, length(cell + 0.5 - aim)) * uHover + uPress;
  float a = turn * 1.5707963 + step(0.5, seed) * 1.5707963;
  float s = sin(a), c = cos(a);
  f = mat2(c, -s, s, c) * f;
  vec2 g = f + 0.5;
  float d = min(abs(length(g) - 0.5), abs(length(g - 1.0) - 0.5));
  float w = fwidth(p.x);
  float line = smoothstep(0.11 + w, 0.11 - w, d);
  float glow = exp(-d * 14.0) * 0.35;
  vec3 tint = loopRamp((cell.x + cell.y) * 0.03 + uTime * 0.04);
  vec3 color = uBg + tint * (line * 0.95 + glow);
  gl_FragColor = vec4(color, 1.0);
}`

export function createTruchet(options: ThreeEffectOptions = {}) {
  return threeEffect('truchet', fullscreenShader(FRAGMENT), options)
}
