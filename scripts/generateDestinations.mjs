import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);

const imagesDirectory = path.resolve(
  currentDirectory,
  "../src/assets/destinations",
);

const outputFile = path.resolve(
  currentDirectory,
  "../src/data/destinations.ts",
);

const coordinatesFile = path.resolve(
  currentDirectory,
  "destination-coordinates.json",
);

const metadata = {
  "machu-picchu": ["Machu Picchu", "Cusco", "Historia"],
  "lago-titicaca": ["Lago Titicaca", "Puno", "Naturaleza"],
  "lineas-de-nazca": ["Líneas de Nazca", "Ica", "Historia"],
  "montana-de-siete-colores": [
    "Montaña de Siete Colores",
    "Cusco",
    "Aventura",
  ],
  "reserva-nacional-de-paracas": [
    "Reserva Nacional de Paracas",
    "Ica",
    "Naturaleza",
  ],
  "centro-historico-de-arequipa": [
    "Centro Histórico de Arequipa",
    "Arequipa",
    "Cultura",
  ],
  kuelap: ["Kuélap", "Amazonas", "Historia"],
  huacachina: ["Oasis de Huacachina", "Ica", "Aventura"],
  "canon-del-colca": [
    "Cañón del Colca",
    "Arequipa",
    "Naturaleza",
  ],
  "parque-nacional-huascaran": [
    "Parque Nacional Huascarán",
    "Áncash",
    "Naturaleza",
  ],
  choquequirao: ["Choquequirao", "Cusco", "Historia"],
  sacsayhuaman: ["Sacsayhuamán", "Cusco", "Historia"],
  "valle-sagrado": [
    "Valle Sagrado de los Incas",
    "Cusco",
    "Cultura",
  ],
  "moray-cusco": ["Moray", "Cusco", "Historia"],
  "salineras-de-maras": [
    "Salineras de Maras",
    "Cusco",
    "Cultura",
  ],
  ollantaytambo: [
    "Ollantaytambo",
    "Cusco",
    "Historia",
  ],
  pisac: ["Písac", "Cusco", "Historia"],
  "laguna-humantay": [
    "Laguna Humantay",
    "Cusco",
    "Aventura",
  ],
  "cordillera-huayhuash": [
    "Cordillera Huayhuash",
    "Áncash",
    "Aventura",
  ],
  "laguna-69": ["Laguna 69", "Áncash", "Aventura"],
  "nevado-pastoruri": [
    "Nevado Pastoruri",
    "Áncash",
    "Naturaleza",
  ],
  "chavin-de-huantar": [
    "Chavín de Huántar",
    "Áncash",
    "Historia",
  ],
  "chan-chan": ["Chan Chan", "La Libertad", "Historia"],
  "huaca-de-la-luna": [
    "Huaca de la Luna",
    "La Libertad",
    "Historia",
  ],
  "museo-tumbas-reales-de-sipan": [
    "Museo Tumbas Reales de Sipán",
    "Lambayeque",
    "Cultura",
  ],
  "catarata-de-gocta": [
    "Catarata de Gocta",
    "Amazonas",
    "Naturaleza",
  ],
  "catarata-ahuashiyacu": [
    "Catarata de Ahuashiyacu",
    "San Martín",
    "Naturaleza",
  ],
  "laguna-azul-tarapoto": [
    "Laguna Azul",
    "San Martín",
    "Naturaleza",
  ],
  "reserva-nacional-pacaya-samiria": [
    "Reserva Nacional Pacaya Samiria",
    "Loreto",
    "Naturaleza",
  ],
  "rio-amazonas-iquitos": [
    "Río Amazonas",
    "Loreto",
    "Naturaleza",
  ],
  iquitos: ["Iquitos", "Loreto", "Cultura"],
  "reserva-nacional-tambopata": [
    "Reserva Nacional Tambopata",
    "Madre de Dios",
    "Naturaleza",
  ],
  "parque-nacional-del-manu": [
    "Parque Nacional del Manu",
    "Madre de Dios",
    "Naturaleza",
  ],
  "puerto-maldonado": [
    "Puerto Maldonado",
    "Madre de Dios",
    "Cultura",
  ],
  marcahuasi: ["Marcahuasi", "Lima", "Aventura"],
  "lomas-de-lachay": [
    "Lomas de Lachay",
    "Lima",
    "Naturaleza",
  ],
  "ciudad-sagrada-de-caral": [
    "Ciudad Sagrada de Caral",
    "Lima",
    "Historia",
  ],
  "santuario-arqueologico-de-pachacamac": [
    "Santuario Arqueológico de Pachacámac",
    "Lima",
    "Historia",
  ],
  "barranco-lima": ["Barranco", "Lima", "Cultura"],
  "costa-verde-lima": [
    "Costa Verde",
    "Lima",
    "Naturaleza",
  ],
  "plaza-mayor-de-lima": [
    "Plaza Mayor de Lima",
    "Lima",
    "Cultura",
  ],
  "islas-ballestas": [
    "Islas Ballestas",
    "Ica",
    "Naturaleza",
  ],
  "candelabro-de-paracas": [
    "Candelabro de Paracas",
    "Ica",
    "Historia",
  ],
  tacna: ["Ciudad de Tacna", "Tacna", "Cultura"],
  "arco-parabolico-tacna": [
    "Arco Parabólico de Tacna",
    "Tacna",
    "Cultura",
  ],
  "punta-sal-tumbes": [
    "Punta Sal",
    "Tumbes",
    "Naturaleza",
  ],
  "mancora-piura": [
    "Máncora",
    "Piura",
    "Naturaleza",
  ],
  "manglares-de-tumbes": [
    "Manglares de Tumbes",
    "Tumbes",
    "Naturaleza",
  ],
  "bosque-de-piedras-de-huayllay": [
    "Bosque de Piedras de Huayllay",
    "Pasco",
    "Naturaleza",
  ],
  ayacucho: ["Ciudad de Ayacucho", "Ayacucho", "Cultura"],
  "pampa-de-quinua": [
    "Pampa de Quinua",
    "Ayacucho",
    "Historia",
  ],
  vilcashuaman: [
    "Vilcashuamán",
    "Ayacucho",
    "Historia",
  ],
  "complejo-arqueologico-de-wari": [
    "Complejo Arqueológico de Wari",
    "Ayacucho",
    "Historia",
  ],
  "bosque-de-piedras-cumbemayo": [
    "Cumbemayo",
    "Cajamarca",
    "Naturaleza",
  ],
  "ventanillas-de-otuzco": [
    "Ventanillas de Otuzco",
    "Cajamarca",
    "Historia",
  ],
  "banos-del-inca-cajamarca": [
    "Baños del Inca",
    "Cajamarca",
    "Cultura",
  ],
  "fortaleza-de-paramonga": [
    "Fortaleza de Paramonga",
    "Lima",
    "Historia",
  ],
};

