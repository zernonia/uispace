// One registry item as instructions an AI agent can follow: used by the MCP server's
// get_component tool and by the site's "Copy for AI" button.
type Json = Record<string, any>

export function itemText(item: Json, fw: string) {
  return [
    `# ${item.title} (${fw})`,
    item.description,
    `Install: ${item.dependencies?.length ? `npm install ${item.dependencies.join(' ')}` : 'nothing extra'}`,
    ...(item.setup?.length ? [`Setup: ${item.setup.join('; ')}`] : []),
    ...(item.note ? [`Note: ${item.note}`] : []),
    ...(item.files ?? []).map((f: Json) => `## File: ${f.path}\n\`\`\`${f.path.split('.').pop()}\n${f.content.trim()}\n\`\`\``),
    ...(item.usage ? [`## Usage\n\`\`\`\n${item.usage.trim()}\n\`\`\``] : []),
    ...(item.props?.length ? [`## Props\n${item.props.map((p: Json) => `- ${p.name}${p.required ? '' : '?'}: ${p.type}${p.default ? ` = ${p.default}` : ''}${p.desc ? `. ${p.desc}` : ''}`).join('\n')}`] : []),
    ...(item.events?.length ? [`## Events\n${item.events.map((e: Json) => `- ${e.name}: ${e.type}${e.desc ? `. ${e.desc}` : ''}`).join('\n')}`] : []),
    `Docs: ${item.docs}`,
  ].join('\n\n')
}

/** The text "Copy for AI" puts on the clipboard: a task, then everything needed to do it. */
export function promptFor(item: Json, fw: string, label: string) {
  const what = item.kind === 'template' ? 'page template' : item.kind === 'block' ? 'page block' : 'component'
  const files = item.files?.length ? `Create ${item.files.length === 1 ? 'the file' : 'the files'} below with exactly this content, ` : ''
  return `Add the uiverse ${item.title} ${what} to my ${label} project. ${files}install the packages, make sure '@uiverse/theme' is imported once in the app's entry file, then use it where it fits, following the usage example. Keep the data-slot attributes: the theme styles them.${item.kind === 'template' ? ' The page uses these blocks too, so add each one from the uiverse registry (or ask me to copy them): ' + (item.blocks ?? []).join(', ') + '.' : ''}\n\n${itemText(item, fw)}\n`
}
