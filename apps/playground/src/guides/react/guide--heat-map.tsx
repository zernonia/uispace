/** @jsxImportSource react */
import { useEffect, useState } from 'react'
import { HeatmapMap } from '@registry/react/heatmap-map'
import { loadQuakes, magnitude } from '../shared/quakes'

export function Quakes() {
  const [points, setPoints] = useState<Awaited<ReturnType<typeof loadQuakes>>>([])
  const [error, setError] = useState('')
  useEffect(() => {
    loadQuakes().then(setPoints, (e) => setError(e.message))
  }, [])

  return (
    <div className="quakes">
      <HeatmapMap points={points} label="Earthquakes" format={magnitude} />
      {error && <p role="alert">{error}</p>}
    </div>
  )
}
