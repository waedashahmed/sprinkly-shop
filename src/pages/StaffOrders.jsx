import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import StaffTabs from '../components/StaffTabs'
import { API } from '../api'

const statuses = ['new', 'baking', 'ready', 'picked up']
const flavors = ['Chocolate', 'Vanilla', 'Strawberry']
const sizes = ['Small', 'Medium', 'Large']

function StaffOrders() {
  const [orders, setOrders] = useState(null) 
  const [error, setError] = useState('')
  const [refresh, setRefresh] = useState(0)

  const [name, setName] = useState('')
  const [flavor, setFlavor] = useState('Chocolate')
  const [size, setSize] = useState('Medium')
  const [message, setMessage] = useState('')
  const [pickup, setPickup] = useState('')
  const [formError, setFormError] = useState('')
  const [formSuccess, setFormSuccess] = useState('')

  useEffect(() => {
    let ignore = false
    fetch(`${API}/get-orders.php`, { credentials: 'include' })
      .then((res) => res.json())
      .then((data) => {
        if (ignore) return
        if (data.ok) {
          setOrders(data.orders)
          setError('')
        } else {
          setError(data.error)
        }
      })
      .catch(() => {
        if (!ignore) setError('Cannot reach the server. Is XAMPP running?')
      })
    return () => {
      ignore = true
    }
  }, [refresh])

  async function handleStatus(id, status) {
    await fetch(`${API}/update-order-status.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ id, status }),
    })
    setRefresh((n) => n + 1)
  }

  async function handleAdd(e) {
    e.preventDefault()
    setFormError('')
    setFormSuccess('')
    try {
      const res = await fetch(`${API}/save-order.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ customer_name: name, flavor, size, message, pickup }),
      })
      const data = await res.json()
      if (data.ok) {
        setFormSuccess(`Ordered! ${flavor} cake for ${name}. Total: $${data.price}`)
        setName('')
        setMessage('')
        setRefresh((n) => n + 1)
      } else {
        setFormError(data.error)
      }
    } catch {
      setFormError('Cannot reach the server. Is XAMPP running?')
    }
  }

  return (
    <section className="staff">
      <h1>staff dashboard</h1>
      <StaffTabs />

      {!error && (
        <div className="staff-card">
          <h3>Add a cake order for a customer</h3>
          <form className="staff-form" onSubmit={handleAdd}>
            <div>
              <label htmlFor="customer">Customer name</label>
              <input id="customer" className="field" type="text" value={name}
                onChange={(e) => setName(e.target.value)} required />
            </div>
            <div>
              <label htmlFor="flavor">Flavor</label>
              <select id="flavor" className="field" value={flavor}
                onChange={(e) => setFlavor(e.target.value)}>
                {flavors.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="size">Size</label>
              <select id="size" className="field" value={size}
                onChange={(e) => setSize(e.target.value)}>
                {sizes.map((z) => (
                  <option key={z} value={z}>{z}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="message">Message</label>
              <input id="message" className="field" type="text" value={message}
                onChange={(e) => setMessage(e.target.value)} />
            </div>
            <div>
              <label htmlFor="pickup">Pick-up day</label>
              <input id="pickup" className="field" type="text" placeholder="Saturday, 5 Dec" value={pickup}
                onChange={(e) => setPickup(e.target.value)} required />
            </div>
            <button type="submit" className="btn btn-brown order-btn">Add order</button>
          </form>
          {formError && <p className="form-error">{formError}</p>}
          {formSuccess && <p className="form-success">{formSuccess}</p>}
        </div>
      )}

      <div className="staff-card">
        {error && (
          <p className="form-error">
            {error}. <Link to="/sign-in">Sign in</Link>
          </p>
        )}
        {!error && orders === null && <p>Loading...</p>}
        {!error && orders !== null && orders.length === 0 && <p>No cake orders yet.</p>}

        {!error && orders !== null && orders.length > 0 && (
          <table className="staff-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Flavor</th>
                <th>Size</th>
                <th>Message</th>
                <th>Pick-up</th>
                <th>Price</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>{o.customer_name}</td>
                  <td>{o.flavor}</td>
                  <td>{o.size}</td>
                  <td>{o.message}</td>
                  <td>{o.pickup}</td>
                  <td>${o.price}</td>
                  <td>
                    <select
                      className="status-select"
                      value={o.status}
                      onChange={(e) => handleStatus(o.id, e.target.value)}
                    >
                      {statuses.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  )
}

export default StaffOrders
