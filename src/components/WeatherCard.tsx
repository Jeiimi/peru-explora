import { useWeather } from "../hooks/useWeather";
import { getWeatherDescription } from "../utils/getWeatherDescription";
import ErrorMessage from "./ErrorMessage";
import Loader from "./Loader";

interface WeatherCardProps {
  latitude: number;
  longitude: number;
}

type WeatherVisual =
  | "clear-day"
  | "clear-night"
  | "cloudy"
  | "rainy"
  | "stormy"
  | "foggy";

function getWeatherVisual(
  weatherCode: number,
  isDay: boolean,
): WeatherVisual {
  if ([95, 96, 99].includes(weatherCode)) {
    return "stormy";
  }

  if (
    [
      51, 53, 55, 56, 57,
      61, 63, 65, 66, 67,
      80, 81, 82,
    ].includes(weatherCode)
  ) {
    return "rainy";
  }

  if ([45, 48].includes(weatherCode)) {
    return "foggy";
  }

  if ([1, 2, 3].includes(weatherCode)) {
    return "cloudy";
  }

  return isDay
    ? "clear-day"
    : "clear-night";
}

function getWeatherIcon(
  visual: WeatherVisual,
): string {
  if (visual === "clear-day") {
    return "☀️";
  }

  if (visual === "clear-night") {
    return "🌙";
  }

  if (visual === "cloudy") {
    return "☁️";
  }

  if (visual === "rainy") {
    return "🌧️";
  }

  if (visual === "stormy") {
    return "⛈️";
  }

  return "🌫️";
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
      <Loader message="Consultando el clima actual..." />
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
        <p>
          No hay información climática disponible.
        </p>
      </section>
    );
  }

  const isDay =
    weather.current.is_day === 1;

  const visual = getWeatherVisual(
    weather.current.weather_code,
    isDay,
  );

  const description =
    getWeatherDescription(
      weather.current.weather_code,
    );

  const weatherIcon =
    getWeatherIcon(visual);

  const localTime =
    weather.current.time
      ?.split("T")[1]
      ?.slice(0, 5) ?? "Ahora";

  const showRain =
    visual === "rainy" ||
    visual === "stormy";

  return (
    <section
      className={`weather-card weather-card--${visual}`}
    >
      <div className="weather-card__sky">
        <div className="weather-card__sky-decoration">
          <span className="weather-cloud weather-cloud--one">
            ☁
          </span>

          <span className="weather-cloud weather-cloud--two">
            ☁
          </span>

          {showRain && (
            <div
              className="weather-rain"
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          )}
        </div>

        <div className="weather-card__top">
          <div>
            <p className="weather-card__label">
              Clima actual
            </p>

            <p className="weather-card__time">
              {localTime} ·{" "}
              {isDay ? "Durante el día" : "Durante la noche"}
            </p>
          </div>

          <span
            className="weather-card__main-icon"
            role="img"
            aria-label={description}
          >
            {weatherIcon}
          </span>
        </div>

        <div className="weather-card__main">
          <div>
            <p className="weather-card__temperature">
              {Math.round(
                weather.current.temperature_2m,
              )}
              {weather.current_units.temperature_2m}
            </p>

            <h2>{description}</h2>

            <p className="weather-card__feels">
              Sensación de{" "}
              {Math.round(
                weather.current.apparent_temperature,
              )}
              {
                weather.current_units
                  .apparent_temperature
              }
            </p>
          </div>
        </div>
      </div>

      <div className="weather-card__details">
        <article className="weather-detail">
          <span className="weather-detail__icon">
            💧
          </span>

          <div>
            <span>Humedad</span>

            <strong>
              {
                weather.current
                  .relative_humidity_2m
              }
              {
                weather.current_units
                  .relative_humidity_2m
              }
            </strong>
          </div>
        </article>

        <article className="weather-detail">
          <span className="weather-detail__icon">
            💨
          </span>

          <div>
            <span>Viento</span>

            <strong>
              {weather.current.wind_speed_10m}{" "}
              {
                weather.current_units
                  .wind_speed_10m
              }
            </strong>
          </div>
        </article>

        <article className="weather-detail">
          <span className="weather-detail__icon">
            🌧️
          </span>

          <div>
            <span>Precipitación</span>

            <strong>
              {weather.current.precipitation}{" "}
              {
                weather.current_units
                  .precipitation
              }
            </strong>
          </div>
        </article>
      </div>

      <p className="weather-card__updated">
        Información actualizada para esta ubicación
      </p>
    </section>
  );
}