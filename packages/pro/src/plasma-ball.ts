// Plasma ball: a glass globe with lightning tendrils crawling from a glowing core to the
// glass. Hover and one tendril reaches for the pointer; holding down makes it crackle.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
float tendril(vec2 p, float angle, float seed, float reach) {
  float r = length(p);
  float a = atan(p.y, p.x);
  // Wiggle the angle along the radius, more toward the glass.
  float wig = snoise(vec3(r * 6.0, seed * 10.0, uTime * (1.2 + uPress * 3.0))) * 0.45 * r + snoise(vec3(r * 18.0, seed, uTime * 3.0)) * 0.08 * r;
  float d = abs(mod(a - angle - wig + 3.14159, 6.28318) - 3.14159) * r;
  float body = exp(-d * (90.0 - uPress * 30.0)) * smoothstep(reach + 0.02, reach - 0.04, r) * smoothstep(0.0, 0.05, r);
  return body;
}
void main() {
  // In a box taller than wide the ball shrinks to fit.
  float fitted = max(1.0, 0.9 * uResolution.y / uResolution.x);
  vec2 p = centred(vUv) * fitted;
  float R = 0.4;
  float r = length(p);
  vec3 color = uBg;
  float inside = smoothstep(R + 0.004, R - 0.004, r);
  color += mix(uColor0, uBg, 0.6) * inside * 0.35;
  float light = 0.0;
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float angle = fi * 0.897 + snoise(vec3(fi, 0.0, uTime * 0.15)) * 1.2;
    light += tendril(p, angle, fi, R);
  }
  // The tendril that follows the pointer.
  vec2 aim = centred(uPointer) * fitted;
  light += tendril(p, atan(aim.y, aim.x), 9.0, min(length(aim), R)) * uHover * 1.4;
  vec3 arc = mix(uColor1, vec3(1.0), 0.5);
  color += (arc * light * 1.3 + uColor2 * light * 0.4) * inside;
  // Core glow, glass rim and a highlight.
  color += mix(uColor1, vec3(1.0), 0.7) * (exp(-r * 40.0) * 1.5 + exp(-r * 9.0) * 0.4);
  float rim = exp(-abs(r - R) * 160.0);
  color += mix(uColor0, vec3(1.0), 0.4) * rim * 0.5;
  float spot = smoothstep(0.12, 0.0, length(p - vec2(-0.15, 0.2))) * inside;
  color += spot * 0.12;
  color += uColor1 * exp(-abs(r - R) * 18.0) * 0.12 * (1.0 + uPress);
  gl_FragColor = vec4(color, 1.0);
}`

export function createPlasmaBall(options: ThreeEffectOptions = {}) {
  return threeEffect('plasma-ball', fullscreenShader(FRAGMENT), options)
}
