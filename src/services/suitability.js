const cropBias = {
  maize: 0.2,
  groundnuts: 0,
  beans: -0.2,
  soybeans: 0.1,
  sweet_potatoes: 0.3
};

export function calculateSuitability({ lat, lng }, crop) {
  const rainfall = clamp(3 + (Math.sin(lat) + 1), 1, 5);
  const temperature = clamp(3 + (Math.cos(lng) + cropBias[crop]), 1, 5);
  const soil = clamp(2.8 + pseudoRandom(lat * lng), 1, 5);
  const elevation = clamp(2.5 + pseudoRandom(lat + lng), 1, 5);
  const slope = clamp(3 + pseudoRandom(lat - lng), 1, 5);

  const score =
    rainfall * 0.35 +
    temperature * 0.3 +
    soil * 0.2 +
    elevation * 0.1 +
    slope * 0.05;

  return {
    score: Number(score.toFixed(1)),
    factors: {
      rainfall: Number(rainfall.toFixed(1)),
      temperature: Number(temperature.toFixed(1)),
      soil: Number(soil.toFixed(1)),
      elevation: Number(elevation.toFixed(1)),
      slope: Number(slope.toFixed(1))
    }
  };
}

export function scoreLabel(score) {
  if (score >= 4.5) return { text: 'High', color: 'text-emerald-700' };
  if (score >= 3.5) return { text: 'Good', color: 'text-lime-700' };
  if (score >= 2.5) return { text: 'Moderate', color: 'text-amber-700' };
  if (score >= 1.5) return { text: 'Marginal', color: 'text-orange-700' };
  return { text: 'Low', color: 'text-rose-700' };
}

export function recommendation(score, weatherSummary) {
  if (!weatherSummary) return 'Select a location to generate weather-aware recommendations.';
  if (score >= 4.5 && weatherSummary.precipitation < 10) {
    return 'Suitability is high, but rainfall is limited. Delay planting briefly or use moisture conservation techniques.';
  }
  if (score >= 3.5 && weatherSummary.precipitation > 50) {
    return 'Conditions are promising. Prepare drainage channels to reduce waterlogging risk.';
  }
  if (score < 2.5) {
    return 'Suitability is low. Consider drought-tolerant varieties and staggered planting dates.';
  }
  return 'Conditions are acceptable. Maintain good agronomic practices and monitor the 7-day forecast daily.';
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function pseudoRandom(seed) {
  return ((Math.sin(seed * 99.91) + 1) / 2) * 2 - 1;
}
