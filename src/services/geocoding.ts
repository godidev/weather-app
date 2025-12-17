import { API_KEY } from '@/config/env'
import { getCoords } from '@/dto/geodata.dto'
import type { Coordinates, GeoData } from '@/types'

export async function getGeoData(city: string): Promise<Coordinates | null> {
  const encodedCity = encodeURIComponent(city)

  const url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodedCity}&limit=1&appid=${API_KEY}`

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`Geocoding error ${response.status}`)
  }

  const data = (await response.json()) as GeoData[]

  const coords = getCoords(data)

  return !coords ? null : coords
}
