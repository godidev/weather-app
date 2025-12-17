import { API_KEY } from '@/config/env'
import { transformWeather } from '@/dto/weather.dto'
import type { Coordinates, WeatherResponse, WeatherResponseDTO } from '@/types'

export async function getWeather({
  lat,
  lon,
}: Coordinates): Promise<WeatherResponseDTO> {
  const url =
    `https://api.openweathermap.org/data/2.5/forecast` +
    `?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`Weather error ${response.status}`)
  }

  const data = (await response.json()) as WeatherResponse

  return transformWeather(data)
}
