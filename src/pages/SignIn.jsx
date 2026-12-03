import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { API } from '../api'

function SignIn() {
  const navigate = useNavigate()
  const [role, setRole] = useState('Customer')
  const [mode, setMode] = useState('signin')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [user, setUser] = useState(undefined) 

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

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    const file = mode === 'register' ? 'register.php' : 'login.php'
    const body = mode === 'register' ? { name, email, password } : { email, password }
    try {
      const res = await fetch(`${API}/${file}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(body),
      })
      const data = await res.json()
      if (!data.ok) {
        setError(data.error)
        return
      }

      if (role === 'Cafe staff' && data.user.role !== 'staff') {
        await fetch(`${API}/logout.php`, { method: 'POST', credentials: 'include' })
        setError('This account is not cafe staff')
        return
      }
        if (role === 'Customer' && data.user.role === 'staff') {
        await fetch(`${API}/logout.php`, { method: 'POST', credentials: 'include' })
        setError('This is a cafe staff account. Please use the Cafe staff tab')
        return
      }
      setUser(data.user)
      navigate(data.user.role === 'staff' ? '/staff/bookings' : '/book')
    } catch {
      setError('Cannot reach the server. Is XAMPP running?')
    }
  }

  async function handleSignOut() {
    await fetch(`${API}/logout.php`, { method: 'POST', credentials: 'include' })
    setUser(null)
    navigate('/')
  }

  return (
    <section className="signin">
      <div className="signin-image">
        <img src="/images/signin-shop.jpg" alt="Sprinkly Shop macarons" />
      </div>

      <div className="signin-panel">
        <h1>welcome back</h1>
        <p className="signin-text">
          Sign in to book tables faster, follow your cake orders and keep your
          favorite treats in one place.
        </p>

        {user ? (
          <div className="signin-card">
            <h2>Hello, {user.name}</h2>
            <p>You are signed in as {user.role === 'staff' ? 'cafe staff' : 'a customer'}.</p>
            <Link
              to={user.role === 'staff' ? '/staff/bookings' : '/book'}
              className="btn btn-brown order-btn"
            >
              {user.role === 'staff' ? 'Open the dashboard' : 'Book a table'}
            </Link>
            <button type="button" className="btn btn-cream order-btn" onClick={handleSignOut}>
              Sign out
            </button>
          </div>
        ) : (
          <div className="signin-card">
            {mode === 'signin' && (
              <div className="role-tabs">
                {['Customer', 'Cafe staff'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={r === role ? 'role-btn role-active' : 'role-btn'}
                    onClick={() => {
                      setRole(r)
                      if (r === 'Cafe staff') setMode('signin')
                    }}
                  >
                    {r}
                  </button>
                ))}
              </div>
            )}

            <h2>{mode === 'register' ? 'Create your account' : 'Sign in to your account'}</h2>

            <form onSubmit={handleSubmit}>
              {mode === 'register' && (
                <>
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    className="field"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </>
              )}

              <label htmlFor="email">Email</label>
              <input
                id="email"
                className="field"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label htmlFor="password">Password</label>
              <input
                id="password"
                className="field"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              {error && <p className="form-error">{error}</p>}

              <button type="submit" className="btn btn-brown order-btn">
                {mode === 'register' ? 'Create account' : 'Sign in'}
              </button>
            </form>

            {role === 'Customer' && (
              <p className="signin-new">
                {mode === 'signin' ? 'New here? ' : 'Already have an account? '}
                <button
                  type="button"
                  className="link-small link-button"
                  onClick={() => {
                    setError('')
                    setMode(mode === 'signin' ? 'register' : 'signin')
                  }}
                >
                  {mode === 'signin' ? 'Create an account' : 'Sign in'}
                </button>
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

export default SignIn
