import { NavLink } from 'react-router-dom'

function StaffTabs() {
  return (
    <div className="staff-tabs">
      <NavLink to="/staff/bookings" className={({ isActive }) => (isActive ? 'tab tab-active' : 'tab')}>
        Bookings
      </NavLink>
      <NavLink to="/staff/orders" className={({ isActive }) => (isActive ? 'tab tab-active' : 'tab')}>
        Cake orders
      </NavLink>
    </div>
  )
}

export default StaffTabs
