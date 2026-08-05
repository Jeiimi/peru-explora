import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);

const outputDirectory = path.resolve(
  currentDirectory,
  "../src/assets/destinations",
);

const failedReportPath = path.resolve(
  currentDirectory,
  "failed-destinations.json",
);

const USER_AGENT =
  "PeruExplora/1.0 (https://github.com/Jeiimi/peru-explora)";

const destinations = [
  "Machu Picchu Peru",
  "Lago Titicaca Peru",
  "Lineas de Nazca Peru",
  "Montana de Siete Colores Peru",
  "Reserva Nacional de Paracas Peru",
  "Centro Historico de Arequipa Peru",
  "Kuelap Peru",
  "Huacachina Peru",
  "Canon del Colca Peru",
  "Parque Nacional Huascaran Peru",
  "Choquequirao Peru",
  "Sacsayhuaman Peru",
  "Valle Sagrado Peru",
  "Moray Cusco Peru",
  "Salineras de Maras Peru",
  "Ollantaytambo Peru",
  "Pisac Peru",
  "Laguna Humantay Peru",
  "Cordillera Huayhuash Peru",
  "Laguna 69 Peru",
  "Nevado Pastoruri Peru",
  "Chavin de Huantar Peru",
  "Chan Chan Peru",
  "Huaca de la Luna Peru",
  "Museo Tumbas Reales de Sipan Peru",
  "Catarata de Gocta Peru",
  "Catarata de Yumbilla Peru",
  "Catarata Ahuashiyacu Peru",
  "Laguna Azul Tarapoto Peru",
  "Reserva Nacional Pacaya Samiria Peru",
  "Rio Amazonas Iquitos Peru",
  "Iquitos Peru",
  "Reserva Nacional Tambopata Peru",
  "Parque Nacional del Manu Peru",
  "Puerto Maldonado Peru",
  "Marcahuasi Peru",
  "Lomas de Lachay Peru",
  "Ciudad Sagrada de Caral Peru",
  "Santuario Arqueologico de Pachacamac Peru",
  "Barranco Lima Peru",
  "Costa Verde Lima Peru",
  "Plaza Mayor de Lima Peru",
  "Islas Ballestas Peru",
  "Candelabro de Paracas Peru",
  "Tacna Peru",
  "Arco Parabolico Tacna Peru",
  "Punta Sal Tumbes Peru",
  "Mancora Piura Peru",
  "Manglares de Tumbes Peru",
  "Bosque de Piedras de Huayllay Peru",
  "Ayacucho Peru",
  "Pampa de Quinua Peru",
  "Vilcashuaman Peru",
  "Complejo Arqueologico de Wari Peru",
  "Bosque de Piedras Cumbemayo Peru",
  "Ventanillas de Otuzco Peru",
  "Banos del Inca Cajamarca Peru",
  "Fortaleza de Paramonga Peru",
  "Playa Zorritos Tumbes Peru",
  "Playa Pocitas Mancora Peru",
];

function wait(milliseconds) {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}

function createFileName(destinationName) {
  return destinationName
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\bperu\b/g, "")
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

async function fileExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function fetchWithRetry(
  url,
  options = {},
  maximumAttempts = 4,
) {
  let lastError = null;

  for (
    let attempt = 1;
    attempt <= maximumAttempts;
    attempt += 1
  ) {
    try {
      const response = await fetch(url, options);

      if (response.ok) {
        return response;
      }

      const shouldRetry =
        response.status === 429 ||
        response.status === 403 ||
        response.status >= 500;

      if (!shouldRetry) {
        throw new Error(
          `Solicitud rechazada con estado ${response.status}`,
        );
      }

      lastError = new Error(
        `Solicitud rechazada con estado ${response.status}`,
      );

      if (attempt < maximumAttempts) {
        const waitingTime =
          2000 * 2 ** (attempt - 1);

        console.log(
          `Reintento ${attempt}/${maximumAttempts}. ` +
            `Esperando ${waitingTime / 1000} segundos...`,
        );

        await wait(waitingTime);
      }
    } catch (error) {
      lastError =
        error instanceof Error
          ? error
          : new Error("Error desconocido");

      if (attempt < maximumAttempts) {
        const waitingTime =
          2000 * 2 ** (attempt - 1);

        console.log(
          `Error de conexión. Esperando ` +
            `${waitingTime / 1000} segundos...`,
        );

        await wait(waitingTime);
      }
    }
  }

  throw (
    lastError ??
    new Error("No se pudo completar la solicitud.")
  );
}

