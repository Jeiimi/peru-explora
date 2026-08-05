import L from "leaflet";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
} from "react-leaflet";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

interface DestinationMapProps {
  name: string;
  latitude: number;
  longitude: number;
}

const destinationMarkerIcon = L.icon({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,

  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function DestinationMap({
  name,
  latitude,
  longitude,
}: DestinationMapProps) {
  const position: [number, number] = [
    latitude,
    longitude,
  ];

  return (
    <section className="map-section">
      <div className="map-section__heading">
        <p className="map-section__label">
          Ubicación en el mapa
        </p>

        <h2>{name}</h2>
      </div>

      <MapContainer
        key={`${latitude}-${longitude}`}
        className="destination-map"
        center={position}
        zoom={14}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker
          position={position}
          icon={destinationMarkerIcon}
        >
          <Popup>
            <strong>{name}</strong>

            <br />

            Destino turístico del Perú
          </Popup>
        </Marker>
      </MapContainer>
    </section>
  );
}