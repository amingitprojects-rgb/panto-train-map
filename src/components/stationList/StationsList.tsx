import type { Station } from "../../types/station";

interface StationsListProps {
  stations: Station[];
  filterCity: string;
  onStationClick: (stationId: number) => void;
  highlightedStationId?: number;
}

export default function StationsList({
  stations,
  filterCity,
  onStationClick,
  highlightedStationId,
}: StationsListProps) {
  const filteredStations = filterCity
    ? stations.filter((s) =>
        s.city.toLowerCase().includes(filterCity.toLowerCase())
      )
    : stations;

  return (
    <ul className="overflow-y-auto max-h-125">
      {filteredStations.map((station) => (
        <li
          key={station.id}
          onClick={() => onStationClick(station.id)}
          className={`p-3 mb-2 rounded-lg cursor-pointer transition duration-200
        hover:bg-blue-100 ${
          highlightedStationId === station.id
            ? "bg-blue-200 font-semibold shadow-inner"
            : "bg-white"
        }`}
        >
          <div className="text-gray-800">{station.name}</div>
          <div className="text-gray-500 text-sm">{station.city}</div>
        </li>
      ))}
    </ul>
  );
}
