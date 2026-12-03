import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Menu from './pages/Menu'
import SignIn from './pages/SignIn'
import Book from './pages/Book'
import Cakes from './pages/Cakes'
import About from './pages/About'
import StaffBookings from './pages/StaffBookings'
import StaffOrders from './pages/StaffOrders'


function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/book" element={<Book />} />
        <Route path="/cakes" element={<Cakes />} />
        <Route path="/about" element={<About />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/staff/bookings" element={<StaffBookings />} />
        <Route path="/staff/orders" element={<StaffOrders />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App