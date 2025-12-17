import type { WeatherResponse, WeatherResponseDTO } from '@/types'

export function transformWeather({
  city: { name, country },
  list,
}: WeatherResponse): WeatherResponseDTO {
  const weatherData = list
    .slice(0, 14)
    .map(({ dt, main: { temp, humidity } }) => ({
      timestamp: dt * 1000,
      temp,
      humidity,
    }))
  return {
    city: { name, country },
    data: weatherData,
  }
}
