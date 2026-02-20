export async function fetchWeather(lat, lng) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max&timezone=Africa/Blantyre&forecast_days=7`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to load weather forecast');
  const data = await res.json();

  return data.daily.time.map((date, index) => ({
    date,
    weatherCode: data.daily.weather_code[index],
    max: data.daily.temperature_2m_max[index],
    min: data.daily.temperature_2m_min[index],
    precipitation: data.daily.precipitation_sum[index],
    rainProbability: data.daily.precipitation_probability_max[index]
  }));
}

export function weatherIcon(code) {
  if (code <= 1) return '☀️';
  if (code <= 3) return '⛅';
  if (code <= 55) return '🌧️';
  if (code <= 75) return '🌦️';
  return '⛈️';
}
