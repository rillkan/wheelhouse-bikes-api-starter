import { NavLink } from 'react-router-dom'
import { currentUser } from '../data/currentUser.js'

function Header() {
  return (
    <header className="site-header">
      <div className="container header-row">
        <span className="brand">🚲 Wheelhouse Bikes</span>
        <nav className="nav">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/rent">Rent</NavLink>
          <NavLink to="/receipt">Receipt</NavLink>
        </nav>
        <p className="greeting">Hi, <strong>{currentUser.fullName.split(' ')[0]}</strong></p>
      </div>
    </header>
  )
}

export default Header
