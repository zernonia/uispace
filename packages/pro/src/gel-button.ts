// Gel button: a glossy pill of coloured gel behind your label, with light swirling inside it.
// It swells toward the pointer and squashes when pressed, springing back on release.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
float pill(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
void main() {
  vec2 p = centred(vUv);
  float aspect = uResolution.x / uResolution.y;
  // Squash on press, bulge toward the pointer on hover.
  vec2 lean = (uPointer - 0.5) * vec2(aspect, 1.0) * 0.06 * uHover;
  vec2 size = vec2(aspect * 0.5 - 0.06, 0.32) * vec2(1.0 + uPress * 0.04, 1.0 - uPress * 0.08) * (1.0 + uHover * 0.02);
  vec2 q = p - lean * (1.0 - length(p) * 0.6);
  float r = min(size.x, size.y);
  float d = pill(q, size, r);
  float inside = smoothstep(0.004, -0.004, d);
  // A dome profile from the edge distance, for normals and depth.
  float h = sqrt(clamp(-d / r, 0.0, 1.0));
  vec2 g = vec2(pill(q + vec2(0.002, 0.0), size, r) - d, pill(q + vec2(0.0, 0.002), size, r) - d);
  vec3 n = normalize(vec3(-g * (1.0 - h) * 400.0, 1.0));
  vec2 flow = q * 2.4 + n.xy * 0.6;
  float swirl = fbm(vec3(flow, uTime * 0.25));
  vec3 body = loopRamp(swirl * 0.8 + q.x * 0.25 + uTime * 0.05);
  body *= 0.55 + h * 0.6;
  vec3 light = normalize(vec3(-0.4, 0.7, 0.6));
  float spec = pow(max(dot(reflect(-light, n), vec3(0.0, 0.0, 1.0)), 0.0), 40.0);
  float rim = pow(1.0 - h, 3.0);
  // A soft highlight band along the top, like a gel cap.
  float cap = smoothstep(0.02, 0.0, abs(q.y - size.y * 0.55 - 0.02) - size.y * 0.16) * smoothstep(size.x, size.x - 0.2, abs(q.x)) * 0.35;
  vec3 color = body + spec * 0.9 + rim * mix(uColor1, vec3(1.0), 0.5) * 0.5 + cap;
  // Shadow under the pill.
  float shadow = smoothstep(0.12, -0.05, pill(p - vec2(0.0, -0.04 + uPress * 0.02), size * vec2(0.98, 0.9), r)) * (0.5 - uPress * 0.2);
  vec3 bg = uBg * (1.0 - shadow * 0.8);
  gl_FragColor = vec4(mix(bg, color, inside), 1.0);
}`

export function createGelButton(options: ThreeEffectOptions = {}) {
  return threeEffect('gel-button', fullscreenShader(FRAGMENT), options)
}
