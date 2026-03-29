import { NavLink } from 'react-router-dom'

function NavBar({ savedCount = 0 }) {
  return (
    <nav className="navbar">
      <span className="nav-logo">🥗 FoodFacts</span>
      <div className="nav-links">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? 'nav-link active' : 'nav-link'
          }
        >
          Search
        </NavLink>
        <NavLink
          to="/saved"
          className={({ isActive }) =>
            isActive ? 'nav-link active' : 'nav-link'
          }
        >
          Saved Items
          {savedCount > 0 && (
            <span className="saved-badge">{savedCount}</span>
          )}
        </NavLink>
      </div>
    </nav>
  )
}

export default NavBar