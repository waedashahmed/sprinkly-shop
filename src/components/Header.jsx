import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom'
import { House, Utensils, Cake, CalendarDays, Info, LayoutDashboard, LogIn, LogOut, Menu, X } from 'lucide-react'
import { API } from '../api'

function Header() {
  const location = useLocation()
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [open, setOpen] = useState(false)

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
  }, [location.pathname])

  async function handleSignOut() {
    await fetch(`${API}/logout.php`, { method: 'POST', credentials: 'include' })
    setUser(null)
    navigate('/')
  }

  return (
    <header>
      <nav>
        <Link to="/">
          <img src="/images/logo.png" alt="Sprinkly Shop" />
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
        {open && <div className="nav-overlay" onClick={() => setOpen(false)} />}
        <div className={open ? 'nav-links nav-open' : 'nav-links'} onClick={() => setOpen(false)}>
          <NavLink to="/" end className="btn"><House size={18} /> Home</NavLink>
          <NavLink to="/menu" className="btn"><Utensils size={18} /> Menu</NavLink>
          <NavLink to="/cakes" className="btn"><Cake size={18} /> Customize</NavLink>
          <NavLink to="/book" className="btn"><CalendarDays size={18} /> Book</NavLink>
          <NavLink to="/about" className="btn"><Info size={18} /> About</NavLink>
          {user && user.role === 'staff' && (
           <NavLink to="/staff/bookings" className="btn">
              <LayoutDashboard size={18} /> Dashboard
            </NavLink>
          )}
          {user ? (
            <button type="button" className="btn" onClick={handleSignOut}>
              <LogOut size={18} /> Sign out
            </button>
          ) : (
            <NavLink to="/sign-in" className="btn"><LogIn size={18} /> Sign in</NavLink>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Header