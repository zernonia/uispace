// Julia fractal: an endlessly shifting Julia set. Its constant sways along an arc; hover
// and the pointer takes over the constant, reshaping the whole set. Holding down zooms in.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
uniform float uZoom;
void main() {
  vec2 z = centred(vUv) * 3.0 / uZoom;
  // Left alone it sways through the stretch of the loop with the lightning and the spirals.
  float t = 2.66 + 0.3 * cos(uTime * 0.12);
  vec2 drift = 0.76 * vec2(cos(t), sin(t));
  // The pointer picks a constant near the edge of the Mandelbrot set, where Julia sets are richest.
  float pa = uPointer.x * TAU;
  vec2 c = mix(drift, (0.66 + uPointer.y * 0.2) * vec2(cos(pa), sin(pa)), uHover);
  float n = 0.0;
  float escaped = 0.0;
  for (int i = 0; i < 96; i++) {
    z = vec2(z.x * z.x - z.y * z.y, 2.0 * z.x * z.y) + c;
    if (dot(z, z) > 64.0) { escaped = 1.0; break; }
    n += 1.0;
  }
  // Smooth iteration count, for bands without steps.
  float smoothN = n - log2(log2(max(dot(z, z), 1.0001))) + 4.0;
  float k = smoothN / 96.0;
  vec3 color = escaped > 0.5 ? loopRamp(k * 3.0 + uTime * 0.03) * (0.25 + pow(k, 0.5) * 1.1) : mix(uBg, uColor0, 0.25 + 0.2 * sin(length(z) * 6.0 + uTime));
  color = mix(uBg, color, smoothstep(0.0, 0.08, k) + (1.0 - escaped));
  gl_FragColor = vec4(color, 1.0);
}`

export function createJuliaFractal(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'julia-fractal',
    (ctx) => {
      const zoom = { value: 1 }
      fullscreenShader(FRAGMENT, { uZoom: zoom })(ctx)
      return {
        update(dt) {
          const target = 1 + ctx.uniforms.uPress.value * 2.5
          zoom.value += (target - zoom.value) * (1 - Math.exp(-dt * 3))
        },
      }
    },
    options,
  )
}
