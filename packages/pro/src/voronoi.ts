// Voronoi: living cells with glowing seams, drifting like a foam. The cell under the pointer
// lights up; holding down makes the cells shiver apart.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
// Distance to the nearest seed, to the seam, and the nearest cell's id.
vec3 cells(vec2 p, out vec2 id) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float best = 8.0;
  vec2 bestOffset = vec2(0.0);
  vec2 bestCell = vec2(0.0);
  for (int y = -1; y <= 1; y++)
    for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y));
      vec2 o = hash22(i + g);
      o = 0.5 + (0.38 + uPress * 0.1) * sin(uTime * 0.6 + TAU * o + uPress * sin(uTime * 30.0 + o.x * 9.0) * 0.4);
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < best) { best = d; bestOffset = r; bestCell = i + g; }
    }
  float seam = 8.0;
  for (int y = -2; y <= 2; y++)
    for (int x = -2; x <= 2; x++) {
      vec2 g = vec2(float(x), float(y));
      vec2 o = hash22(i + g);
      o = 0.5 + (0.38 + uPress * 0.1) * sin(uTime * 0.6 + TAU * o + uPress * sin(uTime * 30.0 + o.x * 9.0) * 0.4);
      vec2 r = g + o - f;
      if (dot(bestOffset - r, bestOffset - r) > 0.0001)
        seam = min(seam, dot(0.5 * (bestOffset + r), normalize(r - bestOffset)));
    }
  id = bestCell;
  return vec3(sqrt(best), seam, 0.0);
}
void main() {
  float scale = 5.0;
  vec2 p = centred(vUv) * scale;
  vec2 id;
  vec3 c = cells(p, id);
  vec2 pid;
  cells(centred(uPointer) * scale, pid);
  float picked = (id == pid ? 1.0 : 0.0) * uHover;
  vec3 fill = mix(uBg * 1.2, ramp(hash12(id)), 0.22 + picked * 0.5);
  fill *= 0.75 + 0.25 * smoothstep(0.8, 0.0, c.x);
  float seam = smoothstep(0.06, 0.0, c.y);
  vec3 color = mix(fill, mix(uColor1, vec3(1.0), 0.2), seam * 0.85) + exp(-c.y * 18.0) * uColor0 * 0.35;
  gl_FragColor = vec4(color, 1.0);
}`

export function createVoronoi(options: ThreeEffectOptions = {}) {
  return threeEffect('voronoi', fullscreenShader(FRAGMENT), options)
}
