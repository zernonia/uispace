// How many people picked each framework, shown under the home hero's tiles. One Durable Object
// (SQLite, in this Worker: nothing to create in the dashboard) keeps the tally, so counts are
// exact however many people pick at once. A visitor is a random id made in their browser and
// used for nothing else; picking again moves their pick. No address is stored.

export const PICKABLE = ['react', 'vue', 'svelte', 'solid', 'angular', 'web'] as const
export type Pickable = (typeof PICKABLE)[number]
export type Counts = Record<Pickable, number>

/** Where the count starts: visitors by the last framework they chose, from the site's own
 *  analytics between launch (22 Dec 2026) and the day this went live (23 Dec 2026). */
export const SEED: Counts = { react: 15, vue: 86, svelte: 15, solid: 7, angular: 10, web: 12 }

/** New visitors counted from one address in an hour; past it, picks still work but don't count. */
const NEW_PER_HOUR = 20

const isPick = (v: unknown): v is Pickable => (PICKABLE as readonly unknown[]).includes(v)
const ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/

interface Sql { exec(query: string, ...args: unknown[]): { toArray(): Record<string, unknown>[] } }
interface State { storage: { sql: Sql; transactionSync<T>(fn: () => T): T } }

export class PickCounter {
  private recent = new Map<string, { n: number; since: number }>()
  private sql: Sql
  constructor(private state: State) {
    this.sql = state.storage.sql
    state.storage.transactionSync(() => {
      this.sql.exec('CREATE TABLE IF NOT EXISTS picks (id TEXT PRIMARY KEY, fw TEXT NOT NULL) WITHOUT ROWID')
      this.sql.exec('CREATE TABLE IF NOT EXISTS tally (fw TEXT PRIMARY KEY, n INTEGER NOT NULL) WITHOUT ROWID')
      for (const f of PICKABLE) this.sql.exec('INSERT OR IGNORE INTO tally (fw, n) VALUES (?, ?)', f, SEED[f])
    })
  }

  counts(): Counts {
    const out = { ...SEED }
    for (const row of this.sql.exec('SELECT fw, n FROM tally').toArray()) if (isPick(row.fw)) out[row.fw] = Number(row.n)
    return out
  }

  /** Whether this address may add another new visitor this hour. Kept in memory only. */
  private allow(address: string) {
    const now = Date.now()
    const seen = this.recent.get(address)
    if (!seen || now - seen.since > 3_600_000) {
      if (this.recent.size > 5000) this.recent.clear()
      this.recent.set(address, { n: 1, since: now })
      return true
    }
    return ++seen.n <= NEW_PER_HOUR
  }

  /** Counts a pick. `from` is what a visitor without an id had chosen before ids existed: the
   *  seed already counts them, so their pick moves instead of adding. */
  pick(id: string, fw: Pickable, from: Pickable | null, address: string) {
    const before = this.sql.exec('SELECT fw FROM picks WHERE id = ?', id).toArray()[0]?.fw
    if (before === fw || (before === undefined && !this.allow(address))) return
    const left = before ?? from
    this.state.storage.transactionSync(() => {
      this.sql.exec('INSERT INTO picks (id, fw) VALUES (?, ?) ON CONFLICT (id) DO UPDATE SET fw = excluded.fw', id, fw)
      if (left === fw) return
      if (left) this.sql.exec('UPDATE tally SET n = MAX(0, n - 1) WHERE fw = ?', left)
      this.sql.exec('UPDATE tally SET n = n + 1 WHERE fw = ?', fw)
    })
  }

  async fetch(request: Request) {
    if (request.method === 'POST') {
      const { id, fw, from, address } = (await request.json()) as { id: string; fw: Pickable; from: Pickable | null; address: string }
      this.pick(id, fw, from, address)
    }
    return Response.json(this.counts())
  }
}

export interface PicksEnv {
  PICKS: { idFromName(name: string): unknown; get(id: any): { fetch(request: Request): Promise<Response> } }
}

const NO_STORE = { 'cache-control': 'no-store' }
const refuse = (status: number, error: string) => Response.json({ error }, { status, headers: NO_STORE })

/** GET /api/picks: the counts. POST { id, fw, from? }: a pick, answered with the new counts. */
export async function picks(request: Request, env: PicksEnv): Promise<Response> {
  const url = new URL(request.url)
  const counter = env.PICKS.get(env.PICKS.idFromName('home'))
  let ask = new Request(url)
  if (request.method === 'POST') {
    // Only this site's own pages pick.
    if (request.headers.get('origin') !== url.origin) return refuse(403, 'Picks come from the site itself.')
    const text = await request.text()
    let body: Record<string, unknown> | null = null
    try {
      body = text.length < 500 ? JSON.parse(text) : null
    } catch {}
    if (!body || typeof body !== 'object' || typeof body.id !== 'string' || !ID.test(body.id) || !isPick(body.fw)) return refuse(400, 'Send { id, fw }.')
    ask = new Request(url, { method: 'POST', body: JSON.stringify({ id: body.id, fw: body.fw, from: isPick(body.from) ? body.from : null, address: request.headers.get('cf-connecting-ip') ?? '' }) })
  } else if (request.method !== 'GET') return refuse(405, 'GET or POST.')
  const res = await counter.fetch(ask)
  return new Response(res.body, { status: res.status, headers: { 'content-type': 'application/json', ...NO_STORE } })
}
