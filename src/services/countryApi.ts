import type {
  Country,
  CountryApiResponse,
} from "../types/country.types";

const COUNTRY_API_URL =
  "https://api.worldbank.org/v2/country/PE?format=json";

export async function getPeruInformation(): Promise<Country> {
  const response = await fetch(COUNTRY_API_URL);

  if (!response.ok) {
    throw new Error(
      "No se pudo obtener la información del país.",
    );
  }

  const data: CountryApiResponse = await response.json();

  const countries = data[1];
  const peru = countries?.[0];

  if (!peru) {
    throw new Error(
      "La API no devolvió información del Perú.",
    );
  }

  return peru;
}