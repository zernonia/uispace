import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import FileTree from '../file-tree/file-tree.spec.mjs'
import Breadcrumb from '../breadcrumb/breadcrumb.spec.mjs'
import CodeBlock from '../code-block/code-block.spec.mjs'

export default defineComponent({
  name: 'DevExplorer',
  slug: 'dev-explorer',
  block: 'Developer',
  description: 'A code explorer: a file tree beside the open file, with its path as a breadcrumb.',
  controller: { create: 'createDevExplorer', from: '@uispace/core/blocks/dev-explorer', types: ['FileNode'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'files', type: 'FileNode[]', sync: 'setFiles' },
    { name: 'contents', type: 'Record<string, string>', sync: 'setContents' },
    { name: 'open', type: 'string', sync: 'setOpen', optional: true },
  ],
  events: [
    { name: 'select', type: '{ id: string; path: string }', option: 'onSelect' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      select: 'Open a file: pass its id and its path.',
    },
  },
  mount: 'root',
  template: section('dev-explorer', [
    head(),
    el('div', { 'data-slot': 'dev-explorer-grid' }, [
      panel('files', 'Files', [use(FileTree, { ':items': 'state.files', '@select': 'controller.select($event.id, $event.path)' })]),
      panel('code', text('state.filename'), [use(Breadcrumb, { ':items': 'state.crumbs' }), use(CodeBlock, { ':code': 'state.code', ':filename': 'state.filename' })]),
    ]),
  ]),
  demo: { imports: ['fileNodes', 'fileContents'], props: { heading: "'Browse the source'", subheading: "'Pick a file to read it.'", files: 'fileNodes', contents: 'fileContents' }, events: { select: '`Opened ${e.path}`' } },
})
