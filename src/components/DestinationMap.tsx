import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
} from "react-leaflet";

interface DestinationMapProps {
  name: string;
  latitude: number;
  longitude: number;
}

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
        className="destination-map"
        center={position}
        zoom={12}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={position}>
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