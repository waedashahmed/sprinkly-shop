import { Lock, Users } from 'lucide-react'

const seatsByTable = { 1: 2, 2: 6, 3: 4, 4: 4, 5: 2, 6: 6, 7: 2 }

const sizeBySeats = { 2: 60, 4: 78, 6: 100 }

const anglesBySeats = {
  2: [0, 180],
  4: [0, 90, 180, 270],
  6: [0, 60, 120, 180, 240, 300],
}

function ChairIcon() {
  return (
    <svg className="chair-svg" viewBox="-14 -21 28 34">
      <rect className="chair-seat" x="-11" y="-9" width="22" height="20" rx="7" />
      <path className="chair-back" d="M-12 -13 Q0 -19 12 -13" />
    </svg>
  )
}

function TableTop({ size }) {
  const r = size / 2
  return (
    <svg className="table-svg" width={size} height={size}>
      <circle className="table-cloth" cx={r} cy={r} r={r - 1.5} />
      <circle className="table-ring" cx={r} cy={r} r={r - 8} />
    </svg>
  )
}

function TableMap({ tables, selected, onSelect }) {
  const rows = [tables.slice(0, 3), tables.slice(3)]

  return (
    <div className="table-map">
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <pattern id="gingham" width="14" height="14" patternUnits="userSpaceOnUse">
            <rect width="14" height="14" fill="#fff6ec" />
            <rect width="7" height="14" fill="#f5cb99" opacity="0.75" />
            <rect width="14" height="7" fill="#f5cb99" opacity="0.75" />
          </pattern>
        </defs>
      </svg>

      <div className="floor">
        {rows.map((row, i) => (
          <div key={i} className="table-row">
            {row.map((t) => {
              let state = 'free'
              if (t.booked) state = 'booked'
              else if (t.id === selected) state = 'selected'

              const seats = seatsByTable[t.id]
              const size = sizeBySeats[seats]

              return (
                <div
                  key={t.id}
                  className={`table-wrap ${state}`}
                  style={{ width: size, height: size }}
                >
                  {anglesBySeats[seats].map((angle) => (
                    <span
                      key={angle}
                      className="chair"
                      style={{ transform: `rotate(${angle}deg) translateY(-${size / 2 + 20}px)` }}
                    >
                      <ChairIcon />
                    </span>
                  ))}
                  <button
                    className="cafe-table"
                    onClick={() => {
                      if (!t.booked) onSelect(t.id)
                    }}
                  >
                    <TableTop size={size} />
                    <span className="table-number">{t.id}</span>
                    {t.booked ? (
                      <Lock size={13} />
                    ) : (
                      <span className="table-seats">
                        <Users size={12} />
                        {seats}
                      </span>
                    )}
                  </button>
                </div>
              )
            })}
          </div>
        ))}
      </div>

      <div className="legend">
        <span className="legend-item free">Free</span>
        <span className="legend-item booked">Booked</span>
        <span className="legend-item selected">Your pick</span>
      </div>
    </div>
  )
}

export default TableMap
