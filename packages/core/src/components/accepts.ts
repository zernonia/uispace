// What kind of file it is, and whether a field takes it: shared by file upload and media upload.
/** Whether a file fits an `accept` list: `image/*`, `.pdf`, `video/mp4`. */
export function accepts(accept: string | undefined, file: { name: string; type: string }): boolean {
  const list = (accept ?? '').split(',').map((x) => x.trim().toLowerCase()).filter(Boolean)
  return !list.length || list.some((a) => (a.startsWith('.') ? file.name.toLowerCase().endsWith(a) : a.endsWith('/*') ? file.type.startsWith(a.slice(0, -1)) : file.type === a))
}

/** Kinds by the end of a name, for files the browser gives no type. */
export const KINDS: Record<string, string> = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', avif: 'image/avif', gif: 'image/gif', svg: 'image/svg+xml', mp4: 'video/mp4', mov: 'video/quicktime', webm: 'video/webm', mp3: 'audio/mpeg', m4a: 'audio/mp4', wav: 'audio/wav', ogg: 'audio/ogg', pdf: 'application/pdf', txt: 'text/plain', md: 'text/markdown', csv: 'text/csv', json: 'application/json' }
export const kindOf = (f: { name: string; type: string }) => f.type || (KINDS[f.name.split('.').pop()?.toLowerCase() ?? ''] ?? '')
