import { useCountry } from "../hooks/useCountry";
import ErrorMessage from "./ErrorMessage";
import Loader from "./Loader";

export default function CountryCard() {
  const {
    country,
    isLoading,
    error,
    refetch,
  } = useCountry();

  if (isLoading) {
    return (
      <section className="country-section">
        <div className="container">
          <Loader message="Consultando información del Perú..." />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="country-section">
        <div className="container">
          <ErrorMessage
            message={error}
            onRetry={refetch}
          />
        </div>
      </section>
    );
  }

  if (!country) {
    return (
      <section className="country-section">
        <div className="container">
          <div className="country-card">
            <p>No hay información disponible.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="country-section">
      <div className="container">
        <div className="country-card">
          <div className="country-card__heading">
            <div>
              <p className="country-card__label">
                Información del país
              </p>

              <h2>{country.name}</h2>

              <p>
                Información obtenida desde la API del Banco Mundial.
              </p>
            </div>

            <div className="country-card__code">
              {country.iso2Code}
            </div>
          </div>

          <div className="country-card__grid">
            <article className="country-card__item">
              <span>Capital</span>

              <strong>
                {country.capitalCity || "No disponible"}
              </strong>
            </article>

            <article className="country-card__item">
              <span>Región</span>

              <strong>
                {country.region.value || "No disponible"}
              </strong>
            </article>

            <article className="country-card__item">
              <span>Nivel de ingresos</span>

              <strong>
                {country.incomeLevel.value || "No disponible"}
              </strong>
            </article>

            <article className="country-card__item">
              <span>Código internacional</span>

              <strong>{country.id}</strong>
            </article>

            <article className="country-card__item">
              <span>Latitud de la capital</span>

              <strong>
                {country.latitude || "No disponible"}
              </strong>
            </article>

            <article className="country-card__item">
              <span>Longitud de la capital</span>

              <strong>
                {country.longitude || "No disponible"}
              </strong>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}