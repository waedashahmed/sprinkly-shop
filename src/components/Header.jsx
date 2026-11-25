import { NavLink, Link } from 'react-router-dom'
import { House, Utensils, Cake, CalendarDays, Info, LogIn } from 'lucide-react'

function Header() {
  return (
    <header>
      <nav>
        <Link to="/">
          <img src="/images/logo.png" alt="Sprinkly Shop" />
        </Link>
        <div className="nav-links">
          <NavLink to="/" end className="btn"><House size={18} /> Home</NavLink>
          <NavLink to="/menu" className="btn"><Utensils size={18} /> Menu</NavLink>
          <NavLink to="/cakes" className="btn"><Cake size={18} /> Customize</NavLink>
          <NavLink to="/book" className="btn"><CalendarDays size={18} /> Book</NavLink>
          <NavLink to="/about" className="btn"><Info size={18} /> About</NavLink>
          <NavLink to="/sign-in" className="btn"><LogIn size={18} /> Sign in</NavLink>
        </div>
      </nav>
    </header>
  )
}

export default Header