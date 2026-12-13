// Horizon sun: a low sun over still water at dusk, its reflection broken into ripples and the
// sky banded in the theme's colours. The sun follows the pointer along the horizon; holding
// down lets it flare.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
vec3 sky(vec2 p, vec2 sun) {
  float h = p.y - 0.02;
  vec3 c = mix(mix(uColor1, uColor0, 0.3), mix(uBg, uColor0, 0.25), smoothstep(0.0, 0.55, h));
  c = mix(c, mix(uColor2, vec3(1.0, 0.85, 0.6), 0.4), exp(-h * 9.0) * 0.9);
  // Long thin clouds catching the light.
  float cl = smoothstep(0.55, 0.85, fbm(vec3(p.x * 1.4 + uTime * 0.02, p.y * 9.0, 1.0)) * 0.5 + 0.5);
  c = mix(c, mix(uColor2, vec3(1.0), 0.5), cl * smoothstep(0.05, 0.25, h) * (1.0 - smoothstep(0.3, 0.5, h)) * 0.55);
  float d = length(p - sun);
  float r = 0.13 + uPress * 0.01;
  c += mix(uColor2, vec3(1.0, 0.92, 0.75), 0.6) * (exp(-d * 6.0) * (0.35 + uPress * 0.5));
  c = mix(c, vec3(1.0, 0.95, 0.85), smoothstep(r, r - 0.006, d));
  return c;
}
void main() {
  vec2 p = centred(vUv);
  vec2 sun = vec2((uPointer.x - 0.5) * 0.5 * uHover, 0.06 + sin(uTime * 0.1) * 0.01);
  vec3 color;
  if (p.y > 0.0) {
    color = sky(p, sun);
  } else {
    // The water: reflect the sky, shimmering more the nearer it is.
    float depth = -p.y;
    float wobble = snoise(vec3(p.x * 4.0 / (depth + 0.08), depth * 40.0 - uTime * 1.2, 0.0)) * 0.005 * (0.4 + depth * 5.0);
    vec2 q = vec2(p.x + wobble, -p.y * 1.1 + 0.01);
    color = sky(q, sun) * mix(vec3(0.85, 0.9, 1.0), uBg * 2.0 + 0.3, smoothstep(0.0, 0.5, depth));
    // A glitter path under the sun.
    float path = exp(-pow((p.x - sun.x + wobble * 3.0) * 7.0, 2.0)) * step(0.82, hash12(floor(vec2(p.x * 260.0, depth * 90.0 + uTime * 6.0))));
    color += path * 0.4 * (0.5 + uPress) * smoothstep(0.5, 0.0, depth);
    color = mix(color, uBg, smoothstep(0.1, 0.55, depth) * 0.5);
  }
  gl_FragColor = vec4(color, 1.0);
}`

export function createHorizonSun(options: ThreeEffectOptions = {}) {
  return threeEffect('horizon-sun', fullscreenShader(FRAGMENT), options)
}
