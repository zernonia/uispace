import { fwOf } from './src/catalog'

// A component's page in one framework: /vue/kanban/ is /c/kanban/ with the other five frameworks'
// code taken out, its own title, description and canonical address (written by the build into
// /_fw/<slug>.json, by the same seo.ts as every page), and links that stay in the framework. Made
// here as it is asked for, so six addresses a component don't make the build six times as large.

const PATH = /^\/(react|vue|svelte|solid|angular|web-components)\/([a-z0-9-]+)(\/?)$/
type Assets = { fetch(request: Request): Promise<Response> }

/** The component and framework an address asks for, if it is one of these pages. */
export function fwPage(pathname: string) {
  const m = PATH.exec(pathname)
  return m && { segment: m[1], fw: fwOf(m[1])!, slug: m[2], slash: !!m[3] }
}

export async function serveFwPage(request: Request, assets: Assets, at: NonNullable<ReturnType<typeof fwPage>>): Promise<Response> {
  const url = new URL(request.url)
  const get = (path: string) => assets.fetch(new Request(new URL(path, url.origin)))
  const [page, heads] = await Promise.all([get(`/c/${at.slug}/`), get(`/_fw/${at.slug}.json`)])
  // No such component: the site's own 404 page (the assets answer it, whatever is asked).
  if (page.status !== 200 || heads.status !== 200) return assets.fetch(new Request(new URL(`/${at.segment}/${at.slug}/`, url.origin)))
  if (!at.slash) return Response.redirect(`${url.origin}/${at.segment}/${at.slug}/${url.search}`, 301)
  const head = ((await heads.json()) as Record<string, string>)[at.fw]
  const name = at.fw === 'web' ? 'Web Components' : at.fw[0].toUpperCase() + at.fw.slice(1)
  const drop = { element: (el: { remove(): void }) => void el.remove() }
  const headers = new Headers(page.headers)
  // The page under it changes with a deploy, and so does what is done to it here.
  headers.delete('etag')
  headers.delete('content-length')
  return new HTMLRewriter()
    .on('title', { element: (el) => void el.replace(head, { html: true }) })
    .on('head meta[name="description"]', drop)
    .on('head link[rel="canonical"]', drop)
    .on('head link[rel="alternate"][type="text/markdown"]', drop)
    .on('head meta[property^="og:"]', drop)
    .on('head meta[name^="twitter:"]', drop)
    .on('head script[type="application/ld+json"]', drop)
    .on('[data-fw-code]', { element: (el) => { if (el.getAttribute('data-fw-code') !== at.fw) el.remove() } })
    .on('main h1', { element: (el) => void el.prepend(`${name} `) })
    .on('#usage > h2 > a', { element: (el) => void el.append(` in ${name}`) })
    .on('a[href^="/c/"]', {
      element: (el) => {
        const to = /^\/c\/([a-z0-9-]+)\/(#.*)?$/.exec(el.getAttribute('href')!)
        if (to) el.setAttribute('href', `/${at.segment}/${to[1]}/${to[2] ?? ''}`)
      },
    })
    .on('main#view', { element: (el) => { el.setAttribute('data-route', url.pathname); el.setAttribute('data-one-fw', at.fw) } })
    .transform(new Response(request.method === 'HEAD' ? null : page.body, { status: 200, headers }))
}
