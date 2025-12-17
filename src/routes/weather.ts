import { getGeoData } from '@/services/geocoding'
import { getWeather } from '@/services/weather'

export async function weatherRoute(req: Request): Promise<Response> {
  const url = new URL(req.url)
  const city = url.searchParams.get('city')

  if (!city) {
    return new Response('Missing city', { status: 400 })
  }

  const coords = await getGeoData(city)
  if (!coords) {
    return new Response('City not found', { status: 404 })
  }

  const weather = await getWeather(coords)

  return Response.json(weather)
}
