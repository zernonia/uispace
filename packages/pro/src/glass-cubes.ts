// Glass cubes: a cloud of rounded glass cubes tumbling slowly, catching studio light along
// their edges. They drift away from the pointer; a click scatters them and they settle back.
import { InstancedMesh, BoxGeometry, Object3D, Vector3 } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uispace/scenes/three/effect'

const COUNT = 46

const VERTEX = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
varying vec3 vLocal;
void main() {
  vLocal = position;
  vec4 world = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * mat3(instanceMatrix) * normal);
  vView = normalize(-world.xyz);
  gl_Position = projectionMatrix * world;
}`

const FRAGMENT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
varying vec3 vLocal;
vec3 studio(vec3 d) {
  vec3 c = mix(uBg * 0.6, mix(uColor0, uColor2, 0.5), smoothstep(-0.4, 0.9, d.y));
  c += smoothstep(0.86, 0.99, dot(d, normalize(vec3(-0.4, 0.8, 0.4)))) * 1.4;
  c += smoothstep(0.9, 0.995, dot(d, normalize(vec3(0.9, 0.1, 0.3)))) * uColor1 * 1.3;
  return c;
}
void main() {
  vec3 n = normalize(vNormal);
  float fres = pow(1.0 - max(dot(n, vView), 0.0), 3.0);
  // Bright edges where two faces meet.
  vec3 a = abs(vLocal) / 0.5;
  float edge = smoothstep(0.86, 0.98, max(min(a.x, a.y), max(min(a.y, a.z), min(a.x, a.z))));
  vec3 refr = studio(refract(-vView, n, 0.7)) * mix(uColor0, uColor1, 0.5);
  vec3 tint = mix(uColor0, uColor1, clamp(vLocal.y + 0.5, 0.0, 1.0));
  vec3 color = refr * 0.7 + tint * (0.35 + fres * 0.5) + studio(reflect(-vView, n)) * (0.2 + fres) + edge * mix(uColor1, vec3(1.0), 0.6) * 0.8;
  gl_FragColor = vec4(color, 0.6 + fres * 0.35 + edge * 0.3);
}`

export function createGlassCubes(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'glass-cubes',
    (ctx) => {
      const mesh = new InstancedMesh(new BoxGeometry(1, 1, 1), material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, {}, { depthWrite: false }), COUNT)
      mesh.frustumCulled = false
      ctx.scene.add(mesh)
      const home = Array.from({ length: COUNT }, () => new Vector3((Math.random() - 0.5) * 7, (Math.random() - 0.5) * 3.6, (Math.random() - 0.5) * 3 - 0.5))
      const pos = home.map((h) => h.clone())
      const vel = home.map(() => new Vector3())
      const spin = home.map(() => new Vector3(Math.random(), Math.random(), Math.random()).subScalar(0.5))
      const size = home.map(() => 0.25 + Math.random() * 0.45)
      const dummy = new Object3D()
      const cursor = new Vector3()
      const away = new Vector3()
      return {
        update(dt, t) {
          const u = ctx.uniforms
          const h = Math.tan((ctx.camera.fov * Math.PI) / 360) * ctx.camera.position.z
          cursor.set((u.uPointer.value.x - 0.5) * 2 * h * ctx.aspect, (u.uPointer.value.y - 0.5) * 2 * h, 0)
          for (let i = 0; i < COUNT; i++) {
            // A spring home, a push away from the pointer, a little damping.
            vel[i].addScaledVector(away.copy(home[i]).sub(pos[i]), dt * 3)
            away.copy(pos[i]).sub(cursor).setZ(0)
            const d = away.length()
            if (d < 1.6) vel[i].addScaledVector(away.normalize(), (1.6 - d) * dt * 14 * u.uHover.value)
            vel[i].multiplyScalar(Math.exp(-dt * 2.4))
            pos[i].addScaledVector(vel[i], dt)
            dummy.position.copy(pos[i])
            dummy.position.y += Math.sin(t * 0.6 + i) * 0.08
            dummy.rotation.set(spin[i].x * t + i, spin[i].y * t, spin[i].z * t)
            dummy.scale.setScalar(size[i])
            dummy.updateMatrix()
            mesh.setMatrixAt(i, dummy.matrix)
          }
          mesh.instanceMatrix.needsUpdate = true
        },
        press() {
          for (let i = 0; i < COUNT; i++) vel[i].add(new Vector3().copy(pos[i]).sub(cursor).normalize().multiplyScalar(6 + Math.random() * 4))
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1 ? 5 / aspect : 5
        },
      }
    },
    options,
  )
}
