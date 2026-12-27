import type { PluginCreator } from 'postcss'

export interface Options {
  /** More files or folders to read, beside the project and the workspace packages it depends on. Relative to where the build runs. */
  content?: string[]
  /** Components to keep whatever the scan finds, by their name in the registry: `kanban`. */
  safelist?: string[]
}
declare const plugin: PluginCreator<Options>
export default plugin
