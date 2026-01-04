interface CityFilterProps {
  value: string;
  onChange: (val: string) => void;
}

export default function CityFilter({ value, onChange }: CityFilterProps) {
  return (
    <input
      type="text"
      placeholder="Filter by city..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="mb-2 p-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 w-full transition duration-200"
    />
  );
}
