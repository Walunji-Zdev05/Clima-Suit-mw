import { weatherIcon } from '../../services/weather';

export default function WeatherDay({ day }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-3 text-center text-sm">
      <p className="font-medium">{new Date(day.date).toLocaleDateString('en-MW', { weekday: 'short' })}</p>
      <p className="my-1 text-2xl">{weatherIcon(day.weatherCode)}</p>
      <p>{day.max}° / {day.min}°C</p>
      <p className="text-xs text-slate-600">🌧️ {day.precipitation} mm</p>
      <p className="text-xs text-slate-600">☔ {day.rainProbability}%</p>
    </article>
  );
}
