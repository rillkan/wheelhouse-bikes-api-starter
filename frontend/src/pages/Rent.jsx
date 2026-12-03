import { useState } from 'react'
import { API_URL } from '../config.js'
import { currentUser } from '../data/currentUser.js'
import { bikeOptions } from '../data/bikes.js'

function Rent() {
  const [bikeId, setBikeId] = useState(1)
  const [hours, setHours] = useState(2)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  async function rent(e) {
    e.preventDefault()
    setResult(null)
    setError('')
    try {
      const res = await fetch(`${API_URL}/rentals`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: currentUser.id, bikeId: Number(bikeId), hours: Number(hours) }),
      })
      if (!res.ok) throw new Error(`Rental failed (status ${res.status})`)
      setResult(await res.json())
    } catch (err) {
      setError(err.message)
    }
  }

  const bike = result && bikeOptions.find((b) => b.id === result.bike_id)?.name

  return (
    <section className="card">
      <h2>Rent a bike</h2>
      <form className="form-row" onSubmit={rent}>
        <label>
          Bike
          <select value={bikeId} onChange={(e) => setBikeId(e.target.value)}>
            {bikeOptions.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
        </label>
        <label>
          Hours
          <input type="number" min="1" max="12" value={hours} onChange={(e) => setHours(e.target.value)} />
        </label>
        <button type="submit">Rent now</button>
      </form>
      {error && <p className="error">{error}</p>}
      {result && (
        <p className="result">
          Rental <strong>#{result.id}</strong> confirmed: <strong>{result.hours}</strong> hour(s) on the {bike}.
          Use rental number {result.id} on the Receipt page.
        </p>
      )}
    </section>
  )
}

export default Rent
