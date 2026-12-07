// Liquid chrome: a molten metal surface rolling slowly, reflecting a studio of the theme's
// colours. The pointer dents the metal; a press makes it ripple.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from './three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
float height(vec2 p) {
  float t = uTime * 0.25;
  float h = snoise(vec3(p * 0.45, t)) * 0.7 + snoise(vec3(p * 0.9 + 3.0, t * 0.8)) * 0.28 + snoise(vec3(p * 1.9 - 7.0, t * 1.2)) * 0.06;
  vec2 aim = centred(uPointer) * 3.0;
  float d = length(p - aim);
  h -= exp(-d * d * 1.4) * 0.8 * uHover;
  h += sin(d * 7.0 - uTime * 7.0) * exp(-d * 0.9) * 0.15 * uPress;
  return h;
}
vec3 studio(vec3 d) {
  // A fake studio: dark floor, bright sky, tinted by the theme, with soft light boxes.
  float y = d.y * 1.6 + d.x * 0.5;
  vec3 c = mix(uBg * 0.5 + 0.06, vec3(0.95), smoothstep(-1.5, 1.1, y));
  c = mix(c, c * (ramp(clamp(0.5 + d.x * 0.9, 0.0, 1.0)) * 1.6), 0.6);
  c += smoothstep(0.7, 0.98, sin(y * 4.5 + 1.0)) * 0.3;
  c += pow(max(dot(d, normalize(vec3(-0.5, 0.6, 0.6))), 0.0), 30.0) * 1.2;
  return c;
}
void main() {
  vec2 p = centred(vUv) * 3.0;
  float e = 0.02;
  vec3 n = normalize(vec3(height(p - vec2(e, 0.0)) - height(p + vec2(e, 0.0)), height(p - vec2(0.0, e)) - height(p + vec2(0.0, e)), e * 9.0));
  vec3 r = reflect(vec3(0.0, 0.0, -1.0), n);
  vec3 color = studio(r);
  float fresnel = pow(1.0 - n.z, 2.0);
  color = mix(color * 0.85, color + 0.15, fresnel);
  gl_FragColor = vec4(color, 1.0);
}`

export function createLiquidChrome(options: ThreeEffectOptions = {}) {
  return threeEffect('liquid-chrome', fullscreenShader(FRAGMENT), options)
}
