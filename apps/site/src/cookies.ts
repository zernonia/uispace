// The site's remembered choices (framework, theme, package manager, customized theme) live in
// cookies: a year, the whole site, sent with every request so a server could render in them, and
// read by the inline script in index.html before first paint, so nothing flickers. A choice from
// before the cookies, in localStorage, moves across once.

const YEAR = 31536000

export function getCookie(key: string): string | null {
  const m = document.cookie.match(new RegExp(`(?:^|; )${key}=([^;]*)`))
  if (!m) return null
  try {
    return decodeURIComponent(m[1])
  } catch {
    return null
  }
}

export function setCookie(key: string, value: string | null) {
  const secure = location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = value === null
    ? `${key}=; Path=/; Max-Age=0; SameSite=Lax${secure}`
    : `${key}=${encodeURIComponent(value)}; Path=/; Max-Age=${YEAR}; SameSite=Lax${secure}`
}

/** The cookie's value, moving an older localStorage value into it first. */
export function remembered(key: string): string | null {
  const now = getCookie(key)
  try {
    const old = localStorage.getItem(key)
    if (old !== null) {
      if (now === null) setCookie(key, old)
      localStorage.removeItem(key)
      return now ?? old
    }
  } catch {}
  return now
}
