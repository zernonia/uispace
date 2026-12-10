// Warp tunnel: a ribbed tunnel of light rushing toward the viewer. The pointer bends the
// vanishing point; holding down pushes to warp speed.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'

const FRAGMENT = /* glsl */ `
uniform float uTravel;
varying vec2 vUv;
void main() {
  vec2 p = centred(vUv);
  vec2 bend = (uPointer - 0.5) * vec2(uResolution.x / uResolution.y, 1.0) * 0.6;
  p -= bend * (1.0 - length(p));
  float r = length(p);
  float a = atan(p.y, p.x);
  float depth = 0.35 / max(r, 0.001);
  float z = depth + uTravel;
  float ribs = smoothstep(0.82, 1.0, sin(z * 6.0) * 0.5 + 0.5);
  float streaks = smoothstep(0.6, 1.0, snoise(vec3(cos(a) * 3.0, sin(a) * 3.0, z * 0.6)) * 0.5 + 0.5);
  float stretch = 1.0 + uPress * 6.0;
  streaks = pow(streaks, 1.0 / stretch);
  vec3 color = loopRamp(a / TAU + z * 0.05) * (ribs * 0.8 + streaks * 0.9);
  color *= smoothstep(0.0, 0.25, r);                       // dark core
  color += loopRamp(z * 0.1) * smoothstep(0.12, 0.0, r) * 0.6 * (0.5 + uPress);   // light at the end
  color = mix(uBg, color + uBg, clamp(r * 2.2, 0.0, 1.0) + 0.2);
  gl_FragColor = vec4(color, 1.0);
}`

export function createWarpTunnel(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'warp-tunnel',
    (ctx) => {
      const travel = { value: 0 }
      fullscreenShader(FRAGMENT, { uTravel: travel })(ctx)
      return {
        update(dt) {
          if (ctx.uniforms.uTime.value !== 0) travel.value += dt * (0.8 + ctx.uniforms.uPress.value * 5)
        },
      }
    },
    options,
  )
}
