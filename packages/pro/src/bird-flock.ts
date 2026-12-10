// Bird flock: a murmuration of paper birds wheeling through the sky, each flapping its own
// beat. The flock chases the pointer; a click startles it outward.
import { InstancedMesh, BufferGeometry, BufferAttribute, Object3D, Vector3, InstancedBufferAttribute, DoubleSide, Mesh, PlaneGeometry } from 'three'
import { threeEffect, material, type ThreeEffectOptions } from '@uiverse/scenes/three/effect'

const COUNT = 260

const VERTEX = /* glsl */ `
attribute float aPhase;
varying float vShade;
varying float vPhase;
void main() {
  vec3 p = position;
  // Wing tips (|x| > 0) flap up and down.
  float flap = sin(uTime * 14.0 + aPhase * 6.28) * abs(p.x) * 1.4;
  p.y += flap;
  vShade = 0.6 + 0.4 * (p.y + 0.3);
  vPhase = aPhase;
  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0);
}`

const FRAGMENT = /* glsl */ `
varying float vShade;
varying float vPhase;
void main() {
  vec3 c = mix(mix(uColor0, vec3(1.0), 0.75), mix(uColor1, vec3(1.0), 0.5), vPhase) * vShade;
  gl_FragColor = vec4(c, 1.0);
}`

const SKY = /* glsl */ `
varying vec2 vUv;
void main() {
  vec3 c = mix(mix(uColor2, uBg, 0.35), mix(uBg, uColor0, 0.25), vUv.y);
  c += mix(uColor1, vec3(1.0, 0.8, 0.6), 0.5) * exp(-pow(length((vUv - vec2(0.8, 0.15)) * vec2(1.6, 1.0)), 2.0) * 6.0) * 0.5;
  gl_FragColor = vec4(c, 1.0);
}`

export function createBirdFlock(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'bird-flock',
    (ctx) => {
      const backdrop = new Mesh(new PlaneGeometry(2, 2), material(ctx, { vertex: `varying vec2 vUv;\nvoid main() { vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }`, fragment: SKY }, {}, { depthWrite: false, transparent: false }))
      backdrop.frustumCulled = false
      backdrop.renderOrder = -1
      ctx.scene.add(backdrop)
      // A paper bird: a body and two wings as triangles.
      const bird = new BufferGeometry()
      bird.setAttribute('position', new BufferAttribute(new Float32Array([0, 0, 0.18, 0, 0, -0.12, -0.2, 0, -0.04, 0, 0, 0.18, 0.2, 0, -0.04, 0, 0, -0.12, 0, 0, 0.18, 0, -0.04, -0.1, 0, 0, -0.12]).map((v) => v * 0.55), 3))
      const phases = new Float32Array(COUNT).map(() => Math.random())
      bird.setAttribute('aPhase', new InstancedBufferAttribute(phases, 1))
      const flock = new InstancedMesh(bird, material(ctx, { vertex: VERTEX, fragment: FRAGMENT }, {}, { side: DoubleSide, transparent: false }), COUNT)
      flock.frustumCulled = false
      ctx.scene.add(flock)
      const pos = Array.from({ length: COUNT }, () => new Vector3((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 3))
      const vel = Array.from({ length: COUNT }, () => new Vector3(Math.random() - 0.5, Math.random() - 0.5, 0).multiplyScalar(2))
      const goal = new Vector3()
      const steer = new Vector3()
      const dummy = new Object3D()
      return {
        update(dt, t) {
          const u = ctx.uniforms
          const h = Math.tan((ctx.camera.fov * Math.PI) / 360) * ctx.camera.position.z
          // Without the pointer, the flock follows a slow figure of eight.
          const wander = new Vector3(Math.sin(t * 0.35) * h * ctx.aspect * 0.6, Math.sin(t * 0.7) * h * 0.4, Math.cos(t * 0.35) * 1.2)
          const chase = new Vector3((u.uPointer.value.x - 0.5) * 2 * h * ctx.aspect, (u.uPointer.value.y - 0.5) * 2 * h, 0)
          goal.copy(wander).lerp(chase, u.uHover.value)
          for (let i = 0; i < COUNT; i++) {
            steer.copy(goal).sub(pos[i])
            const d = steer.length()
            steer.multiplyScalar(1 / Math.max(d, 0.001)).multiplyScalar(Math.min(d, 3) * 2.2)
            // A cheap separation from the bird ahead of it in the list.
            const j = (i + 1) % COUNT
            const gap = pos[i].distanceTo(pos[j])
            if (gap < 0.3) steer.addScaledVector(new Vector3().subVectors(pos[i], pos[j]), (0.3 - gap) * 40)
            steer.x += Math.sin(t * 1.3 + i) * 0.8
            steer.y += Math.cos(t * 1.1 + i * 1.7) * 0.8
            vel[i].addScaledVector(steer, dt)
            const sp = vel[i].length()
            if (sp > 3.2) vel[i].multiplyScalar(3.2 / sp)
            if (sp < 1.2) vel[i].multiplyScalar(1.2 / Math.max(sp, 0.01))
            pos[i].addScaledVector(vel[i], dt)
            dummy.position.copy(pos[i])
            dummy.lookAt(steer.copy(pos[i]).add(vel[i]))
            dummy.updateMatrix()
            flock.setMatrixAt(i, dummy.matrix)
          }
          flock.instanceMatrix.needsUpdate = true
        },
        press() {
          for (let i = 0; i < COUNT; i++) vel[i].add(new Vector3().subVectors(pos[i], goal).normalize().multiplyScalar(5))
        },
      }
    },
    options,
  )
}
