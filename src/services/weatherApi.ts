import type { WeatherResponse } from "../types/weather.types";

const WEATHER_API_URL = "https://api.open-meteo.com/v1/forecast";

export async function getCurrentWeather(
  latitude: number,
  longitude: number,
): Promise<WeatherResponse> {
  const parameters = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),
    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "weather_code",
      "wind_speed_10m",
    ].join(","),
    timezone: "auto",
  });

  const response = await fetch(
    `${WEATHER_API_URL}?${parameters.toString()}`,
  );

  if (!response.ok) {
    throw new Error("No se pudo obtener el clima.");
  }

  const data: WeatherResponse = await response.json();

  return data;
}