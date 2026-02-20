import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header/Header';
import CropSelector from './components/CropSelector/CropSelector';
import LocationSearch from './components/LocationSearch/LocationSearch';
import Map from './components/Map/Map';
import SuitabilityInfo from './components/SuitabilityInfo/SuitabilityInfo';
import WeatherForecast from './components/WeatherForecast/WeatherForecast';
import RecommendationPanel from './components/RecommendationPanel/RecommendationPanel';
import ClimateDashboard from './components/ClimateDashboard/ClimateDashboard';
import { calculateSuitability, recommendation } from './services/suitability';
import { fetchWeather } from './services/weather';

export default function App() {
  const [crop, setCrop] = useState('maize');
  const [location, setLocation] = useState(null);
  const [weather, setWeather] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const suitability = useMemo(() => {
    if (!location) return null;
    return calculateSuitability(location, crop);
  }, [location, crop]);

  useEffect(() => {
    if (!location) return;
    setLoading(true);
    setError('');
    fetchWeather(location.lat, location.lng)
      .then(setWeather)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [location]);

  const weatherSummary = weather.length
    ? { precipitation: weather.reduce((sum, item) => sum + item.precipitation, 0) }
    : null;

  const advice = recommendation(suitability?.score ?? 0, weatherSummary);

  return (
    <main className="mx-auto max-w-7xl space-y-4 p-4">
      <Header />

      <section className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
          <div className="grid gap-3 md:grid-cols-2">
            <CropSelector crop={crop} onChange={setCrop} />
            <LocationSearch onPick={setLocation} />
          </div>
          <Map location={location} score={suitability?.score ?? 0} onMapClick={(coords) => setLocation(coords)} />
        </div>

        <div className="space-y-4">
          <SuitabilityInfo suitability={suitability} />
          <RecommendationPanel recommendation={advice} />
          <ClimateDashboard />
        </div>
      </section>

      <WeatherForecast weather={weather} loading={loading} error={error} />
    </main>
  );
}
