import { scoreLabel } from '../../services/suitability';

const factorLabels = {
  rainfall: 'Rainfall',
  temperature: 'Temperature',
  soil: 'Soil',
  elevation: 'Elevation',
  slope: 'Slope'
};

export default function SuitabilityInfo({ suitability }) {
  if (!suitability) {
    return <p className="rounded-lg bg-slate-100 p-3 text-sm text-slate-600">Click on map or choose location to calculate suitability.</p>;
  }

  const label = scoreLabel(suitability.score);
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4">
      <h2 className="text-lg font-semibold">Suitability Score</h2>
      <div className="mt-2 flex items-end gap-2">
        <span className="text-4xl font-bold">{suitability.score}</span>
        <span className="text-slate-500">/ 5.0</span>
        <span className={`ml-2 text-sm font-semibold ${label.color}`}>{label.text}</span>
      </div>
      <div className="mt-4 space-y-2">
        {Object.entries(suitability.factors).map(([key, value]) => (
          <div key={key}>
            <div className="mb-1 flex justify-between text-sm">
              <span>{factorLabels[key]}</span>
              <span>{value}</span>
            </div>
            <div className="h-2 rounded bg-slate-100">
              <div className="h-2 rounded bg-emerald-600" style={{ width: `${(value / 5) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
