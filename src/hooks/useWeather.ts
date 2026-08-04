import { useCallback, useEffect, useState } from "react";
import { getCurrentWeather } from "../services/weatherApi";
import type { WeatherResponse } from "../types/weather.types";

interface UseWeatherResult {
  weather: WeatherResponse | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useWeather(
  latitude: number,
  longitude: number,
): UseWeatherResult {
  const [weather, setWeather] =
    useState<WeatherResponse | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  const fetchWeather = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const weatherData = await getCurrentWeather(
        latitude,
        longitude,
      );

      setWeather(weatherData);
    } catch (caughtError: unknown) {
      const message =
        caughtError instanceof Error
          ? caughtError.message
          : "Ocurrió un error inesperado.";

      setError(message);
      setWeather(null);
    } finally {
      setIsLoading(false);
    }
  }, [latitude, longitude]);

  useEffect(() => {
    fetchWeather();
  }, [fetchWeather]);

  return {
    weather,
    isLoading,
    error,
    refetch: fetchWeather,
  };
}