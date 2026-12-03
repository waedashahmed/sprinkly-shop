import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import TableMap from '../components/TableMap'
import { Coffee, PartyPopper } from 'lucide-react'
import FeatureCard from '../components/FeatureCard'
import { API } from '../api'
import { seatsByTable } from '../data/tables'

const tableIds = [1, 2, 3, 4, 5, 6, 7]

function Book() {
  const [selected, setSelected] = useState(null)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('19:30')
  const [guests, setGuests] = useState(4)
  const [type, setType] = useState('Regular')
  const [cakeMessage, setCakeMessage] = useState('')
  const [balloons, setBalloons] = useState(false)
  const [user, setUser] = useState(undefined) 
  const [bookedIds, setBookedIds] = useState([]) 
  const [refresh, setRefresh] = useState(0)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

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

  useEffect(() => {
    let ignore = false
    fetch(`${API}/booked-tables.php?date=${date}&time=${time}`)
      .then((res) => res.json())
      .then((data) => {
        if (ignore) return
        setBookedIds(data.booked)
        setSelected((current) => (data.booked.includes(current) ? null : current))
      })
      .catch(() => {
        if (!ignore) setBookedIds([])
      })
    return () => {
      ignore = true
    }
  }, [date, time, refresh])

  const tables = tableIds.map((id) => ({ id, booked: bookedIds.includes(id) }))

  async function handleConfirm() {
    setError('')
    setSuccess('')
    if (!user) {
      setError('Please sign in to book a table')
      return
    }
    if (user.role === 'staff') {
      setError('You are signed in as cafe staff. Please book from the dashboard.')
      return
    }
    if (selected === null) {
      setError('Please pick a table first')
      return
    }
    if (date === '') {
      setError('Please choose a date')
      return
    }
    if (guests > seatsByTable[selected]) {
      setError(`Table ${selected} seats up to ${seatsByTable[selected]} guests. Please choose a bigger table.`)
      return
    }
    try {
      const res = await fetch(`${API}/save-booking.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          table_number: selected,
          date,
          time,
          guests,
          type,
          cake_message: cakeMessage,
          balloons,
        }),
      })
      const data = await res.json()
      if (data.ok) {
        setSuccess(`Booked! Table ${selected}, ${date} at ${time}.`)
        setSelected(null)
        setRefresh((n) => n + 1)
      } else {
        setError(data.error)
      }
    } catch {
      setError('Cannot reach the server. Is XAMPP running?')
    }
  }

  return (
    <>
      <section className="book-hero">
        <h1>book a table</h1>
        <p>Choose your spot on the cafe map, pick a time and we will have it ready for you.</p>
      </section>

      <section className="book-section">
        <p className="section-label">Reservations</p>
        <h2>Pick a table, pick a time</h2>

        <div className="book-grid">
          <div className="map-card">
            <h3>Cafe map</h3>
            <p className="map-hint">Tap a free table to choose it.</p>
            <TableMap tables={tables} selected={selected} onSelect={setSelected} />
          </div>

          <div className="booking-card">
            <h3>Your booking</h3>

            {user === null && (
              <p className="form-error">
                Please <Link to="/sign-in">sign in</Link> to book a table.
              </p>
            )}
            {user && user.role === 'customer' && <p className="booking-note">Booking as {user.name}</p>}
            {user && user.role === 'staff' && (
              <p className="form-error">
                You are signed in as cafe staff. Please book from the <Link to="/staff/bookings">dashboard</Link>.
              </p>
            )}

            <label htmlFor="date">Date</label>
            <input id="date" className="field" type="date" value={date}
              onChange={(e) => setDate(e.target.value)} />

            <label htmlFor="time">Time</label>
            <input id="time" className="field" type="time" value={time}
              onChange={(e) => setTime(e.target.value)} />

            <label htmlFor="guests">Guests</label>
            <select id="guests" className="field" value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}>
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'person' : 'people'}
                </option>
              ))}
            </select>

            <div className="options">
              {['Regular', 'Birthday party'].map((t) => (
                <button
                  key={t}
                  type="button"
                  className={t === type ? 'option option-active' : 'option'}
                  onClick={() => setType(t)}
                >
                  {t}
                </button>
              ))}
            </div>

            {type === 'Birthday party' && (
              <>
                <input className="field" type="text" placeholder="Cake message"
                  value={cakeMessage} onChange={(e) => setCakeMessage(e.target.value)} />
                <label className="check">
                  <input type="checkbox" checked={balloons}
                    onChange={(e) => setBalloons(e.target.checked)} />
                  Balloons and table decorations
                </label>
              </>
            )}

            <p className="booking-note">
              {selected
                ? `Your pick: table ${selected}. We hold it for 15 minutes after your booking time.`
                : 'Tap a free table on the map to choose it.'}
            </p>

            {error && <p className="form-error">{error}</p>}
            {success && <p className="form-success">{success}</p>}

            <button className="btn btn-brown order-btn" onClick={handleConfirm}>
              Confirm booking
            </button>
          </div>
        </div>
      </section>

      <section className="book-info">
        <p className="section-label">Before you come</p>
        <h2>Good to know</h2>
        <div className="feature-grid">
          <FeatureCard
            title="Opening hours"
            desc="Open every day from 8 AM to 11 PM. Groups of up to 6 people are welcome."
            button="About us"
            color="green"
            icon={Coffee}
            to="/about"
          />
          <FeatureCard
            title="Celebrating something?"
            desc="Add a cake and balloons to your booking and we will set the table before you arrive."
            button="Plan a party"
            color="peach"
            icon={PartyPopper}
            to="/cakes"
          />
        </div>
      </section>
    </>
  )
}

export default Book
