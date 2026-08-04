import { useWeather } from "../hooks/useWeather";
import { getWeatherDescription } from "../utils/getWeatherDescription";
import Loader from "./Loader";
import ErrorMessage from "./ErrorMessage";

interface WeatherCardProps {
  latitude: number;
  longitude: number;
}

export default function WeatherCard({
  latitude,
  longitude,
}: WeatherCardProps) {
  const {
    weather,
    isLoading,
    error,
    refetch,
  } = useWeather(latitude, longitude);

  if (isLoading) {
    return (
      <Loader message="Consultando clima..." />
    );
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={refetch}
      />
    );
  }

  if (!weather) {
    return (
      <section className="weather-card">
        <p>No hay información climática disponible.</p>
      </section>
    );
  }

  const description = getWeatherDescription(
    weather.current.weather_code,
  );

  return (
    <section className="weather-card">
      <div className="weather-card__heading">
        <div>
          <p className="weather-card__label">
            Clima actual
          </p>

          <h2>{description}</h2>
        </div>

        <p className="weather-card__temperature">
          {Math.round(weather.current.temperature_2m)}
          {weather.current_units.temperature_2m}
        </p>
      </div>

      <div className="weather-card__grid">
        <div className="weather-card__item">
          <span>Sensación térmica</span>

          <strong>
            {Math.round(
              weather.current.apparent_temperature,
            )}
            {weather.current_units.apparent_temperature}
          </strong>
        </div>

        <div className="weather-card__item">
          <span>Humedad</span>

          <strong>
            {weather.current.relative_humidity_2m}
            {weather.current_units.relative_humidity_2m}
          </strong>
        </div>

        <div className="weather-card__item">
          <span>Velocidad del viento</span>

          <strong>
            {weather.current.wind_speed_10m}{" "}
            {weather.current_units.wind_speed_10m}
          </strong>
        </div>
      </div>
    </section>
  );
}