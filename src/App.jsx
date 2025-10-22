import React, { useEffect, useState } from 'react'
import api from './api/client'
import StationList from './components/StationList'
import MapView from './components/MapView'
import Predict from './components/Predict'

export default function App() {
    const [stations, setStations] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
        setLoading(true)
        api.getStations()
            .then(data => setStations(data))
            .catch(err => setError(err.message || String(err)))
            .finally(() => setLoading(false))
    }, [])

    return (
        <div className="container">
            <header>
                <h1>Konya Mobil — Başlangıç Web</h1>
                <p>Backend: {api.BASE}</p>
            </header>

            <main>
                <section className="left">
                    <h2>İstasyonlar</h2>
                    {loading && <div>Yükleniyor...</div>}
                    {error && <div className="error">Hata: {error}</div>}
                    <StationList stations={stations} />
                </section>

                <section className="right">
                    <h2>Harita</h2>
                    <MapView stations={stations} />
                    <h2>Tahmin</h2>
                    <Predict />
                </section>
            </main>

            <footer>
                <small>Konya Mobil — Web ön yüz (başlangıç)</small>
            </footer>
        </div>
    )
}