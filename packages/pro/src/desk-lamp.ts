// Desk lamp: an articulated desk lamp that turns its head to watch the pointer, casting a warm
// pool of light on the desk. A click switches it off and on, with a little nod.
import { Mesh, CylinderGeometry, SphereGeometry, ConeGeometry, Group, BoxGeometry, PlaneGeometry, Vector3 } from 'three'
import { threeEffect, type ThreeEffectOptions } from '@uispace/scenes/three/effect'
import { shade, backdrop, surface } from '@uispace/scenes/three/shade'

const WALL = /* glsl */ `
varying vec2 vUv;
uniform float uOn;
void main() {
  vec2 p = centred(vUv);
  vec3 c = mix(uBg * 0.8, mix(uBg, uColor0, 0.2), vUv.y);
  c += mix(uColor1, vec3(1.0, 0.85, 0.6), 0.6) * exp(-length(p - vec2(0.05, -0.05)) * 3.0) * 0.12 * uOn;
  gl_FragColor = vec4(c, 1.0);
}`

const DESK = /* glsl */ `
uniform vec3 uSpot;
uniform vec3 uAim;
uniform float uOn;
void main() {
  // Wood grain, lit by the lamp's cone.
  float grain = sin(vWorld.x * 6.0 + fbm(vec3(vWorld.xz * vec2(0.5, 4.0), 0.0)) * 4.0) * 0.5 + 0.5;
  vec3 wood = mix(vec3(0.35, 0.2, 0.12), vec3(0.5, 0.3, 0.18), grain);
  vec3 toP = normalize(vWorld - uSpot);
  float cone = smoothstep(0.82, 0.95, dot(toP, uAim));
  float fall = 1.0 / (1.0 + pow(length(vWorld - uSpot), 2.0) * 0.08);
  vec3 lamp = mix(uColor1, vec3(1.0, 0.85, 0.6), 0.65) * cone * fall * 2.2 * uOn;
  vec3 c = wood * (0.12 + lamp) ;
  float far = smoothstep(4.0, 14.0, length(vWorld - cameraPosition));
  c = mix(c, uBg * 0.7, far);
  gl_FragColor = vec4(c, 1.0);
}`

export function createDeskLamp(options: ThreeEffectOptions = {}) {
  return threeEffect(
    'desk-lamp',
    (ctx) => {
      const on = { value: 1 }
      const spot = { value: new Vector3() }
      const aim = { value: new Vector3(0, -1, 0) }
      backdrop(ctx, WALL, { uOn: on })
      const desk = new Mesh(new PlaneGeometry(30, 20), surface(ctx, DESK, { uSpot: spot, uAim: aim, uOn: on }))
      desk.rotation.x = -Math.PI / 2
      ctx.scene.add(desk)
      const metal = shade(ctx, { color: 'mix(uColor0, vec3(0.9), 0.35)', spec: 0.9 })
      const joint = shade(ctx, { color: 'vec3(0.15)', spec: 0.5 })
      const base = new Mesh(new CylinderGeometry(0.7, 0.8, 0.16, 40), metal)
      base.position.set(-1.2, 0.08, 0)
      ctx.scene.add(base)
      // Two arms and a head, each turning about its own joint.
      const turn = new Group()
      turn.position.set(-1.2, 0.16, 0)
      ctx.scene.add(turn)
      const lower = new Group()
      turn.add(lower)
      const arm1 = new Mesh(new CylinderGeometry(0.05, 0.05, 2, 12), metal)
      arm1.position.y = 1
      lower.add(arm1, new Mesh(new SphereGeometry(0.11, 16, 12), joint))
      const upper = new Group()
      upper.position.y = 2
      lower.add(upper)
      const arm2 = new Mesh(new CylinderGeometry(0.05, 0.05, 1.8, 12), metal)
      arm2.position.y = 0.9
      upper.add(arm2, new Mesh(new SphereGeometry(0.1, 16, 12), joint))
      const head = new Group()
      head.position.y = 1.8
      upper.add(head)
      const shadeMesh = new Mesh(new ConeGeometry(0.55, 0.8, 32, 1, true), shade(ctx, { color: 'mix(uColor0, vec3(0.9), 0.35)', spec: 0.9, double: true, emit: 'vec3(1.0, 0.8, 0.5) * uOn * smoothstep(0.0, -0.4, vLocal.y) * 0.3', head: 'uniform float uOn;' }, { uOn: on }))
      shadeMesh.rotation.x = Math.PI
      shadeMesh.position.y = -0.15
      const bulb = new Mesh(new SphereGeometry(0.18, 20, 14), shade(ctx, { color: 'vec3(0.9)', emit: 'vec3(1.0, 0.9, 0.7) * uOn * 1.5', head: 'uniform float uOn;' }, { uOn: on }))
      bulb.position.y = -0.45
      const tail = new Mesh(new BoxGeometry(0.12, 0.3, 0.12), joint)
      tail.position.y = 0.2
      head.add(shadeMesh, bulb, tail, new Mesh(new SphereGeometry(0.1, 16, 12), joint))
      const book = new Mesh(new BoxGeometry(1.4, 0.18, 1), shade(ctx, { color: 'mix(uColor1, uBg, 0.3)' }))
      book.position.set(1.4, 0.09, 0.4)
      book.rotation.y = 0.3
      ctx.scene.add(book)
      ctx.camera.position.set(0.5, 2.8, 7.5)
      ctx.camera.lookAt(0, 1.4, 0)
      const target = new Vector3()
      const goal = new Vector3()
      const origin = new Vector3()
      let nod = 0
      let switched = 1
      return {
        update(dt, t) {
          const u = ctx.uniforms
          // Where the lamp looks: the pointer on the desk, or a slow idle wander.
          const idle = { x: Math.sin(t * 0.4) * 1.5 + 0.8, z: Math.cos(t * 0.3) * 1.2 }
          const px = (u.uPointer.value.x - 0.5) * 7
          const pz = (0.5 - u.uPointer.value.y) * 5
          goal.set(idle.x + (px - idle.x) * u.uHover.value, 0, idle.z + (pz - idle.z) * u.uHover.value)
          target.lerp(goal, 1 - Math.exp(-dt * 4))
          const dx = target.x - turn.position.x
          const dz = target.z - turn.position.z
          turn.rotation.y = -Math.atan2(dz, dx)
          const reach = Math.min(Math.hypot(dx, dz), 4)
          lower.rotation.z = -0.25 - reach * 0.05
          upper.rotation.z = -1.4 + reach * 0.12
          nod *= Math.exp(-dt * 6)
          head.rotation.z = -0.9 + reach * 0.05 + Math.sin(nod * 20) * nod * 0.3
          on.value += (switched - on.value) * (1 - Math.exp(-dt * 12))
          // The light's origin and direction, for the desk.
          bulb.getWorldPosition(spot.value)
          head.getWorldPosition(origin)
          head.localToWorld(aim.value.set(0, -1, 0)).sub(origin).normalize()
        },
        press() {
          switched = switched ? 0 : 1
          nod = 1
        },
        resize(aspect) {
          ctx.camera.position.z = aspect < 1.2 ? 8.5 / aspect : 7.5
        },
      }
    },
    options,
  )
}
