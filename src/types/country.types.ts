export interface CountryCategory {
  id: string;
  iso2code: string;
  value: string;
}

export interface Country {
  id: string;
  iso2Code: string;
  name: string;
  region: CountryCategory;
  adminregion: CountryCategory;
  incomeLevel: CountryCategory;
  lendingType: CountryCategory;
  capitalCity: string;
  longitude: string;
  latitude: string;
}

interface CountryResponseMetadata {
  page: number;
  pages: number;
  per_page: string;
  total: number;
}

export type CountryApiResponse = [
  CountryResponseMetadata,
  Country[],
];