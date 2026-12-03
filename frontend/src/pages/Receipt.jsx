import { useState } from 'react'
import { API_URL } from '../config.js'

const money = (n) => (typeof n === 'number' ? n.toFixed(2) : String(n))

function Receipt() {
  const [rentalId, setRentalId] = useState(1)
  const [receipt, setReceipt] = useState(null)
  const [error, setError] = useState('')

  async function load(e) {
    e.preventDefault()
    setReceipt(null)
    setError('')
    try {
      const res = await fetch(`${API_URL}/rentals/${rentalId}/receipt`)
      if (!res.ok) throw new Error(`Could not load the receipt (status ${res.status})`)
      setReceipt(await res.json())
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="card">
      <h2>Receipt</h2>
      <form className="form-row" onSubmit={load}>
        <label>
          Rental number
          <input type="number" min="1" value={rentalId} onChange={(e) => setRentalId(e.target.value)} />
        </label>
        <button type="submit">Show receipt</button>
      </form>
      {error && <p className="error">{error}</p>}
      {receipt && (
        <>
          <ul className="order-list">
            <li><span>Bike</span><span>{receipt.bike}</span></li>
            <li><span>Hours</span><span>{receipt.hours}</span></li>
          </ul>
          <p className="subtotal">Subtotal: RM {money(receipt.subtotal)}</p>
          <p className="total">Total after member discount: <strong>RM {money(receipt.total)}</strong></p>
        </>
      )}
    </section>
  )
}

export default Receipt
