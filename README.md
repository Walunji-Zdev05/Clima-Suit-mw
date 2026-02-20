# 🌱 ClimaSuit Malawi

**Geospatial Crop Climate Suitability & Resilience Planner**

A web-based platform that helps Malawian smallholder farmers and agricultural extension officers make informed decisions about crop selection and climate adaptation strategies using GIS-based multi-criteria analysis combined with real-time weather data.

![ClimaSuit Banner](https://img.shields.io/badge/Climate-Resilience-green) ![React](https://img.shields.io/badge/React-18.2-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8) ![License](https://img.shields.io/badge/License-MIT-yellow)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Demo](#demo)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
- [Data Sources](#data-sources)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

---

## 🌍 Overview

ClimaSuit Malawi addresses a critical gap in agricultural technology by providing **location-specific crop suitability mapping** that factors in both historical climate patterns and future climate projections. Unlike existing apps that focus on general advice or market prices, ClimaSuit leverages GIS analysis to show farmers exactly which crops will thrive in their specific location.

### The Problem

- 85% of Malawian farmers rely on rain-fed agriculture
- Climate change is causing increasingly unpredictable weather patterns
- Farmers lack access to location-specific climate data
- Crop failures lead to food insecurity and economic losses

### The Solution

ClimaSuit combines:
- **Historical climate analysis** (40+ years of rainfall, temperature, soil data)
- **Real-time weather forecasts** (7-day predictions)
- **Future climate projections** (2030s and 2050s scenarios)
- **Interactive maps** showing crop suitability scores (1-5 scale)

---

## ✨ Features

### 🗺️ Interactive GIS Mapping
- Click anywhere in Malawi to get instant suitability scores
- Color-coded heatmaps (Green = Highly Suitable, Red = Not Suitable)
- Zoom and pan across districts and villages
- Real-time location markers

### 🌾 Multi-Crop Analysis
Support for 5 key Malawian crops:
- 🌽 Maize
- 🥜 Groundnuts
- 🫘 Beans
- 🫛 Soybeans
- 🍠 Sweet Potatoes

### 🌦️ 7-Day Weather Forecast
- Temperature (max/min)
- Precipitation amounts
- Rain probability
- Weather icons
- Data from Open-Meteo API (completely free!)

### 💡 Smart Recommendations
AI-powered advice that combines:
- Historical suitability scores
- Current weather forecasts
- Best practices for each crop
- Adaptation strategies for challenging conditions

### 📊 Climate Risk Dashboard
- Historical trends (1980-2025)
- Drought and flood risk indicators
- Future climate projections (2030s & 2050s)
- Temperature and rainfall change predictions

### 🔍 Location Search
- Search by village or district name
- Autocomplete suggestions
- 10+ major cities pre-loaded
- Extensible to hundreds more locations

### 📱 Responsive Design
- Works on desktop, tablet, and mobile
- Modern, clean interface
- Tailwind CSS for consistent styling
- Accessible and user-friendly

---

## 🎥 Demo

### Screenshots

**Main Dashboard**
```
[Interactive map on left, information panel on right]
- Crop selector dropdown
- Location search bar
- Clickable map of Malawi
- Real-time suitability scores
```

**Suitability Score Display**
```
- Large circular score indicator (X.X / 5.0)
- Color-coded rating (High/Good/Moderate/Marginal/Low)
- Breakdown by factors: Rainfall, Temperature, Soil, Elevation, Slope
- Visual progress bars
```

**Weather Forecast**
```
- 7-day grid layout
- Daily high/low temperatures
- Precipitation amounts
- Rain probability percentages
- Weather emoji icons
```

---

## 🛠️ Technology Stack

### Frontend
- **React 18.2** - UI framework
- **Tailwind CSS 3.4** - Styling (utility-first)
- **React Leaflet 4.2** - Interactive maps
- **Leaflet 1.9** - Map rendering

### APIs & Data
- **Open-Meteo API** - Weather forecasts (free, no key required)
- **OpenStreetMap** - Base map tiles
- **CHIRPS** - Historical rainfall data (planned)
- **WorldClim** - Climate projections (planned)

### Development Tools
- **Create React App** - Project scaffolding
- **PostCSS** - CSS processing
- **Autoprefixer** - Browser compatibility

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/climasuit-malawi.git
cd climasuit-malawi
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm start
```

4. **Open in browser**
```
http://localhost:3000
```

### Build for Production
```bash
npm run build
```

The optimized build will be in the `build/` directory, ready for deployment.

---

## 📁 Project Structure

```
climasuit-malawi/
├── public/
│   ├── index.html              # HTML template
│   └── favicon.ico             # App icon
├── src/
│   ├── components/
│   │   ├── Header/
│   │   │   └── Header.jsx      # App header with branding
│   │   ├── Map/
│   │   │   ├── Map.jsx         # Interactive Leaflet map
│   │   │   └── MapLegend.jsx   # Color-coded legend
│   │   ├── CropSelector/
│   │   │   └── CropSelector.jsx # Crop dropdown
│   │   ├── LocationSearch/
│   │   │   └── LocationSearch.jsx # Search with autocomplete
│   │   ├── SuitabilityInfo/
│   │   │   └── SuitabilityInfo.jsx # Score display
│   │   ├── WeatherForecast/
│   │   │   ├── WeatherForecast.jsx # 7-day forecast
│   │   │   └── WeatherDay.jsx   # Individual day card
│   │   ├── Recommendations/
│   │   │   ├── SmartRecommendations.jsx # AI advice
│   │   │   └── RecommendationCard.jsx # Styled cards
│   │   └── ClimateRiskDashboard/
│   │       ├── ClimateRiskDashboard.jsx # Risk analysis
│   │       └── RiskIndicator.jsx # Risk cards
│   ├── services/
│   │   ├── weatherService.js    # Weather API integration
│   │   └── suitabilityService.js # Mock suitability data
│   ├── App.jsx                  # Main app component
│   ├── index.js                 # React entry point
│   └── index.css                # Tailwind directives
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
├── package.json                 # Dependencies
└── README.md                    # This file
```

---

## 🔧 How It Works

### 1. Suitability Calculation

ClimaSuit uses a **weighted overlay approach** (Multi-Criteria Decision Analysis):

```javascript
Suitability Score = (Rainfall × 40%) + (Temperature × 25%) + 
                   (Soil × 20%) + (Elevation × 10%) + (Slope × 5%)
```

Each factor is scored 1-5:
- **5** = Optimal conditions
- **4** = Good conditions
- **3** = Acceptable conditions
- **2** = Marginal conditions
- **1** = Poor conditions

### 2. Weather Integration

Real-time 7-day forecasts from **Open-Meteo API**:
```javascript
https://api.open-meteo.com/v1/forecast?
  latitude=-13.9833&
  longitude=33.7833&
  daily=temperature_2m_max,temperature_2m_min,
        precipitation_sum,precipitation_probability_max&
  timezone=Africa/Blantyre&
  forecast_days=7
```

### 3. Smart Recommendations

Combines multiple data sources:
- Historical suitability score
- Current week's weather forecast
- Crop-specific requirements
- Local adaptation strategies

Example logic:
```
IF suitability >= 4.5 AND rainfall_forecast < 10mm
  → Recommend: "Delay planting until better rainfall expected"

IF suitability >= 3.5 AND rainfall_forecast > 50mm
  → Recommend: "Ensure good drainage, waterlogging risk"
```

---

## 📊 Data Sources

### Current (MVP)
- **Weather**: Open-Meteo API (real-time, free)
- **Locations**: Hardcoded 10 major Malawian cities
- **Suitability**: Mock calculations (for demonstration)

### Planned (Full Version)
- **Rainfall**: CHIRPS (5km resolution, 1981-present)
- **Temperature**: CRU / TerraClimate (4km resolution)
- **Soil**: ISRIC SoilGrids (250m resolution)
- **Elevation**: SRTM DEM (30m resolution)
- **Climate Projections**: WorldClim (1km, 2030s/2050s scenarios)
- **Boundaries**: GADM / Malawi DCCMS

All data sources are **free and open-access**.

---

## 🗺️ Roadmap

### Phase 1: MVP (Current - Month 4)
- [x] Interactive map with click functionality
- [x] 5 crop types with mock suitability
- [x] Real-time weather forecast integration
- [x] Smart recommendations engine
- [x] Climate risk dashboard
- [x] Location search (10 cities)
- [x] Responsive UI with Tailwind CSS

### Phase 2: Full Version (Month 5-8)
- [ ] GIS backend with real suitability data
- [ ] QGIS models for all 5 crops
- [ ] 100+ Malawi locations
- [ ] Historical climate data integration
- [ ] Future climate projections (2030s/2050s)
- [ ] User accounts and farm logging
- [ ] SMS service via Africa's Talking API

### Phase 3: Scale-Up (Month 9-12)
- [ ] Extension officer dashboard
- [ ] Bulk location analysis
- [ ] Report generation (PDF/Excel)
- [ ] Offline mode (PWA)
- [ ] Multi-language support (Chichewa, English)
- [ ] Government/NGO partnerships
- [ ] National deployment

### Phase 4: Regional Expansion (Year 2+)
- [ ] Expand to Zambia, Zimbabwe, Tanzania
- [ ] Additional crop types (tobacco, cotton, rice)
- [ ] Livestock suitability
- [ ] Integration with national weather services
- [ ] Mobile app (iOS/Android)

---

## 👥 Contributing

We welcome contributions! Here's how you can help:

### Ways to Contribute
1. **Report bugs** - Open an issue on GitHub
2. **Suggest features** - Share your ideas
3. **Improve documentation** - Fix typos, add examples
4. **Write code** - Submit pull requests
5. **Test the app** - Try it with real farmers
6. **Add data** - Help source climate datasets
7. **Translate** - Add Chichewa translations

### Development Workflow
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style
- Use Tailwind CSS utility classes (no custom CSS)
- Follow React best practices
- Write descriptive commit messages
- Add comments for complex logic
- Test on mobile devices

---

## 📜 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

**In short**: You can use, modify, and distribute this software freely, even commercially, as long as you include the original license.

---

## 🙏 Acknowledgments

### Data Providers
- **Open-Meteo** - Free weather forecast API
- **OpenStreetMap** - Base map tiles
- **CHIRPS** - UCSB Climate Hazards Center (rainfall data)
- **ISRIC** - SoilGrids (soil data)
- **NASA** - SRTM elevation data

### Inspiration
- **PICSA** (Participatory Integrated Climate Services for Agriculture)
- **DCCMS** (Malawi Department of Climate Change and Meteorological Services)
- **CGIAR** - Climate-smart agriculture initiatives

### Built For
Malawian smallholder farmers working to build climate resilience in the face of increasing weather variability.

---

## 📞 Contact

**Project Maintainer**: [Your Name]

- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com
- Website: [climasuit.org](https://climasuit.org) (example)

**Organization**: ClimaSuit Initiative

- Twitter: [@ClimaSuitMW](https://twitter.com/ClimaSuitMW) (example)
- Facebook: [ClimaSuitMalawi](https://facebook.com/ClimaSuitMalawi) (example)

---

## 🌍 Impact Goals

### Short-term (Year 1)
- Reach **5,000-10,000 farmers**
- Partner with **50-100 extension officers**
- Deploy in **2-3 pilot districts**
- Demonstrate **measurable climate resilience improvements**

### Medium-term (Years 2-3)
- Scale to **50,000+ farmers** nationwide
- **10-15% increase** in climate-smart agriculture adoption
- **5-10% yield improvements** in drought-prone areas
- Integration with **Ministry of Agriculture** programs

### Long-term (Years 4-5)
- Reach **100,000+ farming households**
- Inform **national agricultural policies**
- Replicate in **neighboring countries** (Zambia, Zimbabwe, Tanzania)
- Contribute to **Malawi's climate adaptation strategy**

---

## 🌟 Star This Repo!

If you find ClimaSuit useful, please consider:
- ⭐ **Starring this repository**
- 🔄 **Sharing with agricultural stakeholders**
- 💬 **Providing feedback**
- 🤝 **Contributing to the project**

Together, we can help Malawian farmers adapt to climate change! 🌱🇲🇼

---

**Made with ❤️ for Climate Resilience**

*Last updated: February 2026*
