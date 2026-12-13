// Kaleidoscope: a pattern folded into mirrored wedges, endlessly turning. The pointer sets
// the zoom and turn; a press adds wedges.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
void main() {
  vec2 p = centred(vUv);
  float r = length(p);
  float a = atan(p.y, p.x) + uTime * 0.1 + (uPointer.x - 0.5) * uHover * 1.5;
  float wedges = 6.0 + floor(uPress * 4.0 + 0.5) * 2.0;
  float seg = TAU / wedges;
  a = mod(a, seg);
  a = abs(a - seg * 0.5);
  float zoom = 2.4 + (uPointer.y - 0.5) * uHover * 2.0;
  vec2 q = vec2(cos(a), sin(a)) * r * zoom;
  q += vec2(uTime * 0.12, 0.0);
  float f = fbm(vec3(q, uTime * 0.08));
  float g = snoise(vec3(q * 3.0, uTime * 0.2));
  float facets = smoothstep(0.02, 0.0, abs(fract(f * 5.0) - 0.5) - 0.45);
  vec3 color = loopRamp(f * 0.9 + r * 0.6 + uTime * 0.03) * (0.55 + 0.45 * g);
  color += facets * 0.25;
  color *= smoothstep(0.75, 0.2, r) * 0.85 + 0.15;
  color = mix(uBg, color, smoothstep(0.85, 0.3, r) * 0.9 + 0.1);
  gl_FragColor = vec4(color, 1.0);
}`

export function createKaleidoscope(options: ThreeEffectOptions = {}) {
  return threeEffect('kaleidoscope', fullscreenShader(FRAGMENT), options)
}
