import WeatherDay from './WeatherDay';

export default function WeatherForecast({ weather, loading, error }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4">
      <h2 className="mb-3 text-lg font-semibold">7-Day Weather Forecast</h2>
      {loading && <p className="text-sm text-slate-600">Loading weather data...</p>}
      {error && <p className="text-sm text-rose-700">{error}</p>}
      {!loading && !error && weather.length > 0 && (
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4 lg:grid-cols-7">
          {weather.map((day) => (
            <WeatherDay key={day.date} day={day} />
          ))}
        </div>
      )}
      {!loading && !error && weather.length === 0 && (
        <p className="text-sm text-slate-600">Pick a location to see forecast.</p>
      )}
    </section>
  );
}
