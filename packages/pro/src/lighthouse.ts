// Lighthouse: a striped lighthouse on a rock at night, its beam sweeping through sea spray
// over a rolling dark sea. The pointer turns the view; a click makes the lamp flash.
import { Mesh, CylinderGeometry, ConeGeometry, Group, PlaneGeometry, DodecahedronGeometry, AdditiveBlending, DoubleSide } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'
import { shade, backdrop, surface } from '@uiverse/scenes/three/shade'

const SKY = /* glsl */ `
varying vec2 vUv;
void main() {
  vec2 p = centred(vUv);
  vec3 c = mix(mix(uColor0, uBg, 0.55), uBg * 0.6, smoothstep(-0.1, 0.5, p.y));
  float stars = step(0.995, hash12(floor(vUv * uResolution / 2.0))) * smoothstep(0.0, 0.3, p.y);
  float cloud = smoothstep(0.1, 0.7, fbm(vec3(p * vec2(1.5, 4.0) + vec2(uTime * 0.02, 0.0), 2.0)));
  c = mix(c + stars * 0.5, mix(uColor0, uBg, 0.4) * 0.8, cloud * 0.6);
  gl_FragColor = vec4(c, 1.0);
}`

const SEA_VERTEX = /* glsl */ `
varying vec3 vWorld;
varying float vH;
float sea(vec2 p) { return sin(p.x * 0.6 + uTime * 1.1) * 0.18 + sin(p.y * 0.9 - uTime * 0.8 + p.x * 0.3) * 0.14 + snoise(vec3(p * 0.4, uTime * 0.3)) * 0.2; }
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  w.y += sea(w.xz);
  vH = sea(w.xz);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`

const SEA = /* glsl */ `
uniform float uBeam;
uniform float uFlash;
varying vec3 vWorld;
varying float vH;
void main() {
  vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
  vec3 c = mix(uBg * 0.5, mix(uColor0, uBg, 0.5), smoothstep(-0.3, 0.4, vH));
  // Where the beam touches the water.
  vec2 dir = vec2(cos(uBeam), sin(uBeam));
  vec2 rel = vWorld.xz - vec2(0.0, 0.0);
  float along = dot(normalize(rel), dir);
  float lit = smoothstep(0.96, 1.0, along) * smoothstep(20.0, 2.0, length(rel));
  c += mix(uColor2, vec3(1.0, 0.95, 0.8), 0.6) * lit * (0.5 + uFlash) * (0.5 + max(n.y, 0.0));
  c += pow(max(vH, 0.0) * 2.5, 4.0) * 0.4;
  float far = smoothstep(6.0, 30.0, length(vWorld - cameraPosition));
  c = mix(c, mix(uColor0, uBg, 0.55), far);
  gl_FragColor = vec4(c, 1.0);
}`

const BEAM_VERTEX = /* glsl */ `
varying float vAlong;
varying vec3 vWorld;
void main() {
  vAlong = position.y;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`
const BEAM = /* glsl */ `
uniform float uFlash;
varying float vAlong;
varying vec3 vWorld;
void main() {
  float t = clamp(vAlong / 14.0 + 0.5, 0.0, 1.0);
  float spray = fbm(vec3(vWorld * 0.6 + vec3(uTime * 0.4, 0.0, 0.0))) * 0.5 + 0.5;
  float a = (1.0 - t) * (0.12 + spray * 0.18) * (0.7 + uFlash * 1.5);
  gl_FragColor = vec4(mix(uColor2, vec3(1.0, 0.95, 0.8), 0.6) * a, a);
}`

export function createLighthouse(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'lighthouse',
    (ctx) => {
      backdrop(ctx, SKY)
      const beam = { value: 0 }
      const flash = { value: 0 }
      const sea = new Mesh(new PlaneGeometry(80, 80, 160, 160), material(ctx, { vertex: SEA_VERTEX, fragment: SEA }, { uBeam: beam, uFlash: flash }, { transparent: false }))
      sea.rotation.x = -Math.PI / 2
      ctx.scene.add(sea)
      const rock = new Mesh(new DodecahedronGeometry(1.6, 1), shade(ctx, { color: 'mix(uBg, uColor0, 0.25) * 1.3', flat: true, spec: 0.05 }))
      rock.scale.set(1.3, 0.6, 1.1)
      rock.position.y = -0.2
      ctx.scene.add(rock)
      const tower = new Group()
      const body = new Mesh(new CylinderGeometry(0.42, 0.62, 3.6, 32), shade(ctx, { color: 'mix(vec3(0.95), vec3(0.75, 0.12, 0.1), step(0.5, fract(vLocal.y * 0.7 + 0.1)))', spec: 0.2 }))
      body.position.y = 2.2
      const gallery = new Mesh(new CylinderGeometry(0.62, 0.62, 0.12, 32), shade(ctx, { color: 'vec3(0.1)' }))
      gallery.position.y = 4.05
      const lantern = new Mesh(new CylinderGeometry(0.34, 0.34, 0.5, 16), shade(ctx, { color: 'vec3(1.0, 0.9, 0.6)', emit: 'vec3(1.0, 0.85, 0.5) * (0.8 + uFlash)', head: 'uniform float uFlash;' }, { uFlash: flash }))
      lantern.position.y = 4.37
      const roof = new Mesh(new ConeGeometry(0.46, 0.5, 16), shade(ctx, { color: 'vec3(0.12)' }))
      roof.position.y = 4.87
      tower.add(body, gallery, lantern, roof)
      ctx.scene.add(tower)
      // The beam: a long open cone lying on its side, turning about the tower.
      const cone = new ConeGeometry(1.4, 14, 32, 1, true)
      cone.translate(0, -7, 0)
      cone.rotateZ(Math.PI / 2)
      const ray = new Mesh(cone, material(ctx, { vertex: BEAM_VERTEX, fragment: BEAM }, { uFlash: flash }, { blending: AdditiveBlending, depthWrite: false, side: DoubleSide }))
      ray.position.y = 4.37
      ctx.scene.add(ray)
      let view = 0
      return {
        update(dt, t) {
          const u = ctx.uniforms
          beam.value = t * 0.6
          ray.rotation.y = -beam.value
          flash.value *= Math.exp(-dt * 2.5)
          flash.value = Math.max(flash.value, u.uPress.value * 0.8)
          view += ((u.uPointer.value.x - 0.5) * 1.4 * u.uHover.value - view) * (1 - Math.exp(-dt * 2))
          ctx.camera.position.set(Math.sin(view + 0.5) * 12, 3 + (u.uPointer.value.y - 0.5) * 1.5, Math.cos(view + 0.5) * 12)
          ctx.camera.lookAt(0, 2.4, 0)
        },
        press() {
          flash.value = 1.5
        },
      }
    },
    options,
  )
}
