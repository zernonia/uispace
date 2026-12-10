// Halftone: a field of print dots whose size follows a slow gradient and swells into a
// bright lens around the pointer.
import { shaderBackground, HEADER } from './shader-background'

const FRAGMENT = HEADER + `
void main() {
  float cell = 9.0 * (size.y / 400.0 + 0.6);
  vec2 px = uv * size;
  // Rotated grid, like a print screen.
  float a = 0.5;
  mat2 rot = mat2(cos(a), -sin(a), sin(a), cos(a));
  vec2 g = rot * px / cell;
  vec2 c = fract(g) - 0.5;
  vec2 centre = (inverse(rot) * (floor(g) + 0.5)) * cell / size;
  float tone = 0.35 + 0.3 * sin(centre.x * 3.0 + time * 0.4) * cos(centre.y * 2.4 - time * 0.3);
  vec2 d = (centre - pointer) * vec2(size.x / size.y, 1.0);
  tone += exp(-dot(d, d) * 18.0) * 0.55 * hover;
  float r = sqrt(clamp(tone, 0.0, 1.0)) * 0.55;
  float dist = length(c);
  float dot_ = 1.0 - smoothstep(r - 0.06, r + 0.02, dist);
  outColor = vec4(mix(bg, color, dot_), 1.0);
}`

export const createHalftone = (options: { color?: string } = {}) => shaderBackground('halftone-canvas', FRAGMENT, options)
