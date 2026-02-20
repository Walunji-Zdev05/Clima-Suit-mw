export default function RecommendationPanel({ recommendation }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4">
      <h2 className="text-lg font-semibold">💡 Smart Recommendation</h2>
      <p className="mt-2 text-sm text-slate-700">{recommendation}</p>
    </section>
  );
}
