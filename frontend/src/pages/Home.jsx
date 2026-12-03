import { useEffect, useState } from 'react'
import { API_URL } from '../config.js'

function Home() {
  const [bikes, setBikes] = useState([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    fetch(`${API_URL}/bikes`)
      .then((res) => res.json())
      .then((data) => setBikes(Array.isArray(data) ? data : []))
      .catch(() => setBikes([]))
      .finally(() => setLoaded(true))
  }, [])

  return (
    <section className="card">
      <h2>Home</h2>
      <p className="muted">Bikes you can rent today:</p>
      {loaded && bikes.length === 0 && <p>No bikes available today.</p>}
      <ul className="item-list">
        {bikes.map((b) => (
          <li key={b.id}>
            <span>{b.name} ({b.category})</span>
            <span>RM {Number(b.price_per_hour).toFixed(2)} / hour</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Home
