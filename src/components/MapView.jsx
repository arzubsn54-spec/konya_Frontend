import React from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'

// Fix default icon path issue for leaflet with bundlers
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
})

export default function MapView({ stations = [] }) {
    const center = stations.length > 0
        ? [Number(stations[0].lat), Number(stations[0].lon)]
        : [37.87, 32.50] // Konya yaklaşık merkezi

    return (
        <div className="map-wrapper">
            <MapContainer center={center} zoom={13} style={{ height: 400, width: '100%' }}>
                <TileLayer
                    attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {stations.map((s, i) => (
                    <Marker key={s.id ?? i} position={[Number(s.lat), Number(s.lon)]}>
                        <Popup>
                            <strong>{s.name}</strong><br />{s.lat}, {s.lon}
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    )
}