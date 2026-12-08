// Black hole: a glowing accretion disk wrapped around an event horizon, its far side lensed
// up over the top, stars bending around the edge. The pointer drags the hole across the sky;
// holding down feeds it and it grows.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from './three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
vec3 sky(vec2 q) {
  // Stars on a jittered grid, plus a faint nebula.
  vec3 c = uBg * 0.6 + ramp(clamp(fbm(vec3(q * 1.5, 1.0)) * 0.8 + 0.5, 0.0, 1.0)) * 0.08;
  for (int i = 0; i < 2; i++) {
    float s = 28.0 + float(i) * 23.0;
    vec2 cell = floor(q * s);
    vec2 o = hash22(cell + float(i) * 17.0);
    float d = length(fract(q * s) - o);
    float b = step(0.82, hash12(cell + 3.1 + float(i)));
    c += b * smoothstep(0.09, 0.0, d) * (0.6 + 0.4 * sin(uTime * 2.0 + o.x * 40.0));
  }
  return c;
}
void main() {
  vec2 p = centred(vUv) * 0.62;
  p -= centred(uPointer) * 0.22 * uHover;
  float rs = 0.085 + uPress * 0.035;
  float r = length(p);
  // Gravitational lensing: background light bends around the hole.
  vec2 q = p * (1.0 - (rs * rs * 2.2) / max(r * r, 1e-4));
  vec3 color = sky(q + vec2(uTime * 0.004, 0.0));
  // The disk, tilted toward us: squash y.
  vec2 d = vec2(p.x, p.y / 0.26);
  float dr = length(d);
  float a = atan(d.y, d.x);
  float swirl = fbm(vec3(cos(a) * dr * 6.0, sin(a) * dr * 6.0, uTime * 0.25) + vec3(0.0, 0.0, -uTime * 0.3 / max(dr, 0.05)));
  float band = smoothstep(rs * 1.5, rs * 2.0, dr) * smoothstep(rs * 5.2, rs * 2.6, dr);
  // Doppler beaming: the side rotating toward us is brighter.
  float beam = 0.55 + 0.45 * (-d.x / max(dr, 1e-3));
  vec3 hot = mix(uColor1, vec3(1.0), smoothstep(rs * 3.2, rs * 1.6, dr));
  vec3 disk = hot * band * (0.55 + swirl * 0.9) * beam * 1.6;
  // The far half of the disk, lensed into an arc over the top of the hole.
  float arcR = rs * 1.75;
  float arc = smoothstep(rs * 0.55, 0.0, abs(r - arcR)) * smoothstep(-0.02, 0.05, p.y) * 0.9;
  vec3 back = mix(uColor0, uColor1, 0.5) * arc * (0.7 + 0.3 * swirl);
  float photon = exp(-abs(r - rs * 1.08) * 160.0) * 0.8;
  float shadow = smoothstep(rs * 1.02, rs * 0.95, r);
  color = color * (1.0 - shadow) + back + photon * mix(uColor1, vec3(1.0), 0.5);
  // The front of the disk passes in front of the shadow.
  float front = step(p.y, 0.0);
  color = mix(color + disk * (1.0 - front), color * (1.0 - band * 0.8) + disk, front);
  gl_FragColor = vec4(color, 1.0);
}`

export function createBlackHole(options: ThreeEffectOptions = {}) {
  return threeEffect('black-hole', fullscreenShader(FRAGMENT), options)
}
