import { defineComponent, el, text, each, when } from '../spec.mjs'
import { icons } from '../_canvas-icons.mjs'

const btn = (label, icon, click, extra = {}) => el('button', { type: 'button', 'data-slot': 'photo-cropper-button', 'aria-label': label, title: label, '@click': click, ...extra }, [icon])

export default defineComponent({
  name: 'PhotoCropper',
  slug: 'photo-cropper',
  description: 'Crop an image after react-easy-crop: drag the image under a fixed frame, zoom with the wheel, a pinch or the slider, turn it in quarter turns, pick an aspect, and get the crop in pixels.',
  controller: { create: 'createPhotoCropper', from: '@uispace/core/photo-cropper', types: ['CropArea', 'CropAspect'] },
  props: [
    { name: 'image', type: 'string', sync: 'setImage' },
    { name: 'alt', type: 'string', sync: 'setAlt', optional: true },
    { name: 'aspect', type: 'number', sync: 'setAspect', optional: true },
    // Aspects: label and value (width over height).
    { name: 'aspects', type: 'CropAspect[]', sync: 'setAspects', optional: true },
    { name: 'shape', type: "'rect' | 'round'", sync: 'setShape', optional: true },
    { name: 'maxZoom', type: 'number', sync: 'setMaxZoom', optional: true },
  ],
  events: [{ name: 'cropChange', type: '{ pixels: CropArea; percent: CropArea; zoom: number; rotation: number }', option: 'onCropChange' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      rotate: 'Turn the image a quarter turn; pass degrees in multiples of 90 for more, or -90 to turn back.',
      reset: 'Go back to the whole image, unturned.',
      getCrop: 'Read the crop as it is.',
    },
  },
  mount: 'root',
  template: el('figure', { 'data-slot': 'photo-cropper', ref: 'root', ':data-moving': "state.moving ? '' : undefined", ':data-round': "state.round ? '' : undefined", ':data-ready': "state.ready ? '' : undefined" }, [
    el('div', { 'data-slot': 'photo-cropper-stage', tabindex: '0', role: 'group', 'aria-roledescription': 'image cropper', 'aria-label': 'Drag to move the image, arrow keys to nudge it, + and − to zoom, R to rotate', '--fw': 'state.frame.w', '--fh': 'state.frame.h' }, [
      el('img', { 'data-slot': 'photo-cropper-image', ':src': 'state.image', ':alt': 'state.alt', decoding: 'async', draggable: 'false', '--w': 'state.media.w', '--h': 'state.media.h', '--x': 'state.media.x', '--y': 'state.media.y', '--zoom': 'state.media.zoom', '--scale': 'state.media.scale', '--rotate': 'state.media.rotate' }),
      el('div', { 'data-slot': 'photo-cropper-frame', 'aria-hidden': 'true' }, [
        el('i', {}), el('i', {}), el('i', {}), el('i', {}),
      ]),
      when('state.size', el('span', { 'data-slot': 'photo-cropper-size', 'aria-live': 'polite' }, [text('state.size')])),
    ]),
    el('div', { 'data-slot': 'photo-cropper-bar' }, [
      when('state.aspects.length', el('div', { 'data-slot': 'photo-cropper-aspects', role: 'radiogroup', 'aria-label': 'Aspect' }, [
        each('a', 'state.aspects', 'a.id', el('button', { type: 'button', role: 'radio', 'data-slot': 'photo-cropper-aspect', ':aria-checked': "a.on ? 'true' : 'false'", '@click': 'controller.setAspect(a.value)' }, [text('a.label')])),
      ])),
      el('label', { 'data-slot': 'photo-cropper-zoom-field' }, [
        el('span', {}, [text("'Zoom'")]),
        el('input', { type: 'range', 'data-slot': 'photo-cropper-zoom', ':min': 'state.zoomMin', ':max': 'state.zoomMax', step: '0.01', 'aria-label': 'Zoom' }),
        el('output', {}, [text('state.zoomText')]),
      ]),
      btn('Rotate left', icons.rotateLeft(), 'controller.rotate(-90)'),
      btn('Rotate right', icons.rotateRight(), 'controller.rotate(90)'),
      btn('Reset', icons.reset(), 'controller.reset()'),
    ]),
  ]),
  demo: { scene: { class: 'scene-board' }, imports: ['cropAspects'], props: { image: "'https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1200&q=75'", alt: "'Mount Fuji behind the Chureito pagoda'", aspect: '4 / 3', aspects: 'cropAspects' }, events: { cropChange: '`Crop ${e.pixels.width} × ${e.pixels.height} at ${e.pixels.x}, ${e.pixels.y}`' } },
})
