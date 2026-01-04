import CityFilter from "./components/cityFilter/CityFilter";
import MapComponent from "./components/map/MapComponent";
import Spinner from "./components/spinner/Spinner";
import StationsList from "./components/stationList/StationsList";
import { useStations } from "./hooks/useStations";
import { useState } from "react";

export default function App() {
  const { stations, loading, error } = useStations();
  const [highlightedStationId, setHighlightedStationId] = useState<number>();
  const [filterCity, setFilterCity] = useState("");

  if (loading) return <Spinner />;
  if (error) return <div className="text-red-500">{error}</div>;

  const filteredStations = filterCity
    ? stations.filter((s) =>
        s.city.toLowerCase().includes(filterCity.toLowerCase())
      )
    : stations;

  const handleStationClick = (stationId: number) => {
    setHighlightedStationId(stationId);
  };

  return (
    <div className="my-5">
      <div className="flex flex-col justify-center items-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gray-800">
          Germany Train Stations
        </h1>
        <p className="text-gray-600 text-lg mb-4">
          Loaded stations: {stations.length}
        </p>
      </div>
      <div className="p-6 md:p-10 flex flex-col md:flex-row gap-6 bg-gray-50 min-h-screen">
        <div className="md:w-2/3 bg-white rounded-xl shadow-md p-4">
          <MapComponent
            stations={filteredStations}
            highlightedStationId={highlightedStationId}
          />
        </div>

        <div className="md:w-1/3 flex flex-col gap-4">
          <CityFilter value={filterCity} onChange={setFilterCity} />
          <StationsList
            stations={stations}
            filterCity={filterCity}
            onStationClick={handleStationClick}
            highlightedStationId={highlightedStationId}
          />
        </div>
      </div>
    </div>
  );
}
