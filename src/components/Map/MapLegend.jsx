const items = [
  ['#166534', '4.5 - 5.0 (High)'],
  ['#65a30d', '3.5 - 4.4 (Good)'],
  ['#ca8a04', '2.5 - 3.4 (Moderate)'],
  ['#ea580c', '1.5 - 2.4 (Marginal)'],
  ['#be123c', '1.0 - 1.4 (Low)']
];

export default function MapLegend() {
  return (
    <div className="absolute bottom-3 left-3 z-[1000] rounded-lg bg-white/90 p-3 text-xs shadow">
      <p className="mb-2 font-semibold">Suitability Legend</p>
      {items.map(([color, label]) => (
        <div key={label} className="mb-1 flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded" style={{ backgroundColor: color }} />
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
