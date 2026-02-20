import { MapContainer, TileLayer, Marker, Popup, Circle, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import MapLegend from './MapLegend';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
});

function ClickHandler({ onMapClick }) {
  useMapEvents({ click: (e) => onMapClick(e.latlng) });
  return null;
}

export default function Map({ location, score, onMapClick }) {
  const color = score >= 4.5 ? '#166534' : score >= 3.5 ? '#65a30d' : score >= 2.5 ? '#ca8a04' : score >= 1.5 ? '#ea580c' : '#be123c';

  return (
    <div className="relative h-[500px] overflow-hidden rounded-xl border border-slate-200">
      <MapContainer center={[-13.9, 33.8]} zoom={7} scrollWheelZoom className="h-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ClickHandler onMapClick={onMapClick} />
        {location && (
          <>
            <Marker position={[location.lat, location.lng]}>
              <Popup>
                Selected location<br />
                {location.lat.toFixed(3)}, {location.lng.toFixed(3)}
              </Popup>
            </Marker>
            <Circle center={[location.lat, location.lng]} radius={15000} pathOptions={{ color, fillColor: color, fillOpacity: 0.3 }} />
          </>
        )}
      </MapContainer>
      <MapLegend />
    </div>
  );
}
