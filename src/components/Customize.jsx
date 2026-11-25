import { Link } from 'react-router-dom'

function Customize() {
  return (
    <section className="customize-section">
      <div className="customize">
        <div>
          <h3>Want it your way?</h3>
          <p>Choose the flavor, the size and the message on top.</p>
        </div>
        <Link to="/cakes" className="btn btn-brown">Customize your cake</Link>
      </div>
    </section>
  )
}

export default Customize