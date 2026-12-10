// Code rain: columns of flickering glyphs falling at their own pace, each led by a bright
// head. Columns near the pointer glow brighter; holding down floods the screen.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
float glyph(vec2 cell, vec2 f) {
  // A procedural 5x7 glyph: random bits inside a margin, so each cell reads as a character.
  vec2 g = floor(f * vec2(5.0, 7.0));
  if (f.x < 0.1 || f.x > 0.9 || f.y < 0.08 || f.y > 0.92) return 0.0;
  float flip = floor(uTime * (1.0 + hash12(cell) * 4.0) + hash12(cell + 5.0) * 10.0);
  return step(0.55, hash12(g + cell * 7.13 + flip * 1.7));
}
void main() {
  // About 20 rows of glyphs, whatever the size.
  float rows = 20.0;
  vec2 px = vUv * vec2(rows * 1.1 * uResolution.x / uResolution.y, rows);
  vec2 cell = floor(px);
  vec2 f = fract(px);
  float col = cell.x;
  float speed = 0.25 + hash12(vec2(col, 1.0)) * 0.55 + uPress * 0.8;
  float head = fract(-uTime * speed * 0.5 + hash12(vec2(col, 9.0))) * (rows + 18.0) - 9.0;
  float behind = cell.y - head;          // rows above the head (the trail)
  float trail = behind >= 0.0 ? exp(-behind * (0.11 - uPress * 0.07)) : 0.0;
  float lead = behind >= 0.0 && behind < 1.0 ? 1.0 : 0.0;
  float near = exp(-abs(vUv.x - uPointer.x) * 12.0) * uHover;
  float g = glyph(cell, f);
  vec3 tint = mix(uColor0, uColor1, hash12(vec2(col, 3.0)) * 0.6 + near * 0.4);
  vec3 color = uBg * 0.7;
  color += tint * g * trail * (1.3 + near * 1.2);
  color += mix(tint, vec3(1.0), 0.75) * g * lead * 1.4;
  color += tint * 0.04 * trail;
  gl_FragColor = vec4(color, 1.0);
}`

export function createCodeRain(options: ThreeEffectOptions = {}) {
  return threeEffect('code-rain', fullscreenShader(FRAGMENT), options)
}
