// Ways to send a file, for media upload's `send` or on their own: a form post, a PUT to a signed address,
// and pieces that carry on after a lost connection or a closed tab (the open tus protocol).

/** Sends one file. Call `progress` from 0 to 1, stop when `signal` says so, and throw if it fails. */
export type SendFile = (file: File, info: { id: string; progress: (p: number) => void; signal: AbortSignal }) => Promise<unknown>
type Headers = Record<string, string> | (() => Record<string, string> | Promise<Record<string, string>>)

/** A failed upload. `again` says whether trying once more could help: not when the server refused the file. */
export class UploadError extends Error {
  constructor(message: string, public again = true, public status = 0) { super(message); this.name = 'UploadError' }
}
const headersOf = async (h?: Headers) => (typeof h === 'function' ? await h() : (h ?? {}))
const request = (method: string, url: string, body: XMLHttpRequestBodyInit | null, { headers = {}, progress, signal, credentials }: { headers?: Record<string, string>; progress?: (sent: number) => void; signal?: AbortSignal; credentials?: boolean }) =>
  new Promise<XMLHttpRequest>((ok, no) => {
    // fetch still can't say how much of a body has gone up.
    const x = new XMLHttpRequest(), stop = () => x.abort()
    x.open(method, url)
    x.withCredentials = !!credentials
    for (const [k, v] of Object.entries(headers)) x.setRequestHeader(k, v)
    if (progress) x.upload.onprogress = (e) => progress(e.loaded)
    const end = () => signal?.removeEventListener('abort', stop)
    x.onload = () => { end(); if (x.status >= 200 && x.status < 300) ok(x); else no(new UploadError(said(x), x.status >= 500 || x.status === 408 || x.status === 429, x.status)) }
    x.onerror = () => { end(); no(new UploadError('The connection dropped')) }
    x.onabort = () => { end(); no(new UploadError('Stopped', false)) }
    if (signal?.aborted) { no(new UploadError('Stopped', false)); return }
    signal?.addEventListener('abort', stop)
    x.send(body)
  })
/** What the server said, when it says it in a way people can read. */
const said = (x: XMLHttpRequest) => {
  try { const j = JSON.parse(x.responseText) as { message?: string; error?: string }; const m = j.message ?? j.error; if (typeof m === 'string' && m.length < 120) return m } catch { /* not JSON */ }
  return x.status === 413 ? 'The server says it’s too large' : x.status === 401 || x.status === 403 ? 'Not allowed: sign in again' : `The server answered ${x.status}`
}
const answer = (x: XMLHttpRequest): unknown => { try { return JSON.parse(x.responseText) } catch { return x.responseText } }

/** Posts each file as a form would. Gives back what the server answers, read as JSON when it is. */
export function postFile(url: string, { field = 'file', method = 'POST', headers, fields, credentials }: { field?: string; method?: string; headers?: Headers; fields?: Record<string, string> | ((file: File) => Record<string, string>); credentials?: boolean } = {}): SendFile {
  return async (file, { progress, signal }) => {
    const body = new FormData()
    for (const [k, v] of Object.entries((typeof fields === 'function' ? fields(file) : fields) ?? {})) body.append(k, v)
    body.append(field, file, file.name)
    return answer(await request(method, url, body, { headers: await headersOf(headers), progress: (sent) => progress(sent / file.size), signal, credentials }))
  }
}

/** Puts each file straight at an address you hand out, such as a signed one for S3, R2 or Google Cloud Storage. Gives back that address without its signature. */
export function putFile(address: (file: File) => string | Promise<string>, { headers }: { headers?: Headers } = {}): SendFile {
  return async (file, { progress, signal }) => {
    const url = await address(file)
    await request('PUT', url, file, { headers: { ...(file.type ? { 'Content-Type': file.type } : {}), ...(await headersOf(headers)) }, progress: (sent) => progress(sent / file.size), signal })
    return url.split('?')[0]
  }
}

const b64 = (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(s)))
const store = { get: (k: string) => { try { return localStorage.getItem(k) } catch { return null } }, set: (k: string, v: string | null) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v) } catch { /* private window */ } } }
/**
 * Sends a file in pieces to a server that speaks tus 1.0 (tusd, Supabase, Cloudflare Stream and others).
 * A dropped connection, a pause or even a closed tab carries on from the last piece that arrived.
 */
export function tusFile(endpoint: string, { chunkMb = 6, headers, metadata, remember = true }: { chunkMb?: number; headers?: Headers; metadata?: Record<string, string> | ((file: File) => Record<string, string>); remember?: boolean } = {}): SendFile {
  return async (file, { progress, signal }) => {
    const key = `us-tus:${endpoint}:${file.name}:${file.size}:${file.lastModified}`, tus = async () => ({ 'Tus-Resumable': '1.0.0', ...(await headersOf(headers)) })
    let url = remember ? store.get(key) : null, offset = 0
    if (url) {
      try { offset = Number((await request('HEAD', url, null, { headers: await tus(), signal })).getResponseHeader('Upload-Offset') ?? 0) }
      catch (e) { if (e instanceof UploadError && e.status >= 400 && e.status < 500) { url = null; offset = 0 } else throw e }
    }
    if (!url) {
      const about = { filename: file.name, filetype: file.type, ...(typeof metadata === 'function' ? metadata(file) : metadata) }
      const x = await request('POST', endpoint, null, { headers: { ...(await tus()), 'Upload-Length': String(file.size), 'Upload-Metadata': Object.entries(about).map(([k, v]) => `${k} ${b64(v)}`).join(',') }, signal })
      const at = x.getResponseHeader('Location')
      if (!at) throw new UploadError('The server gave no address to send to', false)
      url = new URL(at, new URL(endpoint, location.href)).href
      if (remember) store.set(key, url)
    }
    progress(offset / file.size)
    while (offset < file.size) {
      const from = offset, x = await request('PATCH', url, file.slice(from, from + chunkMb * 1e6), { headers: { ...(await tus()), 'Upload-Offset': String(from), 'Content-Type': 'application/offset+octet-stream' }, progress: (sent) => progress((from + sent) / file.size), signal })
      offset = Number(x.getResponseHeader('Upload-Offset') ?? Math.min(file.size, from + chunkMb * 1e6))
      if (offset <= from) throw new UploadError('The server took nothing')
      progress(offset / file.size)
    }
    store.set(key, null)
    return url
  }
}
