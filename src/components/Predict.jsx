import React, { useState } from 'react'
import api from '../api/client'

export default function Predict() {
    const [hatNo, setHatNo] = useState('1')
    const [periods, setPeriods] = useState('24')
    const [loading, setLoading] = useState(false)
    const [result, setResult] = useState(null)
    const [err, setErr] = useState(null)

    const onSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setErr(null)
        setResult(null)
        try {
            const res = await api.predict({ hat_no: hatNo, periods: Number(periods) })
            setResult(res)
        } catch (e) {
            setErr(e.message || String(e))
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="predict">
            <form onSubmit={onSubmit}>
                <label>
                    Hat No:
                    <input value={hatNo} onChange={e => setHatNo(e.target.value)} />
                </label>
                <label>
                    Periyot (saat):
                    <input value={periods} onChange={e => setPeriods(e.target.value)} />
                </label>
                <button type="submit" disabled={loading}>{loading ? 'Tahmin yapılıyor...' : 'Tahmin Et'}</button>
            </form>

            {err && <div className="error">Hata: {err}</div>}

            {result && (
                <table className="pred-table">
                    <thead>
                    <tr><th>Zaman</th><th>Tahmin</th><th>Alt</th><th>Üst</th></tr>
                    </thead>
                    <tbody>
                    {result.map((r, i) => (
                        <tr key={i}>
                            <td>{r.ds}</td>
                            <td>{Math.round(r.yhat)}</td>
                            <td>{Math.round(r.yhat_lower)}</td>
                            <td>{Math.round(r.yhat_upper)}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}
        </div>
    )
}