import { useState } from 'react'
import TableMap from '../components/TableMap'
import { Coffee, PartyPopper } from 'lucide-react'
import FeatureCard from '../components/FeatureCard'
const tables = [
  { id: 1, booked: true },
  { id: 2, booked: false },
  { id: 3, booked: false },
  { id: 4, booked: false },
  { id: 5, booked: false },
  { id: 6, booked: true },
  { id: 7, booked: false },
]

function Book() {
  const [selected, setSelected] = useState(null)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('19:30')
  const [guests, setGuests] = useState(4)
  const [type, setType] = useState('Regular')
  const [cakeMessage, setCakeMessage] = useState('')
  const [balloons, setBalloons] = useState(false)

  function handleConfirm() {
    if (selected === null) {
      alert('Please pick a table first')
      return
    }
    alert(`Booked table ${selected} for ${guests} people at ${time}`)
  }

  return (
    <>
      <section className="book-hero">
        <h1>book a table</h1>
        <p>Choose your spot on the café map, pick a time and we will have it ready for you.</p>
      </section>

      <section className="book-section">
        <p className="section-label">Reservations</p>
        <h2>Pick a table, pick a time</h2>

        <div className="book-grid">
          <div className="map-card">
            <h3>Café map</h3>
            <p className="map-hint">Tap a free table to choose it.</p>
            <TableMap tables={tables} selected={selected} onSelect={setSelected} />
          </div>

          <div className="booking-card">
            <h3>Your booking</h3>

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