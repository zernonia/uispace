// Ripple rings: a dark pool where every click drops a stone. Rings spread, cross and
// fade, and the surface catches the light where they meet; a slow drip keeps it alive.
import { Vector3 } from 'three'
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from './three/effect'

const DROPS = 8

const FRAGMENT = /* glsl */ `
uniform vec3 uDrops[${DROPS}];   // x, y (centred units), age in seconds
varying vec2 vUv;
float wave(vec2 p) {
  float h = 0.0;
  for (int i = 0; i < ${DROPS}; i++) {
    vec3 d = uDrops[i];
    float r = length(p - d.xy);
    float front = d.z * 0.35;
    float k = r - front;
    h += sin(k * 38.0) * exp(-k * k * 60.0) * exp(-d.z * 0.7) * smoothstep(0.0, 0.05, front);
  }
  vec2 aim = centred(uPointer);
  float r = length(p - aim);
  h += sin(r * 50.0 - uTime * 8.0) * exp(-r * 9.0) * 0.4 * uHover;
  return h;
}
void main() {
  vec2 p = centred(vUv);
  float e = 0.002;
  float h = wave(p);
  vec3 n = normalize(vec3(wave(p - vec2(e, 0.0)) - wave(p + vec2(e, 0.0)), wave(p - vec2(0.0, e)) - wave(p + vec2(0.0, e)), e * 18.0));
  vec3 light = normalize(vec3(-0.4, 0.5, 0.8));
  float spec = pow(max(dot(reflect(-light, n), vec3(0.0, 0.0, 1.0)), 0.0), 40.0);
  vec3 water = mix(uBg, uColor0 * 0.35, 0.5 + 0.5 * vUv.y);
  vec3 color = water + ramp(clamp(h * 0.5 + 0.5, 0.0, 1.0)) * abs(h) * 0.5 + spec * mix(vec3(1.0), uColor1, 0.3);
  gl_FragColor = vec4(color, 1.0);
}`

export function createRippleRings(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'ripple-rings',
    (ctx) => {
      const drops = Array.from({ length: DROPS }, () => new Vector3(0, 0, 99))
      let next = 0
      let drip = 0
      const drop = (x: number, y: number) => {
        drops[next].set(x, y, 0)
        next = (next + 1) % DROPS
      }
      fullscreenShader(FRAGMENT, { uDrops: { value: drops } })(ctx)
      // Two stones already in, so the first frame (the only one under reduced motion) shows rings.
      drop(-0.28, 0.08)
      drop(0.34, -0.12)
      drops[0].z = 1.1
      drops[1].z = 0.55
      return {
        update(dt) {
          for (const d of drops) d.z += dt
          if (ctx.uniforms.uTime.value === 0) return
          drip -= dt
          if (drip <= 0) {
            drip = 1.6 + Math.random() * 1.4
            drop((Math.random() - 0.5) * ctx.aspect * 0.8, (Math.random() - 0.5) * 0.8)
          }
        },
        press() {
          drop((ctx.pointer.tx - 0.5) * ctx.aspect, ctx.pointer.ty - 0.5)
        },
      }
    },
    options,
  )
}
