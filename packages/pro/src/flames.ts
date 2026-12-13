// Flames: a fire licking upward from the bottom edge, in the theme's colours rising to a
// white-hot core. The flames lean toward the pointer; holding down stokes them.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
void main() {
  vec2 p = centred(vUv);
  float y = vUv.y;
  // Lean: shift x with height toward the pointer.
  p.x -= (uPointer.x - 0.5) * uHover * y * 0.9;
  float t = uTime;
  vec3 q = vec3(p.x * 3.0, y * 2.0 - t * 1.1, t * 0.3);
  float n = fbm(q + fbm(q * 1.5 + vec3(0.0, -t * 0.6, 0.0)) * 0.6);
  float stoke = 1.0 + uPress * 0.6;
  // Fuel along the bottom edge, thinning with height, broken up by the noise.
  float shape = (1.0 - y * (1.25 / stoke)) - abs(p.x) * 0.35 + n * 0.7;
  float heat = clamp(shape, 0.0, 1.0);
  heat = pow(heat, 1.4);
  vec3 color = uBg;
  color = mix(color, uColor0 * 0.9, smoothstep(0.05, 0.3, heat));
  color = mix(color, uColor1, smoothstep(0.3, 0.6, heat));
  color = mix(color, mix(uColor1, vec3(1.0), 0.8), smoothstep(0.6, 0.9, heat));
  // Sparks drifting up.
  vec2 sp = vec2(p.x * 14.0, y * 10.0 - t * 2.4);
  vec2 cell = floor(sp);
  float spark = step(0.93, hash12(cell)) * smoothstep(0.1, 0.0, length(fract(sp) - hash22(cell))) * smoothstep(0.9, 0.2, y);
  color += mix(uColor1, vec3(1.0), 0.6) * spark;
  gl_FragColor = vec4(color, 1.0);
}`

export function createFlames(options: ThreeEffectOptions = {}) {
  return threeEffect('flames', fullscreenShader(FRAGMENT), options)
}
