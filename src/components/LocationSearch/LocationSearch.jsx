import { MALAWI_LOCATIONS } from '../../data/locations';

export default function LocationSearch({ onPick }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">Location Search</label>
      <input
        list="malawi-locations"
        placeholder="Search district or city"
        className="w-full rounded-lg border border-slate-300 p-2"
        onChange={(e) => {
          const match = MALAWI_LOCATIONS.find(
            (loc) => `${loc.name}, ${loc.district}`.toLowerCase() === e.target.value.toLowerCase()
          );
          if (match) onPick(match);
        }}
      />
      <datalist id="malawi-locations">
        {MALAWI_LOCATIONS.map((loc) => (
          <option key={loc.name} value={`${loc.name}, ${loc.district}`} />
        ))}
      </datalist>
    </div>
  );
}
