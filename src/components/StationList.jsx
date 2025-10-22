import React from 'react'

export default function StationList({ stations = [] }) {
    if (!stations || stations.length === 0) return <div>İstasyon yok</div>
    return (
        <ul className="station-list">
            {stations.map((s, idx) => (
                <li key={s.id ?? idx}>
                    <strong>{s.name}</strong>
                    <div className="coords">{s.lat}, {s.lon}</div>
                </li>
            ))}
        </ul>
    )
}