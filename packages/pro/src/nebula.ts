// Nebula: glowing clouds of gas in the theme's colours, layered in depth over a field of
// stars. The layers shift with the pointer for parallax; holding down lights a new star.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from './three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
float stars(vec2 p, float scale, float seed) {
  vec2 cell = floor(p * scale);
  vec2 o = hash22(cell + seed);
  float d = length(fract(p * scale) - o);
  return step(0.9, hash12(cell + seed * 3.0)) * smoothstep(0.12, 0.0, d) * (0.6 + 0.4 * sin(uTime * 1.5 + o.y * 30.0));
}
void main() {
  vec2 p = centred(vUv);
  vec2 look = (uPointer - 0.5) * uHover;
  vec3 color = uBg * 0.7;
  color += stars(p - look * 0.02, 60.0, 1.0) * 0.7 + stars(p - look * 0.05, 30.0, 7.0);
  // Three layers of gas; nearer layers move more with the pointer.
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec2 q = (p - look * (0.06 + fi * 0.07)) * (1.3 + fi * 0.5) + vec2(fi * 3.7, fi * 1.3);
    vec3 w = vec3(q, uTime * 0.03 + fi);
    float n = fbm(w + fbm(w * 1.3 + 4.0) * 0.8);
    float density = smoothstep(-0.05, 0.6, n) * (0.55 - fi * 0.12);
    vec3 tint = fi == 0.0 ? uColor0 : fi == 1.0 ? uColor2 : uColor1;
    color += tint * density * (0.9 + 0.4 * n);
  }
  // A newborn star where the pointer holds down.
  vec2 aim = centred(uPointer);
  float r = length(p - aim);
  color += mix(uColor1, vec3(1.0), 0.6) * (exp(-r * 60.0) * 2.0 + exp(-r * 9.0) * 0.4) * uPress;
  gl_FragColor = vec4(color, 1.0);
}`

export function createNebula(options: ThreeEffectOptions = {}) {
  return threeEffect('nebula', fullscreenShader(FRAGMENT), options)
}