async function findImageInformation(searchTerm) {
  const parameters = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: `${searchTerm} filetype:bitmap`,
    gsrnamespace: "6",
    gsrlimit: "10",
    prop: "imageinfo",
    iiprop: "url|mime",
    iiurlwidth: "1200",
    format: "json",
    formatversion: "2",
  });

  const apiUrl =
    "https://commons.wikimedia.org/w/api.php?" +
    parameters.toString();

  const response = await fetchWithRetry(apiUrl, {
    headers: {
      "User-Agent": USER_AGENT,
      "Api-User-Agent": USER_AGENT,
      Accept: "application/json",
      "Accept-Language": "es,en;q=0.8",
    },
  });

  const data = await response.json();

  if (data.error) {
    throw new Error(
      data.error.info ??
        "Wikimedia devolvió un error.",
    );
  }

  const pages = data.query?.pages ?? [];

  const validPage = pages.find((page) => {
    const imageInfo = page.imageinfo?.[0];

    if (!imageInfo) {
      return false;
    }

    const mime =
      imageInfo.thumbmime ??
      imageInfo.mime ??
      "";

    return [
      "image/jpeg",
      "image/png",
      "image/webp",
    ].includes(mime);
  });

  const imageInfo =
    validPage?.imageinfo?.[0];

  if (!imageInfo) {
    return null;
  }

  return {
    imageUrl:
      imageInfo.thumburl ??
      imageInfo.url ??
      null,

    sourceUrl:
      imageInfo.descriptionurl ??
      null,

    title:
      validPage.title ??
      searchTerm,
  };
}

async function downloadAndConvertImage(
  imageUrl,
  outputPath,
) {
  const response = await fetchWithRetry(imageUrl, {
    headers: {
      "User-Agent": USER_AGENT,
      "Api-User-Agent": USER_AGENT,
      Accept: "image/*",
      "Accept-Language": "es,en;q=0.8",
    },
  });

  const contentType =
    response.headers.get("content-type") ?? "";

  if (!contentType.startsWith("image/")) {
    throw new Error(
      `La respuesta no es una imagen: ${contentType}`,
    );
  }

  const inputBuffer = Buffer.from(
    await response.arrayBuffer(),
  );

  await sharp(inputBuffer)
    .rotate()
    .resize({
      width: 1200,
      height: 800,
      fit: "cover",
      position: "centre",
      withoutEnlargement: false,
    })
    .webp({
      quality: 82,
    })
    .toFile(outputPath);
}

async function run() {
  await fs.mkdir(outputDirectory, {
    recursive: true,
  });

  const failedDestinations = [];
  const downloadedImages = [];

  console.log(
    `\nSe procesarán ${destinations.length} destinos.\n`,
  );

  for (
    let index = 0;
    index < destinations.length;
    index += 1
  ) {
    const destination = destinations[index];

    const baseName =
      createFileName(destination);

    const fileName =
      `${baseName}.webp`;

    const outputPath = path.join(
      outputDirectory,
      fileName,
    );

    console.log(
      `[${index + 1}/${destinations.length}] ` +
        `${destination}`,
    );

    if (await fileExists(outputPath)) {
      console.log(
        `Ya existe: ${fileName}\n`,
      );

      continue;
    }

    try {
      console.log("Buscando imagen...");

      const imageInformation =
        await findImageInformation(
          destination,
        );

      if (
        !imageInformation ||
        !imageInformation.imageUrl
      ) {
        throw new Error(
          "No se encontró una imagen adecuada.",
        );
      }

      console.log("Descargando imagen...");

      await downloadAndConvertImage(
        imageInformation.imageUrl,
        outputPath,
      );

      downloadedImages.push({
        destination,
        fileName,
        sourceUrl:
          imageInformation.sourceUrl,
        title:
          imageInformation.title,
      });

      console.log(
        `Guardada correctamente: ${fileName}\n`,
      );

      await wait(2500);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Error desconocido";

      console.error(
        `No se pudo descargar ${destination}: ` +
          `${message}\n`,
      );

      failedDestinations.push({
        destination,
        fileName,
        message,
      });

      await wait(5000);
    }
  }

  await fs.writeFile(
    failedReportPath,
    JSON.stringify(
      failedDestinations,
      null,
      2,
    ),
    "utf8",
  );

  const creditsPath = path.resolve(
    currentDirectory,
    "image-credits.json",
  );

  await fs.writeFile(
    creditsPath,
    JSON.stringify(
      downloadedImages,
      null,
      2,
    ),
    "utf8",
  );

  console.log("====================================");
  console.log("Proceso terminado");
  console.log("====================================");

  console.log(
    `Imágenes descargadas: ${downloadedImages.length}`,
  );

  console.log(
    `Descargas fallidas: ${failedDestinations.length}`,
  );

  console.log(
    `Carpeta de imágenes: ${outputDirectory}`,
  );

  console.log(
    `Reporte de errores: ${failedReportPath}`,
  );

  console.log(
    `Créditos: ${creditsPath}`,
  );
}

run().catch((error) => {
  const message =
    error instanceof Error
      ? error.message
      : "Error general desconocido";

  console.error(
    `El proceso terminó con un error: ${message}`,
  );

  process.exitCode = 1;
});