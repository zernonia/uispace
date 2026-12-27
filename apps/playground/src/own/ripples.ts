import { shaderBackground, HEADER } from '@uispace/scenes/shader-background'

// HEADER declares what every shader gets: uv, size, time, pointer, hover, color and bg.
const FRAGMENT = HEADER + `
void main() {
  vec2 shape = vec2(size.x / size.y, 1.0);
  float near = distance(uv * shape, pointer * shape);
  float far = distance(uv * shape, vec2(0.15, 0.1) * shape);
  float wave = sin(near * 34.0 - time * 1.6) + sin(far * 26.0 - time * 1.1);
  float line = smoothstep(0.75, 0.8, wave);
  float glow = exp(-near * near * 9.0) * hover;
  outColor = vec4(mix(bg, color, line * (0.35 + 0.65 * glow) + glow * 0.12), 1.0);
}`

// Draws on <canvas data-slot="ripples-canvas"> inside the element you mount it on.
export const createRipples = (options: { color?: string } = {}) => shaderBackground('ripples-canvas', FRAGMENT, options)
