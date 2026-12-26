// Photos for the demos, from Unsplash (free to use under the Unsplash License:
// https://unsplash.com/license), linked from Unsplash's CDN at the size each demo needs.
// Each id is the photo's CDN id; its page is https://unsplash.com/photos/ followed by the
// photo's slug (search the id on unsplash.com to find it).
const cdn = (id: string, w: number, h?: number, extra = '') =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=75${extra}`

/** A landscape or scene, cropped to `w`×`h`. */
export const photo = (id: string, w = 800, h?: number) => cdn(id, w, h)
/** A portrait, cropped square around the face. */
export const face = (id: string, size = 160) => cdn(id, size, size, '&crop=faces')

export const P = {
  kyoto: '1545569341-9eb8b30979d9',
  fuji: '1528164344705-47542687000d',
  lisbon: '1585208798174-6cedd86e019a',
  marrakesh: '1597212618440-806262de4f6b',
  souk: '1580746738099-1cb74f972feb',
  vik: '1500043357865-c6b8827edf10',
  stokksnes: '1504829857797-ddff29c27927',
  oaxaca: '1518105779142-d975f22f1b0a',
  dunes: '1542401886-65d6c61db217',
  fjord: '1508592931388-95bc7b61033d',
  moss: '1604038706886-0befcbbb273c',
  lava: '1619266465172-02a857c3556d',
  glacier: '1533420896084-06d2bce5365f',
  ice: '1549598685-0058b114c9d6',
  lavender: '1600759487717-62bbb608106e',
  aurora: '1483347756197-71ef80e95f73',
  earth: '1614730321146-b6fa6a46bcb4',
  night: '1451187580459-43490279c0fa',
  waves: '1558591710-4b4a1ae0f04d',
  paint: '1604871000636-074fa5117945',
  silk: '1669295384050-a1d4357bd1d7',
  prism: '1573655349936-de6bed86f839',
  fern: '1531156992292-d36397ee9184',
  shore: '1505142468610-359e7d316be0',
  barrel: '1498330177096-689e3fb901ca',
  frost: '1478265409131-1f65c88f965c',
  dawn: '1490735891913-40897cdaafd1',
  dusk: '1510218129079-74e00c5a90ea',
  ember: '1785440408533-0b725dd530c5',
  sneakerRed: '1542291026-7eec264c27ff',
  sneakerPastel: '1595950653106-6c9ebd614d3a',
  sneakerWhite: '1600185365926-3a2ce3cdb9eb',
}

/** Portraits, in the order the demos' people use them. */
export const FACES = [
  '1580489944761-15a19d654956', '1500648767791-00dcc994a43e', '1534528741775-53994a69daeb', '1506794778202-cad84cf45f1d',
  '1632765854612-9b02b6ec2b15', '1560250097-0b93528c311a', '1531746020798-e6953c6e8e04', '1629425733761-caae3b5f2e50',
  '1573497019940-1c28c88b4f3e', '1595211877493-41a4e5f236b3', '1611432579699-484f7990b127', '1614204424926-196a80bf0be8',
  '1627161683077-e34782c24d81', '1573496358961-3c82861ab8f4',
]
export const faceN = (i: number, size = 160) => face(FACES[i % FACES.length], size)

/** Shop, podcast and workspace photos for the blocks. */
export const Q = {
  socks: '1615486364462-ef6363adbc18', jacket: '1591047139829-d91aecb6caea', shell: '1624548140150-108c3287f551',
  cap: '1521369909029-2afed882baee', sneakerLime: '1606107557195-0e29a4b5b4aa', sneakerDark: '1491553895911-0055eca6402d',
  micGlow: '1511671782779-c97d3d27a1d4', micStudio: '1478737270239-2f02b77fc618', micBoom: '1590602847861-f357a9332bbc',
  micDesk: '1589903308904-1010c2294adc', swatches: '1716471330463-f475b00f0506', studioDesk: '1502810190503-8303352d0dd1',
  monitors: '1487338875411-8880f74114a2', deskPlants: '1549399905-5d1bad747576', designBook: '1676282831194-f7dcd46eafef',
}
/** A closer crop of the same photo, for a product's detail view. */
export const zoom = (id: string, w = 800, h?: number, z = 2.2, x = 0.5, y = 0.5) =>
  `${cdn(id, w, h)}&crop=focalpoint&fp-x=${x}&fp-y=${y}&fp-z=${z}`
/** The same face for the same name everywhere in the demos. */
const WHO: Record<string, number> = {
  'Ada Lovelace': 0, 'Maya Chen': 2, 'Jonas Weber': 3, 'Priya Nair': 12, 'Kofi Mensah': 9, 'Tom Hardy': 5, 'Aiko Tanaka': 6,
  'Sam Ortiz': 1, 'Tomás Rivera': 7, 'Aisha Bello': 13, 'Leo Martin': 1, 'Hana Sato': 11, 'Sam Okafor': 9, 'Elena Rossi': 8,
  'Zernonia': 1, 'Lena Fischer': 10, 'Tom Okafor': 7, 'Ava Lim': 10, 'Kenji Chua': 7, 'Mia Tan': 4,
  'Maya Lindqvist': 2, 'Ines Carvalho': 8, 'Kenji Mori': 7, 'Sofia Reyes': 4, 'Lars Holm': 3,
}
export const who = (name: string, size = 160) => (name in WHO ? faceN(WHO[name], size) : undefined)
