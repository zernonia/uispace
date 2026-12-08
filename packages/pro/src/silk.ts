// Silk: draped satin with long folds that drift and slide, lit with a sharp satin highlight
// running along each fold. The pointer presses a soft dent into the fabric; holding down
// sends a wave through it.
import { threeEffect, fullscreenShader, type ThreeEffectOptions } from './three/effect'

const FRAGMENT = /* glsl */ `
varying vec2 vUv;
float drape(vec2 p) {
  float t = uTime * 0.18;
  // Warp the space slowly, then lay long diagonal folds across it: fabric hangs in one
  // dominant direction, with the folds bending around each other.
  vec2 q = p + 0.55 * vec2(snoise(vec3(p * 0.55, t)), snoise(vec3(p * 0.55 + 7.3, t)));
  float a = q.x * 2.3 + q.y * 0.9;
  float h = sin(a + sin(q.y * 1.4 + t * 2.0) * 1.3) * 0.55;
  h += sin(a * 1.7 - q.y * 0.6 + t * 1.5) * 0.12;
  h += snoise(vec3(q * 1.2, t * 1.3)) * 0.03;
  vec2 aim = centred(uPointer) * 2.2;
  float d = length(p - aim);
  h -= exp(-d * d * 2.2) * 0.55 * uHover;
  h += sin(d * 6.0 - uTime * 7.0) * exp(-d * 0.9) * 0.16 * uPress;
  return h;
}
void main() {
  vec2 p = centred(vUv) * 2.2;
  float e = 0.012;
  float h = drape(p);
  vec2 g = vec2(drape(p + vec2(e, 0.0)) - h, drape(p + vec2(0.0, e)) - h) / e;
  vec3 n = normalize(vec3(-g * 0.55, 1.0));
  vec3 view = vec3(0.0, 0.0, 1.0);
  vec3 light = normalize(vec3(-0.55, 0.65, 0.55));
  // Satin: a broad soft lobe plus a tight one, both stretched along the fold (Kajiya-Kay
  // style, using the fold direction as the thread tangent).
  vec3 tangent = normalize(vec3(-g.y, g.x, 0.0) + vec3(0.0, 0.0, 0.001));
  vec3 hv = normalize(light + view);
  float th = dot(tangent, hv);
  float aniso = sqrt(max(0.0, 1.0 - th * th));
  float broad = pow(aniso, 4.0);
  float tight = pow(aniso, 36.0);
  float wrap = clamp(dot(n, light) * 0.6 + 0.4, 0.0, 1.0);
  float shade = smoothstep(-0.7, 0.7, h);
  vec3 deep = mix(uBg, uColor0 * 0.35, 0.65);
  vec3 cloth = mix(deep, uColor0, wrap * wrap * (0.45 + shade * 0.4));
  vec3 color = cloth + broad * mix(uColor0, uColor1, 0.55) * 0.55 + tight * mix(vec3(1.0), uColor1, 0.35) * 0.6;
  // Folds turning away from the viewer fall into shadow.
  color *= mix(0.35, 1.0, pow(n.z, 3.0));
  gl_FragColor = vec4(color, 1.0);
}`

export function createSilk(options: ThreeEffectOptions = {}) {
  return threeEffect('silk', fullscreenShader(FRAGMENT), options)
}
