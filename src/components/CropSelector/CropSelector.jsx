import { CROPS } from '../../data/locations';

export default function CropSelector({ crop, onChange }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">Crop Selector</label>
      <select
        value={crop}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-300 p-2"
      >
        {CROPS.map((item) => (
          <option key={item.id} value={item.id}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
}
