import { useState } from 'react'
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

      const size = sizes.find((s) => s.name === sizeName)
      const currentFlavor = flavors.find((f) => f.name === flavor)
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
            <span className="price">Total: ${size.price}</span>
            <button
              className="btn btn-brown order-btn"
              onClick={() => alert(`Cake ordered: ${flavor}, ${size.name}`)}
            >
              Order the cake
            </button>
          </div>
        </div>
      </section>
      

    </>
  )
}

export default Cakes