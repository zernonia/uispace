// Rain glass: raindrops on a window at night, city lights blurred behind. Drops slide down
// leaving trails, and each one is a tiny lens showing the lights sharp. The pointer wipes
// the mist away; holding down brings heavier rain.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
vec3 lights(vec2 p, float blur) {
  // Bokeh: soft discs of the palette, sharper when seen through a drop.
  vec3 c = mix(uBg, uColor0 * 0.25, smoothstep(-0.6, 0.6, p.y));
  for (int i = 0; i < 12; i++) {
    float fi = float(i);
    vec2 o = hash22(vec2(fi, 3.0)) - 0.5;
    vec2 at = vec2(o.x * 1.8, o.y * 1.0) + vec2(sin(uTime * 0.05 + fi) * 0.05, 0.0);
    float r = 0.05 + hash12(vec2(fi, 7.0)) * 0.08;
    float d = length(p - at);
    float disc = smoothstep(r + blur, r - blur, d);
    c += (fi < 4.0 ? uColor1 : fi < 8.0 ? uColor2 : mix(uColor0, vec3(1.0), 0.4)) * disc * 0.35;
  }
  return c;
}
// One layer of drops: returns the lens offset (xy) and how much drop there is (z).
vec3 drops(vec2 uv, float t, float scale) {
  vec2 aspect = vec2(2.0, 1.0);
  vec2 g = uv * scale * aspect;
  g.y += t * 0.25;
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  float n = hash12(id);
  // The drop slides down its cell in bursts, wobbling sideways.
  float slide = fract(t * (0.15 + n * 0.1) + n);
  float y = -0.45 + 0.9 * (1.0 - smoothstep(0.0, 1.0, slide));
  float x = (n - 0.5) * 0.6 + sin(y * 9.0 + n * 20.0) * 0.06;
  vec2 d = (f - vec2(x, y)) / aspect;
  float drop = smoothstep(0.06, 0.035, length(d));
  // A trail of small beads above it.
  vec2 tp = vec2((f.x - x) / aspect.x, fract(f.y * 7.0) - 0.5);
  float trail = smoothstep(0.03, 0.015, length(tp * vec2(1.0, 0.28))) * step(y, f.y) * smoothstep(0.5, -0.2, f.y - y) * 0.8;
  float m = max(drop, trail);
  return vec3(d * m * 9.0, m);
}
void main() {
  vec2 p = centred(vUv);
  float t = uTime * (1.0 + uPress * 1.5);
  vec3 a = drops(vUv, t, 4.0);
  vec3 b = drops(vUv + 0.37, t * 1.2, 7.0);
  float wet = max(a.z, b.z);
  vec2 lens = a.xy + b.xy;
  // Mist on the glass, wiped where the pointer has been (eased, so it lingers).
  float wipe = smoothstep(0.2, 0.0, length(p - centred(uPointer))) * uHover;
  float mist = clamp(1.0 - wet - wipe, 0.0, 1.0);
  vec3 sharp = lights(p - lens * 0.4, 0.006);
  vec3 soft = lights(p, 0.06) * 0.8 + 0.03;
  vec3 color = mix(sharp, soft, mist);
  color += wet * 0.05;
  gl_FragColor = vec4(color, 1.0);
}`

export function createRainGlass(options: ThreeEffectOptions = {}) {
  return threeEffect('rain-glass', fullscreenShader(FRAGMENT), options)
}
