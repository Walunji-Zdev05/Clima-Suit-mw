const metrics = [
  { label: 'Historical trend (1980-2025)', value: '+1.1°C', tone: 'text-amber-700' },
  { label: 'Projected rainfall shift (2030s)', value: '-4%', tone: 'text-orange-700' },
  { label: 'Drought risk index', value: 'Moderate', tone: 'text-amber-700' },
  { label: 'Flood risk index', value: 'Low-Moderate', tone: 'text-lime-700' }
];

export default function ClimateDashboard() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4">
      <h2 className="mb-3 text-lg font-semibold">📊 Climate Risk Dashboard</h2>
      <div className="grid gap-2 sm:grid-cols-2">
        {metrics.map((item) => (
          <div key={item.label} className="rounded-lg bg-slate-50 p-3">
            <p className="text-xs text-slate-600">{item.label}</p>
            <p className={`text-lg font-bold ${item.tone}`}>{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
