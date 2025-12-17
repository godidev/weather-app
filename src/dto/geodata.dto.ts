import type { Coord, GeoData } from '@/types'

export function getCoords(data: GeoData[]): Coord | null {
  const [first] = data

  if (!first) return null
  const { lat, lon } = first

  return { lat, lon }
}
