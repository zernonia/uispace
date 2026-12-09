// Shading shared by the composed Three.js scenes: a soft studio-lit material whose colour is a
// GLSL expression over the theme colours, so a scene is built from plain geometry and a few
// lines of colour. Works on meshes and instanced meshes alike.
import { DoubleSide, Mesh, PlaneGeometry, type ShaderMaterial } from 'three'
import { material, type EffectContext } from './effect'

const VERTEX = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
varying vec3 vWorld;
varying vec2 vUv;
varying vec3 vLocal;
void main() {
  vUv = uv;
  vLocal = position;
#ifdef USE_INSTANCING
  mat4 m = modelMatrix * instanceMatrix;
#else
  mat4 m = modelMatrix;
#endif
  vec4 world = m * vec4(position, 1.0);
  vWorld = world.xyz;
  vNormal = normalize(mat3(m) * normal);
  vec4 view = viewMatrix * world;
  vView = normalize(-view.xyz);
  gl_Position = projectionMatrix * view;
}`

export interface ShadeOptions {
  /** A GLSL vec3 expression for the base colour; may use vUv, vLocal, vWorld and the theme uniforms. */
  color: string
  /** Shininess highlight strength (0 for matte). */
  spec?: number
  /** A GLSL vec3 expression added unlit, for glowing parts. */
  emit?: string
  /** Opacity (below 1 makes it see-through). */
  alpha?: number
  /** Flat facets instead of smooth normals. */
  flat?: boolean
  double?: boolean
  /** Extra GLSL (uniform declarations, helpers) placed before main. */
  head?: string
}

export function shade(ctx: EffectContext, o: ShadeOptions, extra: Record<string, { value: unknown }> = {}): ShaderMaterial {
  const fragment = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
varying vec3 vWorld;
varying vec2 vUv;
varying vec3 vLocal;
${o.head ?? ''}
void main() {
  vec3 n = ${o.flat ? 'normalize(cross(dFdx(vWorld), dFdy(vWorld)))' : 'normalize(vNormal)'};
  ${o.double ? 'if (!gl_FrontFacing) n = -n;' : ''}
  vec3 v = normalize(cameraPosition - vWorld);
  vec3 key = normalize(vec3(-0.5, 0.8, 0.6));
  vec3 base = ${o.color};
  float diff = max(dot(n, key), 0.0);
  float fill = max(dot(n, normalize(vec3(0.7, 0.2, 0.4))), 0.0) * 0.25;
  float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);
  vec3 c = base * (0.22 + diff * 0.85 + fill) + rim * mix(uColor1, vec3(1.0), 0.4) * 0.25;
  c += pow(max(dot(reflect(-key, n), v), 0.0), 40.0) * ${(o.spec ?? 0.3).toFixed(3)};
  ${o.emit ? `c += ${o.emit};` : ''}
  gl_FragColor = vec4(c, ${(o.alpha ?? 1).toFixed(3)});
}`
  return material(ctx, { vertex: VERTEX, fragment }, extra, { transparent: (o.alpha ?? 1) < 1, depthWrite: (o.alpha ?? 1) >= 1, ...(o.double ? { side: DoubleSide } : {}) })
}

/** A full-screen backdrop drawn behind everything (added to the scene); `fragment` gets vUv. */
export function backdrop(ctx: EffectContext, fragment: string, extra: Record<string, { value: unknown }> = {}) {
  const mesh = new Mesh(new PlaneGeometry(2, 2), material(ctx, { vertex: `varying vec2 vUv;\nvoid main() { vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }`, fragment }, extra, { depthWrite: false, transparent: false }))
  mesh.frustumCulled = false
  mesh.renderOrder = -1
  ctx.scene.add(mesh)
  return mesh
}

/** A material with the scene's varyings (vWorld, vUv, vNormal, vView, vLocal) and a fragment of your own. */
export function surface(ctx: EffectContext, fragment: string, extra: Record<string, { value: unknown }> = {}, params: Record<string, unknown> = {}) {
  const head = 'varying vec3 vNormal;\nvarying vec3 vView;\nvarying vec3 vWorld;\nvarying vec2 vUv;\nvarying vec3 vLocal;\n'
  return material(ctx, { vertex: VERTEX, fragment: head + fragment }, extra, { transparent: false, ...params })
}
