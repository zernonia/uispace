// Liquid chrome: a slow-rolling molten mirror. Long bright light strips slide over its
// curves, with a thin-film tint of the theme where the surface turns away. The pointer dents
// the metal; holding down makes it ripple.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
float height(vec2 p) {
  float t = uTime * 0.16;
  // Domain-warped low-frequency noise: big, smooth, molten shapes.
  vec2 q = p + 0.7 * vec2(snoise(vec3(p * 0.35, t)), snoise(vec3(p * 0.35 + 4.1, t)));
  float h = snoise(vec3(q * 0.55, t * 0.8)) * 0.9 + snoise(vec3(q * 1.1 + 2.0, t * 1.1)) * 0.25;
  vec2 aim = centred(uPointer) * 3.0;
  float d = length(p - aim);
  h -= exp(-d * d * 1.3) * 0.9 * uHover;
  h += sin(d * 5.5 - uTime * 6.0) * exp(-d * 0.8) * 0.18 * uPress;
  return h;
}
float strip(float x, float at, float width) {
  return smoothstep(width, width * 0.35, abs(x - at));
}
vec3 studio(vec3 d) {
  // Greyscale studio: dark floor, soft sky, and a few sharp horizontal light strips — the
  // strips are what make a curved mirror read as chrome.
  float y = d.y;
  float base = mix(0.03, 0.42, smoothstep(-0.9, 0.9, y));
  base += strip(y, 0.42, 0.07) * 1.1 + strip(y, 0.12, 0.035) * 0.8 + strip(y, -0.3, 0.05) * 0.45 + strip(y, 0.75, 0.12) * 0.6;
  base += strip(d.x, -0.55, 0.06) * smoothstep(-0.2, 0.6, y) * 0.5;
  return vec3(base);
}
void main() {
  vec2 p = centred(vUv) * 3.0;
  float e = 0.015;
  float h = height(p);
  vec2 g = vec2(height(p + vec2(e, 0.0)) - h, height(p + vec2(0.0, e)) - h) / e;
  vec3 n = normalize(vec3(-g * 0.42, 1.0));
  vec3 r = reflect(vec3(0.0, 0.0, -1.0), n);
  vec3 metal = studio(r);
  // Thin-film tint: strongest where the surface turns away, cycling with the slope.
  float edge = 1.0 - n.z;
  vec3 film = loopRamp(edge * 3.0 + h * 0.4 + uTime * 0.02);
  vec3 tint = mix(vec3(1.0), film * 1.4, 0.25 + smoothstep(0.05, 0.4, edge) * 0.55);
  vec3 color = metal * tint;
  color += film * smoothstep(0.15, 0.6, edge) * 0.18;
  gl_FragColor = vec4(color, 1.0);
}`

export function createLiquidChrome(options: ThreeEffectOptions = {}) {
  return threeEffect('liquid-chrome', fullscreenShader(FRAGMENT), options)
}
