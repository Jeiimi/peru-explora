import { useCallback, useEffect, useState } from "react";
import { getPeruInformation } from "../services/countryApi";
import type { Country } from "../types/country.types";

interface UseCountryResult {
  country: Country | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useCountry(): UseCountryResult {
  const [country, setCountry] = useState<Country | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  const fetchCountry = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const countryData = await getPeruInformation();

      setCountry(countryData);
    } catch (caughtError: unknown) {
      const message =
        caughtError instanceof Error
          ? caughtError.message
          : "Ocurrió un error inesperado.";

      setError(message);
      setCountry(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCountry();
  }, [fetchCountry]);

  return {
    country,
    isLoading,
    error,
    refetch: fetchCountry,
  };
}