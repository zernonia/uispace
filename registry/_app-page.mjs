// The page beside a sidebar in its demos: static markup around the component, whose heading
// follows the page you pick (`{page}` is the demo's state variable).
const cdn = (id, w, h, x = '') => `https://images.unsplash.com/photo-${id}?auto=format&amp;fit=crop&amp;w=${w}&amp;h=${h}&amp;q=75${x}`
const FACE = { maya: '1534528741775-53994a69daeb', ada: '1580489944761-15a19d654956', jonas: '1506794778202-cad84cf45f1d', kofi: '1595211877493-41a4e5f236b3', priya: '1627161683077-e34782c24d81' }
const face = (n) => `<img src="${cdn(FACE[n], 64, 64, '&amp;crop=faces')}" alt="" width="32" height="32" />`
const pic = (id, alt = '', w = 360, h = 240) => `<img src="${cdn(id, w, h)}" alt="${alt}" width="${w}" height="${h}" />`

const BODY = {
  board: `<div class="app-cards">
<div>${pic('1504829857797-ddff29c27927')}<b>Harbour site</b><span>Photos in, copy due Thursday</span></div>
<div>${pic('1585208798174-6cedd86e019a')}<b>Lisbon guide</b><span>12 of 18 stops written</span></div>
<div>${pic('1545569341-9eb8b30979d9')}<b>Kyoto tours</b><span>Waiting for the guide</span></div>
<div>${pic('1505142468610-359e7d316be0')}<b>Surf school</b><span>Bookings open Monday</span></div>
</div>`,
  photos: `<div class="app-photos">${['1504829857797-ddff29c27927', '1505142468610-359e7d316be0', '1533420896084-06d2bce5365f', '1600759487717-62bbb608106e', '1508592931388-95bc7b61033d', '1542401886-65d6c61db217', '1604038706886-0befcbbb273c', '1483347756197-71ef80e95f73', '1545569341-9eb8b30979d9'].map((id) => pic(id, '', 300, 220)).join('')}</div>`,
  chat: `<div class="app-chat">
<p>${face('ada')}<span><b>Ada</b> The harbour film is cut. Can someone look at the last ten seconds?</span></p>
<p>${face('jonas')}<span><b>Jonas</b> On it. The bells come in a beat early, I think.</span></p>
<p>${face('maya')}<span><b>Maya</b> Agreed, but the wave at the end is lovely. Leave that.</span></p>
<p>${face('kofi')}<span><b>Kofi</b> I’ll book the ferry for Saturday then.</span></p>
</div>`,
  form: `<div class="app-rows">
<p><b>Show my name</b><span>To everyone in the workspace</span><i data-on=""></i></p>
<p><b>Weekly summary</b><span>Every Monday, at nine</span><i data-on=""></i></p>
<p><b>Quiet hours</b><span>From 22:00 to 07:00</span><i></i></p>
</div>`,
  text: `<div class="app-text">${pic('1508592931388-95bc7b61033d', '', 720, 260)}<p>The road ends at the water, and the ferry leaves on the hour until six. Bring a coat even in July: the wind comes straight down the fjord.</p><p>Of the three walks, take the middle one first. It is the shortest, and the only one with a café at the top.</p></div>`,
}
/** `side`: the button that opens the sidebar sits at that end. `open: false` leaves it out. */
export const page = (body, { side = 'left', open = true, title = '{page}', faces = true } = {}) => {
  const button = open ? `<button data-slot="sidebar-open" type="button"${side === 'right' ? ' data-for="right"' : ''}></button>` : ''
  return `<div data-slot="sidebar-main" class="app-main"><header class="app-top">${side === 'left' ? button : ''}<b>${title}</b>${faces ? `<span class="app-who">${face('ada')}${face('jonas')}${face('priya')}</span>` : ''}${side === 'right' ? button : ''}</header>
${BODY[body]}</div>`
}
export const app = (body, options = {}) => ({ class: `scene-app${options.phone ? ' scene-app-phone' : ''}`, attrs: 'data-slot="sidebar-layout"', after: page(body, options) })
