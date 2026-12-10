// God rays: shafts of light breaking through a drifting canopy, with dust turning in the
// beams. The pointer moves the light; holding down makes it blaze.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
float canopy(vec2 p) {
  // 1 where light gets through, 0 where leaves block it.
  float n = fbm(vec3(p * 2.2, uTime * 0.06));
  return smoothstep(0.18, 0.32, n);
}
void main() {
  vec2 p = centred(vUv);
  vec2 sun = mix(vec2(0.15, 0.58), vec2(centred(uPointer).x, 0.58), uHover);
  // March from the pixel toward the light, collecting what the canopy lets through.
  vec2 stride = (sun - p) / 28.0;
  vec2 q = p;
  float light = 0.0;
  float decay = 1.0;
  for (int i = 0; i < 28; i++) {
    q += stride;
    float open = q.y > 0.18 ? canopy(q) : 1.0;
    light += open * decay * (q.y > 0.18 ? 1.0 : 0.3);
    decay *= 0.965;
  }
  light /= 28.0;
  float intensity = 1.0 + uPress * 1.2;
  vec3 beam = mix(uColor1, vec3(1.0), 0.35) * pow(light, 2.2) * 2.6 * intensity;
  vec3 color = mix(uBg, uColor0 * 0.4, smoothstep(-0.6, 0.6, p.y)) + beam;
  // The canopy itself, dark leaves at the top, glowing at their edges.
  float leaves = 1.0 - canopy(p);
  color = mix(color, uBg * 0.5 + uColor2 * 0.08, leaves * smoothstep(0.16, 0.26, p.y));
  float glow = exp(-length(p - sun) * 6.0) * intensity;
  color += mix(uColor1, vec3(1.0), 0.6) * glow * 0.7;
  // Dust motes catching the light.
  vec2 dp = p * 26.0 + vec2(uTime * 0.3, -uTime * 0.2);
  vec2 cell = floor(dp);
  float mote = smoothstep(0.08, 0.0, length(fract(dp) - hash22(cell))) * step(0.85, hash12(cell));
  color += mote * pow(light, 1.2) * 1.6;
  gl_FragColor = vec4(color, 1.0);
}`

export function createGodRays(options: ThreeEffectOptions = {}) {
  return threeEffect('god-rays', fullscreenShader(FRAGMENT), options)
}
