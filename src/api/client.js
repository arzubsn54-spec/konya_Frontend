const BASE = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000'

async function getStations() {
    const res = await fetch(`${BASE}/stations`)
    if (!res.ok) throw new Error('stations fetch failed: ' + res.status)
    return res.json()
}

async function predict({ hat_no, start_date = null, periods = 24, freq = 'H' }) {
    const body = { hat_no, periods, freq }
    if (start_date) body.start_date = start_date
    const res = await fetch(`${BASE}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    })
    if (!res.ok) {
        const text = await res.text()
        throw new Error('predict failed: ' + text)
    }
    return res.json()
}

export default { getStations, predict, BASE }