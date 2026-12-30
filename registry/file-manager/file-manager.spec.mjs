import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import FileTree from '../file-tree/file-tree.spec.mjs'
import DataList from '../data-list/data-list.spec.mjs'
import FileUpload from '../file-upload/file-upload.spec.mjs'

export default defineComponent({
  name: 'FileManager',
  slug: 'file-manager',
  block: 'Application',
  description: 'A file manager: the tree, details of the file picked, and an upload area whose files join an Uploads folder.',
  controller: { create: 'createFileManager', from: '@uispace/core/blocks/file-manager', types: ['FileNode', 'SendFile'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'files', type: 'FileNode[]', sync: 'setFiles' },
    // Sends one file, as in the file upload. Without it files are listed, not sent.
    { name: 'send', type: 'SendFile', sync: 'setSend', optional: true },
  ],
  events: [
    { name: 'add', type: '{ file: File }', option: 'onAdd' },
    { name: 'upload', type: '{ name: string; file: File; result: unknown }', option: 'onUpload' },
    { name: 'open', type: '{ id: string; path: string }', option: 'onOpen' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      select: 'Show a file’s details: pass its id and its path.',
    },
  },
  mount: 'root',
  template: section('file-manager', [
    head(),
    el('div', { 'data-slot': 'file-manager-grid' }, [
      panel('files', 'Files', [use(FileTree, { ':items': 'state.files', '@select': 'controller.select($event.id, $event.path)' })], { aside: el('span', { 'data-slot': 'block-note' }, [text('state.count')]) }),
      el('div', { 'data-slot': 'file-manager-side' }, [
        panel('details', 'Details', [
          when('state.picked', use(DataList, { ':items': 'state.details' }), el('p', { 'data-slot': 'block-note' }, ['Pick a file to see its details.'])),
        ]),
        panel('upload', 'Upload', [use(FileUpload, { hint: 'Anything up to 10 MB', ':send': 'state.send', '@add': 'controller.added($event.file)', '@upload': 'controller.upload($event)' })]),
      ]),
    ]),
  ]),
  demo: { imports: ['fileNodes', 'pretendSend'], props: { heading: "'Files'", subheading: "'Your project, and anything you drop in.'", files: 'fileNodes', send: 'pretendSend' }, events: { upload: '`Uploaded ${e.name}`', open: '`Opened ${e.path}`' } },
})
