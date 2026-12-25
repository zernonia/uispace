// Black hole: rays are bent around the hole as they march, so the accretion disk's far side
// shows up as an arc over the top and under the bottom of the shadow, with a thin photon ring
// at the edge and the side spinning toward us beamed brighter. The pointer tilts the view;
// holding down feeds it and the disk flares.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
const float INNER = 2.6;  // inner edge of the disk, in horizon radii
const float OUTER = 9.5;
vec3 stars(vec3 d) {
  vec2 s = vec2(atan(d.z, d.x), asin(clamp(d.y, -1.0, 1.0)));
  vec3 c = uBg * 0.5 + ramp(clamp(fbm(vec3(s * 1.4, 2.0)) * 0.7 + 0.45, 0.0, 1.0)) * 0.05;
  for (int i = 0; i < 2; i++) {
    float k = 34.0 + float(i) * 27.0;
    vec2 cell = floor(s * k);
    vec2 o = hash22(cell + float(i) * 13.0);
    float b = step(0.86, hash12(cell + 7.3 + float(i)));
    c += b * smoothstep(0.08, 0.0, length(fract(s * k) - o)) * (0.5 + 0.5 * o.y);
  }
  return c;
}
vec3 diskColor(float t) {
  // Hot and white near the inner edge, cooling to orange and deep red outside.
  vec3 c = mix(vec3(1.0, 0.98, 0.92), vec3(1.0, 0.62, 0.22), smoothstep(0.0, 0.35, t));
  c = mix(c, vec3(0.55, 0.12, 0.04), smoothstep(0.35, 1.0, t));
  return mix(c, c * (0.6 + uColor1), 0.18);
}
void main() {
  vec2 uv = centred(vUv) * max(1.0, uResolution.y / uResolution.x);
  vec2 tilt = (uPointer - 0.5) * uHover;
  float pitch = 0.16 + tilt.y * 0.22;
  float yaw = tilt.x * 0.5;
  vec3 ro = vec3(sin(yaw), 0.0, -cos(yaw)) * 19.5 * cos(pitch) + vec3(0.0, 19.5 * sin(pitch), 0.0);
  vec3 fw = normalize(-ro);
  vec3 rt = normalize(cross(vec3(0.0, 1.0, 0.0), fw));
  vec3 up = cross(fw, rt);
  vec3 rd = normalize(fw * 1.55 + uv.x * rt + uv.y * up);

  vec3 pos = ro;
  vec3 dir = rd;
  vec3 h = cross(pos, dir);
  float h2 = dot(h, h);
  vec3 col = vec3(0.0);
  float alpha = 0.0;
  bool captured = false;
  float feed = 1.0 + uPress * 0.9;
  for (int i = 0; i < 160; i++) {
    float r = length(pos);
    if (r < 1.0) { captured = true; break; }
    if (r > 26.0 && dot(pos, dir) > 0.0) break;
    float dt = clamp(0.09 * r, 0.03, 0.9);
    vec3 prev = pos;
    // Light bends toward the hole (the Schwarzschild orbit equation in Cartesian form).
    dir += -1.5 * h2 * pos / pow(r, 5.0) * dt;
    pos += dir * dt;
    if (prev.y * pos.y < 0.0) {
      vec3 hit = mix(prev, pos, prev.y / (prev.y - pos.y));
      float rr = length(hit.xz);
      if (rr > INNER && rr < OUTER) {
        float t = (rr - INNER) / (OUTER - INNER);
        float ang = atan(hit.z, hit.x);
        float spin = ang + uTime * 1.6 / pow(rr, 1.5) * 3.0;
        float streaks = fbm(vec3(cos(spin) * rr * 1.1, sin(spin) * rr * 1.1, rr * 0.6)) * 0.5 + 0.5;
        streaks *= 0.55 + 0.45 * sin(rr * 7.0 + fbm(vec3(spin * 2.0, rr, 0.0)) * 3.0);
        // Doppler beaming: material orbits counter-clockwise; the side coming at us brightens.
        vec3 v = normalize(vec3(-hit.z, 0.0, hit.x)) * sqrt(0.5 / rr);
        float D = 1.0 / max(1.0 - dot(v, -normalize(dir)) * 1.6, 0.25);
        float edge = smoothstep(0.0, 0.06, t) * smoothstep(1.0, 0.55, t);
        float bright = edge * (0.35 + streaks) * pow(D, 2.6) * (1.6 / (0.3 + t * 2.5)) * feed;
        float a = clamp(edge * (0.55 + 0.4 * streaks), 0.0, 1.0);
        col += (1.0 - alpha) * diskColor(t) * bright * a;
        alpha += (1.0 - alpha) * a;
        if (alpha > 0.98) break;
      }
    }
  }
  vec3 bg = captured ? vec3(0.0) : stars(normalize(dir));
  col += (1.0 - alpha) * bg;
  // Thin photon ring where rays skim the edge of the shadow.
  col = col / (1.0 + col * 0.35);
  col = pow(col, vec3(0.9));
  gl_FragColor = vec4(col, 1.0);
}`

export function createBlackHole(options: ThreeEffectOptions = {}) {
  return threeEffect('black-hole', fullscreenShader(FRAGMENT), options)
}
