// The same test data in every project.
export const img = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="${c}"/></svg>`)}`
export const series = [{ id: 'a', label: 'Visits' }, { id: 'b', label: 'Signups' }]
export const data = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((label, i) => ({ label, values: { a: 10 + i * 4, b: 4 + i * 2 } }))
export const stops = [{ value: 1000, price: 9 }, { value: 10000, price: 29 }, { value: 100000, price: 99 }]
export const items = [{ id: '1', title: 'Lisbon', color: '#e07a5f' }, { id: '2', title: 'Kyoto', color: '#3d405b' }, { id: '3', title: 'Oaxaca', color: '#81b29a' }]
export const columns = [{ key: 'name', label: 'Name', sortable: true }, { key: 'mrr', label: 'MRR', sortable: true, align: 'end' as const }]
export const rows = [{ id: '1', name: 'Acme', mrr: 1200 }, { id: '2', name: 'Globex', mrr: 800 }]
export const photos = [{ id: 'p1', title: 'Dunes', src: img('#c2a878') }, { id: 'p2', title: 'Fjord', src: img('#5b8aa6') }]
