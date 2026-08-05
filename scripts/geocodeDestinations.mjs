import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);

const creditsFile = path.resolve(
  currentDirectory,
  "image-credits.json",
);

const coordinatesFile = path.resolve(
  currentDirectory,
  "destination-coordinates.json",
);

const failedFile = path.resolve(
  currentDirectory,
  "failed-geocoding.json",
);

const USER_AGENT =
  "PeruExplora/1.0 (https://github.com/Jeiimi/peru-explora)";

function wait(milliseconds) {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}

function createSlug(fileName) {
  return path.basename(
    fileName,
    path.extname(fileName),
  );
}

async function readJsonFile(filePath, defaultValue) {
  try {
    const content = await fs.readFile(
      filePath,
      "utf8",
    );

    return JSON.parse(content);
  } catch {
    return defaultValue;
  }
}

async function saveJson(filePath, data) {
  await fs.writeFile(
    filePath,
    JSON.stringify(data, null, 2),
    "utf8",
  );
}

async function searchCoordinates(query) {
  const parameters = new URLSearchParams({
    q: query,
    format: "jsonv2",
    limit: "1",
    countrycodes: "pe",
    addressdetails: "1",
    "accept-language": "es",
  });

  const url =
    "https://nominatim.openstreetmap.org/search?" +
    parameters.toString();

  const response = await fetch(url, {
    headers: {
      "User-Agent": USER_AGENT,
      Accept: "application/json",
      "Accept-Language": "es,en;q=0.8",
    },
  });

  if (!response.ok) {
    throw new Error(
      `Nominatim respondió con estado ${response.status}`,
    );
  }

  const results = await response.json();

  if (!Array.isArray(results) || results.length === 0) {
    return null;
  }

  const firstResult = results[0];

  const latitude = Number(firstResult.lat);
  const longitude = Number(firstResult.lon);

  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude)
  ) {
    return null;
  }

  return {
    latitude,
    longitude,
    displayName:
      firstResult.display_name ??
      query,
    osmType:
      firstResult.osm_type ??
      null,
    osmId:
      firstResult.osm_id ??
      null,
  };
}

async function run() {
  const imageCredits = await readJsonFile(
    creditsFile,
    [],
  );

  if (!Array.isArray(imageCredits)) {
    throw new Error(
      "image-credits.json no tiene un formato válido.",
    );
  }

  const coordinates = await readJsonFile(
    coordinatesFile,
    {},
  );

  const failed = [];

  console.log(
    `\nSe procesarán ${imageCredits.length} destinos.\n`,
  );

  for (
    let index = 0;
    index < imageCredits.length;
    index += 1
  ) {
    const item = imageCredits[index];

    const destination =
      item.destination;

    const fileName =
      item.fileName;

    if (!destination || !fileName) {
      continue;
    }

    const slug = createSlug(fileName);

    console.log(
      `[${index + 1}/${imageCredits.length}] ${destination}`,
    );

    if (
      coordinates[slug]?.latitude !== undefined &&
      coordinates[slug]?.longitude !== undefined
    ) {
      console.log(
        `Ya existen coordenadas para: ${slug}\n`,
      );

      continue;
    }

    try {
      const query = destination
        .toLowerCase()
        .includes("peru")
        ? destination
        : `${destination}, Peru`;

      console.log(`Buscando: ${query}`);

      const result =
        await searchCoordinates(query);

      if (!result) {
        throw new Error(
          "No se encontró una ubicación.",
        );
      }

      coordinates[slug] = {
        latitude: result.latitude,
        longitude: result.longitude,
        displayName: result.displayName,
      };

      await saveJson(
        coordinatesFile,
        coordinates,
      );

      console.log(
        `Guardado: ${result.latitude}, ${result.longitude}`,
      );

      console.log(
        `Coincidencia: ${result.displayName}\n`,
      );

      await wait(1300);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Error desconocido";

      console.error(
        `Error con ${destination}: ${message}\n`,
      );

      failed.push({
        destination,
        fileName,
        message,
      });

      await saveJson(
        failedFile,
        failed,
      );

      await wait(2000);
    }
  }

  await saveJson(
    coordinatesFile,
    coordinates,
  );

  await saveJson(
    failedFile,
    failed,
  );

  console.log("====================================");
  console.log("Geocodificación terminada");
  console.log("====================================");

  console.log(
    `Coordenadas disponibles: ${
      Object.keys(coordinates).length
    }`,
  );

  console.log(
    `Ubicaciones fallidas: ${failed.length}`,
  );

  console.log(
    `Archivo: ${coordinatesFile}`,
  );
}

run().catch((error) => {
  console.error(
    error instanceof Error
      ? error.message
      : error,
  );

  process.exitCode = 1;
});