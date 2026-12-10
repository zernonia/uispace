// Wave lines: rows of fine lines that undulate slowly and bunch up around the pointer.
import { shaderBackground, HEADER } from './shader-background'

const FRAGMENT = HEADER + `
void main() {
  vec2 p = uv;
  float aspect = size.x / size.y;
  vec2 d = (p - pointer) * vec2(aspect, 1.0);
  float near = exp(-dot(d, d) * 14.0) * hover;
  // Each line is a level of this height field: slow sines, plus a bulge at the pointer.
  float h = p.y
    + 0.035 * sin(p.x * 6.0 + time * 0.7)
    + 0.025 * sin(p.x * 11.0 - time * 0.45 + p.y * 4.0)
    + near * 0.06 * sin(time * 2.0 + p.x * 20.0);
  float lines = 22.0;
  float f = fract(h * lines);
  float w = fwidth(h * lines);
  float line = 1.0 - smoothstep(0.0, w * 1.6, min(f, 1.0 - f));
  float glow = 0.35 + 0.65 * smoothstep(0.0, 1.0, p.x) * 0.6 + near;
  vec3 col = mix(bg, color, line * clamp(glow, 0.0, 1.0));
  outColor = vec4(col, 1.0);
}`

export const createWaveLines = (options: { color?: string } = {}) => shaderBackground('wave-lines-canvas', FRAGMENT, options)
