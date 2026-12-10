// Neon grid: a glowing floor grid running to the horizon. The grid lights up around the
// pointer, and a press sends a ring of light racing outward across it.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from './three/effect'

const FRAGMENT = /* glsl */ `
uniform vec3 uPulse;   // floor x, floor z, seconds since the press
uniform float uTravel;
varying vec2 vUv;
vec2 floorAt(vec2 screen) {
  // A camera 1 unit above an endless floor, looking at the horizon (screen y = 0.18).
  float y = screen.y - 0.18;
  return vec2(screen.x / -y, 1.0 / -y);
}
void main() {
  vec2 s = centred(vUv);
  float horizon = s.y - 0.18;
  vec3 color = uBg;
  // Sky: a soft band of colour above the horizon.
  color += uColor2 * exp(-max(horizon, 0.0) * 9.0) * 0.45;
  if (horizon < -0.002) {
    vec2 f = floorAt(s);
    vec2 g = vec2(f.x, f.y + uTravel);
    vec2 w = fwidth(g);
    vec2 cell = abs(fract(g) - 0.5);
    float lines = max(smoothstep(0.5 - w.x * 1.5, 0.5, cell.x), smoothstep(0.5 - w.y * 1.5, 0.5, cell.y));
    vec2 aim = floorAt(centred(vec2(uPointer.x, min(uPointer.y, 0.6))));
    float near = exp(-length(f - aim) * 0.55) * uHover;
    float ring = uPulse.z < 4.0 ? exp(-abs(length(f - uPulse.xy) - uPulse.z * 6.0) * 1.5) * (1.0 - uPulse.z / 4.0) : 0.0;
    vec3 glow = mix(uColor0, uColor1, near + ring);
    float fade = exp(-f.y * 0.06);
    color += glow * lines * (0.35 + near * 1.6 + ring * 2.0) * fade;
    color += glow * (near * 0.12 + ring * 0.15) * fade;
  }
  color += uColor1 * exp(-abs(horizon) * 160.0) * 0.8;
  gl_FragColor = vec4(color, 1.0);
}`

export function createNeonGrid(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'neon-grid',
    (ctx) => {
      const pulse = { value: { x: 0, y: 0, z: 9 } }
      const travel = { value: 0 }
      fullscreenShader(FRAGMENT, { uPulse: pulse, uTravel: travel })(ctx)
      return {
        update(dt) {
          if (ctx.uniforms.uTime.value !== 0) travel.value += dt * 0.6
          pulse.value = { ...pulse.value, z: pulse.value.z + dt }
        },
        press() {
          const sx = (ctx.pointer.tx - 0.5) * ctx.aspect
          const y = Math.min(ctx.pointer.ty - 0.5, 0.1) - 0.18
          pulse.value = { x: sx / -y, y: 1 / -y, z: 0 }
        },
      }
    },
    options,
  )
}