const coordinates = {
  "machu-picchu": [-13.1631, -72.545],
  "lago-titicaca": [-15.84, -69.33],
  "lineas-de-nazca": [-14.739, -75.13],
  "montana-de-siete-colores": [-13.8697, -71.3031],
  "reserva-nacional-de-paracas": [-13.9, -76.25],
  "centro-historico-de-arequipa": [-16.3988, -71.5369],
  kuelap: [-6.4175, -77.9207],
  huacachina: [-14.0858, -75.758],
  "canon-del-colca": [-15.5917, -71.8742],
  "parque-nacional-huascaran": [-9.3974, -77.4085],
};

function createGenericDescription(
  name,
  region,
  category,
) {
  if (category === "Historia") {
    return `${name} es un importante destino histórico ubicado en la región ${region}, reconocido por su valor cultural y arqueológico.`;
  }

  if (category === "Naturaleza") {
    return `${name} es un destino natural ubicado en la región ${region}, ideal para conocer los paisajes y la diversidad del Perú.`;
  }

  if (category === "Aventura") {
    return `${name} es un destino de aventura ubicado en la región ${region}, recomendado para disfrutar actividades al aire libre.`;
  }

  return `${name} es un destino cultural ubicado en la región ${region}, donde se pueden conocer tradiciones y atractivos del Perú.`;
}

function createDefaultName(slug) {
  return slug
    .split("-")
    .map(
      (word) =>
        word.charAt(0).toUpperCase() +
        word.slice(1),
    )
    .join(" ");
}

async function run() {
  const coordinatesContent =
    await fs.readFile(
        coordinatesFile,
        "utf8",
  );

  const generatedCoordinates =
    JSON.parse(coordinatesContent);
  const allFiles = await fs.readdir(imagesDirectory);

  const imageFiles = allFiles
    .filter((fileName) =>
      /\.(webp|jpg|jpeg|png)$/i.test(fileName),
    )

    .filter((fileName) => fileName.endsWith(".webp"))
    .sort((first, second) =>
      first.localeCompare(second, "es"),
    );

  const destinationObjects = imageFiles.map(
    (fileName, index) => {
      const slug = path.basename(
        fileName,
        path.extname(fileName),
      );

      const destinationMetadata =
        metadata[slug] ?? [
          createDefaultName(slug),
          "Perú",
          "Cultura",
        ];

      const [name, region, category] =
        destinationMetadata;

      const destinationCoordinates =
        generatedCoordinates[slug] ??
        coordinates[slug];

      const lines = [
        "  {",
        `    id: ${index + 1},`,
        `    name: ${JSON.stringify(name)},`,
        `    region: ${JSON.stringify(region)},`,
        `    description: ${JSON.stringify(
          createGenericDescription(
            name,
            region,
            category,
          ),
        )},`,
        `    image: getDestinationImage(${JSON.stringify(
          fileName,
        )}),`,
        `    category: ${JSON.stringify(category)},`,
      ];

      if (destinationCoordinates) {
        const latitude =
            Array.isArray(destinationCoordinates)
            ? destinationCoordinates[0]
            : destinationCoordinates.latitude;

        const longitude =
            Array.isArray(destinationCoordinates)
            ? destinationCoordinates[1]
            : destinationCoordinates.longitude;

        if (
            Number.isFinite(latitude) &&
            Number.isFinite(longitude)
        ) {
            lines.push(
            `    latitude: ${latitude},`,
            `    longitude: ${longitude},`,
            );
        }
        }

      lines.push("  }");

      return lines.join("\n");
    },
  );

  const fileContent = `import { getDestinationImage } from "../utils/destinationImages";
import type { Destination } from "../types/destination.types";

export const destinations: Destination[] = [
${destinationObjects.join(",\n")}
];
`;

  await fs.writeFile(
    outputFile,
    fileContent,
    "utf8",
  );

  console.log(
    `Se generaron ${destinationObjects.length} destinos.`,
  );

  console.log(
    `Archivo creado: ${outputFile}`,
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