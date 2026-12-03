import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { API } from '../api'

const flavors = [
  { name: 'Chocolate', image: '/images/chocolate-cake.jpg' },
  { name: 'Vanilla', image: '/images/vanilla-cake.jpg' },
  { name: 'Strawberry', image: '/images/strawberry-cake.jpg' },
]

const sizes = [
  { name: 'Small', people: 6, price: 25 },
  { name: 'Medium', people: 10, price: 35 },
  { name: 'Large', people: 16, price: 45 },
]

function Cakes() {
  const [flavor, setFlavor] = useState('Chocolate')
  const [sizeName, setSizeName] = useState('Medium')
  const [message, setMessage] = useState('')
  const [pickup, setPickup] = useState('Saturday, 24 Oct, after 4 PM')
  const [user, setUser] = useState(undefined)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const size = sizes.find((s) => s.name === sizeName)
  const currentFlavor = flavors.find((f) => f.name === flavor)

  useEffect(() => {
    let ignore = false
    fetch(`${API}/me.php`, { credentials: 'include' })
      .then((res) => res.json())
      .then((data) => {
        if (!ignore) setUser(data.user)
      })
      .catch(() => {
        if (!ignore) setUser(null)
      })
    return () => {
      ignore = true
    }
  }, [])

  async function handleOrder() {
    setError('')
    setSuccess('')
    if (!user) {
      setError('Please sign in to order a cake')
      return
    }
    if (user.role === 'staff') {
      setError('You are signed in as cafe staff. Please order from the dashboard.')
      return
    }
    try {
      const res = await fetch(`${API}/save-order.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          flavor,
          size: sizeName,
          message,
          pickup,
        }),
      })
      const data = await res.json()
      if (data.ok) {
        setSuccess(`Thank you! Your cake is ordered. Total: $${data.price}`)
        setMessage('')
      } else {
        setError(data.error)
      }
    } catch {
      setError('Cannot reach the server. Is XAMPP running?')
    }
  }

  return (
    <>
      <section className="cake-hero">
        <h1>design your cake</h1>
        <p>
          Pick the flavor, the size and the words on top. We bake it fresh and
          have it ready when you are.
        </p>
      </section>

      <section className="cake-builder">
        <p className="section-label">Custom cakes</p>
        <h2>Build your cake</h2>

        <div className="builder-grid">
          <div className="builder-form">
            <h3>1. Choose a flavor</h3>
            <div className="options">
              {flavors.map((f) => (
                <button
                  key={f.name}
                  className={f.name === flavor ? 'option option-active' : 'option'}
                  onClick={() => setFlavor(f.name)}
                >
                  {f.name}
                </button>
              ))}
            </div>

            <h3>2. Choose a size</h3>
            <div className="options">
              {sizes.map((s) => (
                <button
                  key={s.name}
                  className={s.name === sizeName ? 'option option-active' : 'option'}
                  onClick={() => setSizeName(s.name)}
                >
                  {s.name}
                </button>
              ))}
            </div>

            <h3>3. Write a message</h3>
            <input
              className="field"
              type="text"
              placeholder="Happy birthday, Lina!"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <h3>4. Pick-up day</h3>
            <input
              className="field"
              type="text"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
            />
          </div>

          <div className="builder-summary">
            <img src={currentFlavor.image} alt={`${flavor} cake`} className="summary-img" />
            <h3>Your cake</h3>
            <p>
              {flavor}, {size.name.toLowerCase()} size, for {size.people} people.
              Ready on {pickup}.
            </p>
            {message && <p>Message: "{message}"</p>}
            {user && user.role === 'customer' && <p>Ordering as {user.name}</p>}
            <span className="price">Total: ${size.price}</span>
            {user && user.role === 'staff' && (
              <p className="form-error">
                You are signed in as cafe staff. Please order from the <Link to="/staff/orders">dashboard</Link>.
              </p>
            )}
            {user === null && (
              <p className="form-error">
                Please <Link to="/sign-in">sign in</Link> to order a cake.
              </p>
            )}
            {error && <p className="form-error">{error}</p>}
            {success && <p className="form-success">{success}</p>}
            <button className="btn btn-brown order-btn" onClick={handleOrder}>
              Order the cake
            </button>
          </div>
        </div>
      </section>
    </>
  )
}

export default Cakes
