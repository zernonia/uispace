// Orb: a glossy, slowly churning sphere (raymarched noise) that turns to face the pointer.
import { shaderBackground, HEADER } from '@uispace/scenes/shader-background'

const FRAGMENT = HEADER + `
float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float sdf(vec3 p) {
  return length(p) - 1.0 + 0.16 * noise(p * 2.2 + time * 0.35) + 0.06 * noise(p * 5.0 - time * 0.5);
}
void main() {
  vec2 q = (uv - 0.5) * vec2(size.x / size.y, 1.0) * 3.0 * max(1.0, 0.95 * size.y / size.x);
  vec2 look = (pointer - 0.5) * 0.9 * hover;
  // A perspective camera that drifts toward the pointer, always looking at the orb.
  vec3 ro = vec3(look * 2.0, 4.0);
  vec3 fw = normalize(-ro);
  vec3 rt = normalize(cross(fw, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(rt, fw);
  vec3 rd = normalize(fw * 3.2 + rt * q.x + up * q.y);
  float t = 0.0;
  float hit = 0.0;
  for (int i = 0; i < 64; i++) {
    float d = sdf(ro + rd * t);
    if (d < 0.002) { hit = 1.0; break; }
    t += d * 0.8;
    if (t > 8.0) break;
  }
  vec3 col = bg;
  if (hit > 0.5) {
    vec3 p = ro + rd * t;
    vec2 e = vec2(0.002, 0.0);
    vec3 n = normalize(vec3(sdf(p + e.xyy) - sdf(p - e.xyy), sdf(p + e.yxy) - sdf(p - e.yxy), sdf(p + e.yyx) - sdf(p - e.yyx)));
    vec3 light = normalize(vec3(0.5 + look.x, 0.8 + look.y, 0.6));
    float diff = max(dot(n, light), 0.0);
    float rim = pow(1.0 - max(dot(n, -rd), 0.0), 3.0);
    float spec = pow(max(dot(reflect(-light, n), -rd), 0.0), 40.0);
    col = color * (0.25 + 0.75 * diff) + rim * mix(color, vec3(1.0), 0.6) * 0.8 + spec * 0.6;
  } else {
    // A soft halo around the orb.
    col += color * 0.18 * exp(-max(length(q) - 1.0, 0.0) * 2.5);
  }
  outColor = vec4(col, 1.0);
}`

export const createOrb = (options: { color?: string } = {}) => shaderBackground('orb-canvas', FRAGMENT, options)
