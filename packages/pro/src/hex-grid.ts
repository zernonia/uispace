// Hex grid: a honeycomb of cells that light up in slow waves. Cells around the pointer rise
// into a glow; a press sends a shockwave rippling out through the grid.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const FRAGMENT = /* glsl */ `
uniform vec3 uPulse;   // x, y (centred units), seconds since the press
varying vec2 vUv;
float hexDist(vec2 p) {
  p = abs(p);
  return max(dot(p, normalize(vec2(1.0, 1.7320508))), p.x);
}
void main() {
  float scale = 11.0;
  vec2 p = centred(vUv);
  vec2 uv = p * scale;
  vec2 r = vec2(1.0, 1.7320508);
  vec2 h = r * 0.5;
  vec2 a = mod(uv, r) - h;
  vec2 b = mod(uv - h, r) - h;
  vec2 gv = dot(a, a) < dot(b, b) ? a : b;
  vec2 id = (uv - gv) / scale;
  float edge = 0.5 - hexDist(gv);
  float w = fwidth(uv.x);
  float border = smoothstep(w * 1.5, 0.0, edge - 0.02);
  float wave = 0.5 + 0.5 * sin(dot(id, vec2(3.0, 2.0)) * 3.0 - uTime * 1.2 + hash12(id * 50.0) * 2.0);
  float near = exp(-length(id - centred(uPointer)) * 9.0) * uHover;
  float ring = uPulse.z < 3.0 ? exp(-abs(length(id - uPulse.xy) - uPulse.z * 0.6) * 30.0) * (1.0 - uPulse.z / 3.0) : 0.0;
  float lit = wave * 0.25 + near * 1.1 + ring * 1.2;
  vec3 tint = mix(uColor0, uColor1, clamp(near + ring, 0.0, 1.0));
  vec3 fill = mix(uBg * 1.1, tint, lit * 0.55) * (0.85 + 0.15 * smoothstep(0.0, 0.4, edge));
  vec3 color = fill + tint * border * (0.35 + lit * 1.2);
  gl_FragColor = vec4(color, 1.0);
}`

export function createHexGrid(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'hex-grid',
    (ctx) => {
      const pulse = { value: { x: 0, y: 0, z: 9 } }
      fullscreenShader(FRAGMENT, { uPulse: pulse })(ctx)
      return {
        update(dt) {
          pulse.value = { ...pulse.value, z: pulse.value.z + dt }
        },
        press() {
          pulse.value = { x: (ctx.pointer.tx - 0.5) * ctx.aspect, y: ctx.pointer.ty - 0.5, z: 0 }
        },
      }
    },
    options,
  )
}
