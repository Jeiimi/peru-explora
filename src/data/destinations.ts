import machuPicchuImage from "../assets/destinations/machu-picchu.jpg";
import lagoTiticacaImage from "../assets/destinations/lago-titicaca.jpg";
import lineasNazcaImage from "../assets/destinations/lineas-nazca.jpg";
import montanaColoresImage from "../assets/destinations/montana-colores.jpg";
import paracasImage from "../assets/destinations/paracas.jpg";
import arequipaImage from "../assets/destinations/arequipa.jpg";

import type { Destination } from "../types/destination.types";

export const destinations: Destination[] = [
  {
    id: 1,
    name: "Machu Picchu",
    region: "Cusco",
    description:
      "Una antigua ciudad inca ubicada entre montañas. Es uno de los destinos más conocidos del Perú.",
    image: machuPicchuImage,
    category: "Historia",
    latitude: -13.1631,
    longitude: -72.545,
  },
  {
    id: 2,
    name: "Lago Titicaca",
    region: "Puno",
    description:
      "Un lago famoso por sus islas, paisajes y comunidades tradicionales.",
    image: lagoTiticacaImage,
    category: "Naturaleza",
    latitude: -15.84,
    longitude: -69.33,
  },
  {
    id: 3,
    name: "Líneas de Nazca",
    region: "Ica",
    description:
      "Grandes figuras trazadas sobre el desierto que siguen sorprendiendo a visitantes e investigadores.",
    image: lineasNazcaImage,
    category: "Historia",
    latitude: -14.739,
    longitude: -75.13,
  },
  {
    id: 4,
    name: "Montaña de Siete Colores",
    region: "Cusco",
    description:
      "Una montaña conocida por sus franjas de colores naturales y sus rutas de caminata.",
    image: montanaColoresImage,
    category: "Aventura",
    latitude: -13.8697,
    longitude: -71.3031,
  },
  {
    id: 5,
    name: "Reserva Nacional de Paracas",
    region: "Ica",
    description:
      "Una reserva donde se unen el desierto, el océano y una gran variedad de fauna.",
    image: paracasImage,
    category: "Naturaleza",
    latitude: -13.9,
    longitude: -76.25,
  },
  {
    id: 6,
    name: "Centro Histórico de Arequipa",
    region: "Arequipa",
    description:
      "Una zona reconocida por sus construcciones de sillar y su arquitectura colonial.",
    image: arequipaImage,
    category: "Cultura",
    latitude: -16.3988,
    longitude: -71.5369,
  },
];