// Flow lines: fine streaks combed along an invisible, slowly turning current, like wind on
// a weather map. The pointer stirs a vortex into the flow; holding down speeds it up.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from './three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
vec2 field(vec2 p) {
  float a = snoise(vec3(p * 0.7, uTime * 0.06)) * 3.14159;
  vec2 v = vec2(cos(a), sin(a));
  vec2 aim = centred(uPointer) * 3.0;
  vec2 r = p - aim;
  float swirl = exp(-dot(r, r) * 1.2) * (uHover + uPress);
  return normalize(mix(v, vec2(-r.y, r.x) / max(length(r), 0.05), clamp(swirl, 0.0, 1.0)));
}
float grain(vec2 p) {
  // Fine noise that the field combs into streaks; it drifts along the flow over time.
  return hash12(floor(p * uResolution.y / 4.5));
}
void main() {
  vec2 p = centred(vUv) * 3.0;
  float drift = uTime * (0.15 + uPress * 0.5);
  // Line integral convolution: average the grain along the flow, both directions.
  float sum = 0.0;
  vec2 a = p, b = p;
  for (int i = 0; i < 18; i++) {
    a += field(a) * 0.016;
    b -= field(b) * 0.016;
    float w = 1.0 - float(i) / 18.0;
    sum += (grain(a - field(a) * drift * 0.05) + grain(b - field(b) * drift * 0.05)) * w;
  }
  sum /= 19.0;
  vec2 v = field(p);
  float angle = atan(v.y, v.x) / 6.28318;
  float streak = smoothstep(0.4, 0.62, sum);
  vec3 color = mix(uBg, loopRamp(angle + 0.2) * 1.1, streak * 0.85);
  gl_FragColor = vec4(color, 1.0);
}`

export function createFlowLines(options: ThreeEffectOptions = {}) {
  return threeEffect('flow-lines', fullscreenShader(FRAGMENT), options)
}
