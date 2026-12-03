import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import StaffTabs from '../components/StaffTabs'
import { API } from '../api'
import { seatsByTable } from '../data/tables'

function StaffBookings() {
  const [bookings, setBookings] = useState(null)
  const [error, setError] = useState('')
  const [refresh, setRefresh] = useState(0)

  const [name, setName] = useState('')
  const [table, setTable] = useState(1)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('19:30')
  const [guests, setGuests] = useState(2)
  const [formError, setFormError] = useState('')
  const [formSuccess, setFormSuccess] = useState('')

  useEffect(() => {
    let ignore = false
    fetch(`${API}/get-bookings.php`, { credentials: 'include' })
      .then((res) => res.json())
      .then((data) => {
        if (ignore) return
        if (data.ok) {
          setBookings(data.bookings)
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

  async function handleCancel(id) {
    await fetch(`${API}/delete-booking.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ id }),
    })
    setRefresh((n) => n + 1)
  }

  async function handleAdd(e) {
    e.preventDefault()
    setFormError('')
    setFormSuccess('')
    try {
      const res = await fetch(`${API}/save-booking.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ customer_name: name, table_number: table, date, time, guests, type: 'Regular' }),
      })
      const data = await res.json()
      if (data.ok) {
        setFormSuccess(`Booked! Table ${table} for ${name}.`)
        setName('')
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
          <h3>Add a booking for a customer</h3>
          <form className="staff-form" onSubmit={handleAdd}>
            <div>
              <label htmlFor="customer">Customer name</label>
              <input id="customer" className="field" type="text" value={name}
                onChange={(e) => setName(e.target.value)} required />
            </div>
            <div>
              <label htmlFor="table">Table</label>
              <select id="table" className="field" value={table}
                onChange={(e) => setTable(Number(e.target.value))}>
                {Object.keys(seatsByTable).map((id) => (
                  <option key={id} value={id}>
                    Table {id} ({seatsByTable[id]} seats)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="date">Date</label>
              <input id="date" className="field" type="date" value={date}
                onChange={(e) => setDate(e.target.value)} required />
            </div>
            <div>
              <label htmlFor="time">Time</label>
              <input id="time" className="field" type="time" value={time}
                onChange={(e) => setTime(e.target.value)} required />
            </div>
            <div>
              <label htmlFor="guests">Guests</label>
              <select id="guests" className="field" value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}>
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn btn-brown order-btn">Add booking</button>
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
        {!error && bookings === null && <p>Loading...</p>}
        {!error && bookings !== null && bookings.length === 0 && <p>No bookings yet.</p>}

        {!error && bookings !== null && bookings.length > 0 && (
          <table className="staff-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Table</th>
                <th>Date</th>
                <th>Time</th>
                <th>Guests</th>
                <th>Type</th>
                <th>Cake message</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td>{b.customer_name}</td>
                  <td>{b.table_number}</td>
                  <td>{b.booking_date}</td>
                  <td>{b.booking_time}</td>
                  <td>{b.guests}</td>
                  <td>{b.booking_type}</td>
                  <td>
                    {b.cake_message}
                    {b.balloons && ' (+ balloons)'}
                  </td>
                  <td>
                    <button type="button" className="btn btn-brown btn-small" onClick={() => handleCancel(b.id)}>
                      Cancel
                    </button>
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

export default StaffBookings
