export function getWeatherDescription(
  weatherCode: number,
): string {
  if (weatherCode === 0) {
    return "Cielo despejado";
  }

  if ([1, 2, 3].includes(weatherCode)) {
    return "Parcialmente nublado";
  }

  if ([45, 48].includes(weatherCode)) {
    return "Niebla";
  }

  if ([51, 53, 55, 56, 57].includes(weatherCode)) {
    return "Llovizna";
  }

  if ([61, 63, 65, 66, 67].includes(weatherCode)) {
    return "Lluvia";
  }

  if ([71, 73, 75, 77].includes(weatherCode)) {
    return "Nieve";
  }

  if ([80, 81, 82].includes(weatherCode)) {
    return "Chubascos";
  }

  if ([95, 96, 99].includes(weatherCode)) {
    return "Tormenta";
  }

  return "Condición desconocida";
}