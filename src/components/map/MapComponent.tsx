import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import type { Station } from "../../types/station";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

interface MapComponentProps {
  stations: Station[];
  highlightedStationId?: number;
}

export default function MapComponent({
  stations,
  highlightedStationId,
}: MapComponentProps) {
  const germanyCenter: L.LatLngExpression = [51.1657, 10.4515];

  return (
    <MapContainer
      center={germanyCenter}
      zoom={6}
      scrollWheelZoom={true}
      className="w-full h-125 rounded-xl shadow-md"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />

      {stations.map((station) => (
        <Marker
          key={station.id}
          position={[station.lat, station.lng]}
          opacity={highlightedStationId === station.id ? 1 : 0.7}
        >
          <Popup>
            <strong>{station.name}</strong>
            <br />
            {station.city}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
